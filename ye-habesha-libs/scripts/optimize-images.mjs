#!/usr/bin/env node
// Converts generated PNGs in public/images to optimised WebP, and moves the
// original PNGs to assets-src/ (kept for re-processing, not deployed).
import sharp from "sharp";
import { readdirSync, statSync, mkdirSync, renameSync } from "node:fs";
import path from "node:path";
import { bleed } from "./alpha-bleed.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const pub = path.join(root, "public", "images");
const src = path.join(root, "assets-src", "images");

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(path.join(d, f)).isDirectory() ? walk(path.join(d, f)) : [path.join(d, f)]));

for (const file of walk(pub).filter((f) => f.endsWith(".png"))) {
  const rel = path.relative(pub, file);
  const out = file.replace(/\.png$/, ".webp");
  const isLook = rel.startsWith("looks/");
  const isPiece = rel.startsWith("pieces/");
  let img = sharp(file);
  if (isLook) img = img.trim({ threshold: 1 }).resize({ height: 2048, withoutEnlargement: true }).extend({ top: 24, bottom: 64, left: 24, right: 24, background: { r: 0, g: 0, b: 0, alpha: 0 } });
  else if (isPiece) img = img.trim({ threshold: 1 }).resize({ width: 640, height: 640, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 }, withoutEnlargement: true });
  else img = img.resize({ width: 2560, withoutEnlargement: true });
  if (isLook || isPiece) {
    // fill transparent pixels with edge colours to avoid dark fringes when scaled
    const tmp = await img.png().toBuffer();
    const bled = await bleed(tmp);
    await bled.webp({ quality: 88, alphaQuality: 92, effort: 5, exact: true }).toFile(out);
  } else {
    await img.webp({ quality: 84, effort: 5 }).toFile(out);
  }
  const dest = path.join(src, rel);
  mkdirSync(path.dirname(dest), { recursive: true });
  renameSync(file, dest);
  console.log(`${rel} -> ${(statSync(out).size / 1024).toFixed(0)} KB`);
}
