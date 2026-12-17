"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are mutated imperatively inside useFrame, the standard React Three Fiber pattern */

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Sparkles, useTexture } from "@react-three/drei";
import * as THREE from "three";

export type SceneProps = {
  images: string[];
  depths: string[];
  active: number;
  theme: "dark" | "light";
  onSelect: (i: number) => void;
  onReady?: () => void;
  paused?: boolean;
  reducedMotion?: boolean;
};

const FIG_H = 3.25;
const FLOOR_Y = -1.92;
/** how far (world units) the deepest point of a body is pushed towards the viewer */
const BODY_DEPTH = 0.5;

/** Where the front model stands (world x), set from the canvas size:
 *  centred on phones, right of the heading on portrait tablets, clear of the pieces panel on laptops. */
const layout = { baseX: 0.72 };
function baseXFor(w: number, h: number) {
  if (w / h < 0.95) return w >= 640 ? 0.62 : 0;
  return w < 1200 ? 0.5 : 0.72;
}

/* Shared pointer state (normalised -1..1) */
const pointer = { x: 0, y: 0 };

/* ---------- Relief shader: depth-displaced, relit, with depth-of-field blur ---------- */
const vertex = /* glsl */ `
  uniform sampler2D depthMap;
  uniform float uDepth;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float d = texture2D(depthMap, uv).r;
    vec3 p = position;
    p.z += d * uDepth;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D map;
  uniform sampler2D depthMap;
  uniform vec2 uTexel;
  uniform vec2 uSize;
  uniform float uDepth;
  uniform float uBlur;
  uniform float uOpacity;
  uniform float uFog;
  uniform vec3 uFogColor;
  uniform float uLift;
  uniform vec3 uLight;
  uniform vec3 uView;
  uniform float uShade;
  uniform float uRim;
  uniform vec3 uRimColor;
  varying vec2 vUv;

  void main() {
    // --- colour with optional disk blur (premultiplied so cut-out edges stay clean)
    vec3 rgb = vec3(0.0);
    float a = 0.0;
    if (uBlur < 0.0002) {
      vec4 s = texture2D(map, vUv);
      rgb = s.rgb; a = s.a;
    } else {
      float bias = clamp(uBlur * 260.0, 0.0, 4.0);
      for (int i = 0; i < 28; i++) {
        float fi = float(i);
        float r = sqrt((fi + 0.5) / 28.0) * uBlur;
        float th = fi * 2.39996323;
        vec2 off = vec2(cos(th), sin(th) * uSize.x / uSize.y) * r;
        vec4 s = texture2D(map, vUv + off, bias);
        rgb += s.rgb * s.a;
        a += s.a;
      }
      rgb /= max(a, 0.0001);
      a /= 28.0;
    }
    if (a < 0.003) discard;

    // --- surface normal from the depth map
    vec2 tx = uTexel * 2.0;
    float dl = texture2D(depthMap, vUv - vec2(tx.x, 0.0)).r;
    float dr = texture2D(depthMap, vUv + vec2(tx.x, 0.0)).r;
    float dd = texture2D(depthMap, vUv - vec2(0.0, tx.y)).r;
    float du = texture2D(depthMap, vUv + vec2(0.0, tx.y)).r;
    float dzdx = (dr - dl) * uDepth / (2.0 * tx.x * uSize.x);
    float dzdy = (du - dd) * uDepth / (2.0 * tx.y * uSize.y);
    vec3 n = normalize(vec3(-dzdx, -dzdy, 1.0));

    // --- relight: re-shade the photo as the body turns, keep frontal brightness unchanged
    float diff = max(dot(n, uLight), 0.0);
    float base = max(dot(vec3(0.0, 0.0, 1.0), uLight), 0.2);
    float shade = mix(1.0, (0.5 + 0.6 * diff) / (0.5 + 0.6 * base), uShade);
    rgb *= shade;

    // --- warm rim light on edges turning away from the viewer
    float facing = max(dot(n, uView), 0.0);
    float rim = pow(1.0 - facing, 4.0);
    rgb += uRimColor * rim * uRim;
    // fade only the outer silhouette when it is seen edge-on (avoids smeared edges, never cuts holes inside)
    float dc = texture2D(depthMap, vUv).r;
    a *= mix(smoothstep(0.12, 0.4, facing), 1.0, smoothstep(0.12, 0.3, dc));


    rgb = mix(rgb, uFogColor, uFog);
    rgb += uLift * vec3(0.05, 0.04, 0.02);
    gl_FragColor = vec4(rgb, a * uOpacity);
    #include <colorspace_fragment>
  }
`;

type Slot = { x: number; z: number; s: number; blur: number; fog: number; opacity: number; rotY: number };

function slotFor(d: number, narrow: boolean): Slot {
  const baseX = layout.baseX;
  if (d < 0) {
    // the passed look steps a little forward and to the right and dissolves, crossfading
    // with the next look (it never travels across the pieces panel)
    return { x: baseX + (narrow ? 1.1 : 1.3), z: 0.7, s: 1, blur: 0.003, fog: 0, opacity: 0, rotY: 0 };
  }
  if (d === 0) return { x: baseX, z: 0, s: 1, blur: 0, fog: 0, opacity: 1, rotY: 0 };
  const k = d;
  const x = narrow ? baseX - 0.8 * k : baseX - 1.55 * k - 0.12 * k * (k - 1);
  return {
    x,
    z: -2.6 * k,
    s: Math.pow(0.84, k),
    blur: k === 1 ? 0.0015 : Math.min(0.016, 0.0042 * (k - 1) + 0.0025),
    fog: Math.min(0.6, 0.12 * k + 0.02 * k * k),
    opacity: k > 5 ? 0 : k === 5 ? 0.4 : 1,
    // the line-up stands slightly angled towards the front of the stage
    rotY: 0.12,
  };
}

/** Slot for a fractional distance from the front: blends the two nearest whole slots,
 *  so every look slides along the same path in one continuous motion. */
function slotAt(d: number, narrow: boolean): Slot {
  const dc = Math.max(-1, d);
  const a = Math.floor(dc), t = dc - a;
  const A = slotFor(a, narrow);
  if (t < 1e-4) return A;
  const B = slotFor(a + 1, narrow);
  const l = (x: number, y: number) => x + (y - x) * t;
  // the outgoing look fades out early in its exit, before it reaches the pieces panel
  const opacity = a === -1 ? Math.pow(t, 4) : l(A.opacity, B.opacity);
  return { x: l(A.x, B.x), z: l(A.z, B.z), s: l(A.s, B.s), blur: l(A.blur, B.blur), fog: l(A.fog, B.fog), opacity, rotY: l(A.rotY, B.rotY) };
}

/** Critically damped spring (no overshoot): eases in and settles softly. */
function smoothDamp(cur: number, target: number, vel: { v: number }, smoothTime: number, dt: number) {
  const omega = 2 / smoothTime;
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = cur - target;
  const temp = (vel.v + omega * change) * dt;
  vel.v = (vel.v - omega * temp) * exp;
  let out = target + (change + temp) * exp;
  if (target - cur > 0 === out > target) {
    out = target;
    vel.v = 0;
  }
  return out;
}

function radialTexture(stops: [number, string][], size = 128) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) grd.addColorStop(o, col);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

const KEY_LIGHT = new THREE.Vector3(-0.55, 0.5, 0.8).normalize();

function Figure({
  texture,
  depth,
  index,
  activeRef,
  progressRef,
  narrowRef,
  fogColor,
  shadowTex,
  theme,
  onSelect,
}: {
  texture: THREE.Texture;
  depth: THREE.Texture;
  index: number;
  activeRef: React.RefObject<number>;
  progressRef: React.RefObject<number>;
  narrowRef: React.RefObject<boolean>;
  fogColor: THREE.Color;
  shadowTex: THREE.Texture;
  theme: "dark" | "light";
  onSelect: (i: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const shadow = useRef<THREE.Mesh>(null);
  const contact = useRef<THREE.Mesh>(null);
  const hovered = useRef(false);
  const state = useRef<Slot | null>(null);
  const tmp = useMemo(() => ({ q: new THREE.Quaternion(), v: new THREE.Vector3(), cam: new THREE.Vector3(), wp: new THREE.Vector3() }), []);

  const img = texture.image as { width: number; height: number };
  const width = FIG_H * (img.width / img.height);

  // Where the feet are (read from the bottom of the depth map), so the model stands ON the
  // floor: soles touch it, with a tight contact shadow right under them.
  const feet = useMemo(() => {
    const fallback = { cx: 0, w: width * 0.4, z: BODY_DEPTH * 0.6, lift: 0 };
    const read = (im: CanvasImageSource & { width: number; height: number }) => {
      const c = document.createElement("canvas");
      c.width = im.width;
      c.height = im.height;
      const g2 = c.getContext("2d", { willReadFrequently: true });
      if (!g2) return null;
      g2.drawImage(im, 0, 0);
      return { data: g2.getImageData(0, 0, im.width, im.height).data, w: im.width, h: im.height };
    };
    try {
      // the soles: lowest opaque row of the photo itself
      const photo = read(texture.image as CanvasImageSource & { width: number; height: number });
      const dmap = read(depth.image as CanvasImageSource & { width: number; height: number });
      if (!photo || !dmap) return fallback;
      const alphaAt = (x: number, y: number) => photo.data[(y * photo.w + x) * 4 + 3];
      const rowHas = (y: number) => {
        for (let x = 0; x < photo.w; x++) if (alphaAt(x, y) > 160) return true;
        return false;
      };
      let sole = photo.h - 1;
      while (sole > 0 && !rowHas(sole)) sole--;
      const band = Math.max(2, Math.round(photo.h * 0.02));
      let minX = photo.w, maxX = 0, sum = 0, n = 0;
      for (let y = sole - band; y <= sole; y++)
        for (let x = 0; x < photo.w; x++) {
          if (alphaAt(x, y) <= 160) continue;
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          const dx = Math.min(dmap.w - 1, Math.round((x / photo.w) * dmap.w));
          const dy = Math.min(dmap.h - 1, Math.round((y / photo.h) * dmap.h));
          sum += dmap.data[(dy * dmap.w + dx) * 4];
          n++;
        }
      if (!n) return fallback;
      return {
        cx: ((minX + maxX) / 2 / photo.w - 0.5) * width,
        w: Math.max(0.15, ((maxX - minX) / photo.w) * width),
        z: (sum / n / 255) * BODY_DEPTH,
        lift: ((photo.h - 1 - sole) / photo.h) * FIG_H,
      };
    } catch {
      return fallback;
    }
  }, [texture, depth, width]);

  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(width, FIG_H, 140, 220);
    g.translate(0, FIG_H / 2, 0);
    return g;
  }, [width]);

  const material = useMemo(() => {
    const dimg = depth.image as { width: number; height: number };
    return new THREE.ShaderMaterial({
      uniforms: {
        map: { value: texture },
        depthMap: { value: depth },
        uTexel: { value: new THREE.Vector2(1 / dimg.width, 1 / dimg.height) },
        uSize: { value: new THREE.Vector2(width, FIG_H) },
        uDepth: { value: BODY_DEPTH },
        uBlur: { value: 0 },
        uOpacity: { value: 0 },
        uFog: { value: 0 },
        uFogColor: { value: fogColor.clone() },
        uLift: { value: 0 },
        uLight: { value: KEY_LIGHT.clone() },
        uView: { value: new THREE.Vector3(0, 0, 1) },
        // keep the photo's own studio lighting: heavy relighting makes real skin look like a doll
        uShade: { value: 0.15 },
        uRim: { value: 0 },
        uRimColor: { value: new THREE.Color(theme === "light" ? "#f3d9a0" : "#e8c87c") },
      },
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: true,
    });
  }, [texture, depth, width, fogColor, theme]);

  const shadowMat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 }),
    [shadowTex],
  );
  const contactMat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 }),
    [shadowTex],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      shadowMat.dispose();
      contactMat.dispose();
    },
    [geometry, material, shadowMat, contactMat],
  );

  useFrame((s, dt) => {
    const g = group.current;
    if (!g) return;
    const d = index - activeRef.current;
    // position along the line-up comes from one shared, smoothly animated value
    const target = slotAt(index - progressRef.current, narrowRef.current);
    if (!state.current) state.current = { ...target };
    const st = state.current;
    const damp = THREE.MathUtils.damp;
    st.x = target.x;
    st.z = target.z;
    st.s = target.s;
    st.rotY = target.rotY;
    st.opacity = target.opacity;
    // hovering a look in the queue sharpens it a little
    const hoverBoost = hovered.current && d > 0 ? 0.55 : 1;
    st.blur = damp(st.blur, target.blur * hoverBoost, 8, dt);
    st.fog = damp(st.fog, target.fog * hoverBoost, 8, dt);

    g.position.set(st.x, FLOOR_Y, st.z);
    g.rotation.y = st.rotY;
    g.scale.setScalar(st.s);

    // light & view directions in the figure's local space
    tmp.q.copy(g.quaternion).invert();
    const L = tmp.v.copy(KEY_LIGHT);
    material.uniforms.uLight.value.copy(L.normalize().applyQuaternion(tmp.q));
    g.getWorldPosition(tmp.wp);
    tmp.cam.copy(s.camera.position).sub(tmp.wp).normalize().applyQuaternion(tmp.q);
    material.uniforms.uView.value.copy(tmp.cam);

    const u = material.uniforms;
    u.uBlur.value = st.blur;
    u.uFog.value = st.fog;
    u.uOpacity.value = st.opacity;
    u.uLift.value = damp(u.uLift.value, hovered.current && d > 0 ? 1 : 0, 6, dt);
    u.uFogColor.value.copy(fogColor);
    u.uDepth.value = BODY_DEPTH * (1 - st.fog * 0.5);
    g.renderOrder = Math.round(100 + st.z * 10);

    const ground = st.opacity * (1 - st.fog);
    shadowMat.opacity = ground * (theme === "light" ? 0.22 : 0.45);
    contactMat.opacity = ground * (theme === "light" ? 0.5 : 0.85);
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hovered.current = true;
    document.body.style.cursor = index === activeRef.current ? "" : "pointer";
  };
  const out = () => {
    hovered.current = false;
    document.body.style.cursor = "";
  };

  return (
    <group ref={group}>
      <mesh
        geometry={geometry}
        material={material}
        position-y={-feet.lift}
        renderOrder={3}
        onPointerOver={over}
        onPointerOut={out}
        onClick={(e) => {
          e.stopPropagation();
          if (index !== activeRef.current) onSelect(index);
        }}
      />
      {/* soft shadow falls behind and to the right (key light is front-left) */}
      <mesh ref={shadow} material={shadowMat} renderOrder={1} rotation-x={-Math.PI / 2} position={[feet.cx + 0.12, 0.004, feet.z - 0.3]} scale={[Math.max(width * 0.6, feet.w * 2), 0.8, 1]}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      {/* contact shadow right under the soles */}
      <mesh ref={contact} material={contactMat} renderOrder={2} rotation-x={-Math.PI / 2} position={[feet.cx, 0.006, feet.z - 0.02]} scale={[feet.w * 1.25, 0.16, 1]}>
        <planeGeometry args={[1, 1]} />
      </mesh>
    </group>
  );
}

function Rig({ narrowRef, reduced }: { narrowRef: React.RefObject<boolean>; reduced?: boolean }) {
  const { camera, size } = useThree();

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    narrowRef.current = size.width / size.height < 0.95;
    layout.baseX = baseXFor(size.width, size.height);
  }, [size, narrowRef]);

  useFrame((_, dt) => {
    const narrow = narrowRef.current;
    // gentle parallax, like moving your head: the line-up shifts, nobody rotates
    const tx = reduced ? 0 : pointer.x * 0.18;
    const ty = reduced ? 0 : -pointer.y * 0.06;
    const baseZ = narrow ? 10.8 : 7;
    const baseY = narrow ? -0.95 : 0.05;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 2.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, baseY + ty, 2.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, baseZ, 2.5, dt);
    camera.lookAt(narrow ? 0 : 0.25, baseY - 0.15, -1);
  });
  return null;
}

function Stage({ images, depths, active, theme, onSelect, onReady, reducedMotion }: SceneProps) {
  const textures = useTexture(images);
  const depthTextures = useTexture(depths);
  const gl = useThree((s) => s.gl);
  const activeRef = useRef(active);
  const progressRef = useRef(active);
  const vel = useRef({ v: 0 });
  const narrowRef = useRef(false);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useMemo(() => {
    const aniso = gl.capabilities.getMaxAnisotropy();
    for (const t of textures) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, aniso);
      t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.needsUpdate = true;
    }
    for (const t of depthTextures) {
      t.colorSpace = THREE.NoColorSpace;
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.needsUpdate = true;
    }
  }, [textures, depthTextures, gl]);

  const shadowTex = useMemo(
    () =>
      radialTexture([
        [0, "rgba(0,0,0,0.9)"],
        [0.45, "rgba(0,0,0,0.38)"],
        [1, "rgba(0,0,0,0)"],
      ]),
    [],
  );
  const glowTex = useMemo(
    () =>
      radialTexture(
        [
          [0, "rgba(232,200,124,0.55)"],
          [0.4, "rgba(208,167,80,0.18)"],
          [1, "rgba(208,167,80,0)"],
        ],
        256,
      ),
    [],
  );
  const fogColor = useMemo(() => new THREE.Color(theme === "light" ? "#f6f0e6" : "#0c1512"), [theme]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  const glow = useRef<THREE.Mesh>(null);
  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 1 / 20); // no jump after a dropped frame or a background tab
    const target = activeRef.current;
    const gap = Math.abs(target - progressRef.current);
    // longer jumps (clicking a far dot) take a little longer, but stay one smooth glide
    progressRef.current = reducedMotion ? target : smoothDamp(progressRef.current, target, vel.current, 0.42 + Math.min(0.35, gap * 0.06), dt);
    if (!glow.current) return;
    const x = layout.baseX;
    glow.current.position.x = THREE.MathUtils.damp(glow.current.position.x, x, 3, dt);
    const m = glow.current.material as THREE.MeshBasicMaterial;
    m.opacity = THREE.MathUtils.damp(m.opacity, theme === "light" ? 0.45 : 0.9, 3, dt);
  });

  return (
    <>
      <Rig narrowRef={narrowRef} reduced={reducedMotion} />
      <mesh ref={glow} rotation-x={-Math.PI / 2} position={[0.72, FLOOR_Y - 0.005, 0.1]} scale={[3.6, 1.6, 1]} renderOrder={1}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={glowTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0} />
      </mesh>
      {textures.map((tex, i) => (
        <Figure
          key={images[i]}
          texture={tex}
          depth={depthTextures[i]}
          index={i}
          activeRef={activeRef}
          progressRef={progressRef}
          narrowRef={narrowRef}
          fogColor={fogColor}
          shadowTex={shadowTex}
          theme={theme}
          onSelect={onSelect}
        />
      ))}
      {!reducedMotion && (
        <Sparkles
          count={70}
          scale={[10, 4.2, 8]}
          position={[0, 0, -3]}
          size={2.2}
          speed={0.25}
          opacity={theme === "light" ? 0.55 : 0.8}
          color={theme === "light" ? "#b8862f" : "#e8c87c"}
          noise={0.6}
        />
      )}
    </>
  );
}

export default function RunwayScene(props: SceneProps) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      frameloop={props.paused ? "never" : "always"}
      camera={{ position: [0, 0.05, 7], fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      onPointerMissed={() => (document.body.style.cursor = "")}
      fallback={null}
    >
      <Suspense fallback={null}>
        <Stage {...props} />
      </Suspense>
    </Canvas>
  );
}
