#!/usr/bin/env node
// Builds a depth map for every runway look so the 3D stage can give each model real volume.
// Uses Depth Anything V2 (runs locally via ONNX). Output: public/images/looks/look-XX-depth.webp
import { pipeline, RawImage } from "@huggingface/transformers";
import sharp from "sharp";
import { readdirSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "public", "images", "looks");
const only = process.argv[2];
const files = readdirSync(dir).filter((f) => /^look-\d+\.webp$/.test(f) && (!only || f.includes(only)));

const estimator = await pipeline("depth-estimation", "onnx-community/depth-anything-v2-base", { dtype: "fp32" });

const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

for (const f of files) {
  const src = path.join(dir, f);
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;

  // composite on neutral grey so the background reads as one flat plane
  const rgb = Buffer.alloc(W * H * 3);
  const alpha = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) {
    const a = data[i * 4 + 3] / 255;
    alpha[i] = data[i * 4 + 3];
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round(data[i * 4 + c] * a + 128 * (1 - a));
  }
  const { depth } = await estimator(new RawImage(rgb, W, H, 3));
  if (depth.channels !== 1 || depth.width !== W) throw new Error(`unexpected depth ${depth.width}x${depth.height}x${depth.channels}`);
  const d = depth.data; // uint8, W*H, higher = closer

  // normalise depth inside the silhouette
  let lo = 255, hi = 0;
  for (let i = 0; i < W * H; i++) if (alpha[i] > 200) { lo = Math.min(lo, d[i]); hi = Math.max(hi, d[i]); }

  // soft alpha for rounding the silhouette (so edges curve away like a body)
  const sigma = Math.round(W / 16); // wide rounding: the body curves away gently at its edges
  const soft = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).blur(sigma).extractChannel(0).raw().toBuffer();

  // remove the overall top-to-bottom tilt (floor perspective) so the figure stands upright
  let sy = 0, sd = 0, syy = 0, syd = 0, cnt = 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (alpha[i] > 200) { sy += y; sd += d[i]; syy += y * y; syd += y * d[i]; cnt++; }
    }
  const slope = (cnt * syd - sy * sd) / Math.max(1, cnt * syy - sy * sy);
  const yMid = sy / Math.max(1, cnt);
  const flat = new Float32Array(W * H);
  let flo = Infinity, fhi = -Infinity;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      flat[i] = d[i] - slope * (y - yMid);
      if (alpha[i] > 200) { flo = Math.min(flo, flat[i]); fhi = Math.max(fhi, flat[i]); }
    }

  // Every visible pixel stays on a smooth surface: the relief keeps at least 0.35 up to the
  // silhouette, and the drop to the background happens OUTSIDE it, in fully transparent
  // pixels. A bun, curls or braids at the edge are never pushed back and faded.
  const body = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const n = Math.min(1, Math.max(0, (flat[i] - flo) / Math.max(1, fhi - flo)));
    const edge = Math.sqrt(smooth(0.5, 0.97, soft[i] / 255));
    body[i] = 0.35 + 0.65 * edge * (0.35 + 0.65 * n);
  }

  // Head and neck stay rigid. A relief on a face warps it in perspective (bigger chin,
  // stretched neck, head tipped back), so the head sits at the depth of the upper chest
  // with only a gentle left-right curve, and blends into the body below the shoulders.
  let yTop = 0, yBot = H - 1;
  while (yTop < H - 1 && !alpha.subarray(yTop * W, yTop * W + W).some((a) => a > 128)) yTop++;
  while (yBot > 0 && !alpha.subarray(yBot * W, yBot * W + W).some((a) => a > 128)) yBot--;
  const figH = yBot - yTop;
  const headEnd = yTop + 0.16 * figH; // fully rigid down to here (chin and neck)
  const blendEnd = yTop + 0.24 * figH; // back to full body relief by here (chest)
  let cs = 0, cn = 0;
  for (let y = Math.round(blendEnd); y < Math.round(yTop + 0.28 * figH); y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (alpha[i] > 200 && soft[i] > 230) { cs += body[i]; cn++; }
    }
  const headDepth = cn ? cs / cn : 0.8;
  // Feet and the bottom of the hem stay rigid too: a relief there bends the feet into the floor.
  const footStart = yBot - 0.1 * figH; // blend from full relief...
  const footEnd = yBot - 0.055 * figH; // ...to a flat, constant depth for the feet
  let fs = 0, fn = 0;
  for (let y = Math.round(footStart - 0.03 * figH); y < Math.round(footStart); y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (alpha[i] > 200) { fs += body[i]; fn++; }
    }
  const footDepth = fn ? fs / fn : 0.7;
  const field = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    const w = 1 - smooth(headEnd, blendEnd, y);
    let xl = -1, xr = -1;
    if (w > 0) for (let x = 0; x < W; x++) if (alpha[y * W + x] > 128) { if (xl < 0) xl = x; xr = x; }
    const cx = (xl + xr) / 2, r = Math.max(1, (xr - xl) / 2);
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let v = body[i];
      if (w > 0 && xl >= 0) {
        const u = Math.min(1, Math.abs(x - cx) / r);
        v = v * (1 - w) + headDepth * (0.88 + 0.12 * Math.sqrt(1 - u * u)) * w;
      }
      const wf = smooth(footStart, footEnd, y);
      if (wf > 0) v = v * (1 - wf) + footDepth * wf;
      field[i] = v;
    }
  }

  // smooth the relief using only pixels inside the figure (normalised convolution), which also
  // extends the edge values outwards instead of pulling the edges down towards the background
  const blur1 = async (buf, s) => {
    const b = Buffer.alloc(W * H);
    for (let i = 0; i < W * H; i++) b[i] = Math.round(Math.min(1, Math.max(0, buf[i])) * 255);
    const o = await sharp(b, { raw: { width: W, height: H, channels: 1 } }).blur(s).extractChannel(0).raw().toBuffer();
    return Float32Array.from(o, (v) => v / 255);
  };
  const a01 = Float32Array.from(alpha, (v) => (v > 6 ? 1 : 0)); // even faint hair wisps stay on the surface
  const sIn = Math.max(4, W / 70);
  const num = await blur1(field.map((v, i) => v * a01[i]), sIn);
  const den = await blur1(a01, sIn);
  const reach = await blur1(a01, Math.max(6, W / 55));
  const out = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) {
    const v = den[i] > 0.01 ? num[i] / den[i] : 0;
    const fall = a01[i] ? 1 : smooth(0.0, 0.4, reach[i]); // drop to 0 only outside the silhouette
    out[i] = Math.round(255 * Math.min(1, Math.max(0, v * fall)));
  }
  const dest = path.join(dir, f.replace(".webp", "-depth.webp"));
  await sharp(out, { raw: { width: W, height: H, channels: 1 } })
    .blur(2)
    .resize({ width: Math.round(W / 2) })
    .webp({ quality: 92 })
    .toFile(dest);
  console.log(`${f} -> ${path.basename(dest)} (${W}x${H}, depth ${lo}-${hi})`);
}
