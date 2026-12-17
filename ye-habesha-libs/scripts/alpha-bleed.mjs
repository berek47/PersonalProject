#!/usr/bin/env node
// Fills fully transparent pixels of cut-out WebPs with the nearest edge colours, so scaling,
// mipmapping and blur never pull black into the silhouette (no dark fringes).
// Usage: node scripts/alpha-bleed.mjs <file.webp> [...more]
import sharp from "sharp";

export async function bleed(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const N = W * H;
  const prem = Buffer.alloc(N * 3);
  const alpha = Buffer.alloc(N);
  for (let i = 0; i < N; i++) {
    const a = data[i * 4 + 3];
    alpha[i] = a;
    for (let c = 0; c < 3; c++) prem[i * 3 + c] = Math.round((data[i * 4 + c] * a) / 255);
  }
  const passes = [];
  for (const sigma of [4, 16, 64]) {
    const p = await sharp(prem, { raw: { width: W, height: H, channels: 3 } }).blur(sigma).raw().toBuffer();
    const a = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).blur(sigma).extractChannel(0).raw().toBuffer();
    passes.push({ p, a });
  }
  const out = Buffer.from(data);
  for (let i = 0; i < N; i++) {
    if (alpha[i] > 8) continue;
    for (const { p, a } of passes) {
      if (a[i] > 2) {
        for (let c = 0; c < 3; c++) out[i * 4 + c] = Math.min(255, Math.round((p[i * 3 + c] * 255) / a[i]));
        break;
      }
    }
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const f of process.argv.slice(2)) {
    const img = await bleed(f);
    const buf = await img.webp({ quality: 86, alphaQuality: 90, effort: 5, exact: true }).toBuffer();
    await sharp(buf).toFile(f + ".tmp.webp");
    const { renameSync } = await import("node:fs");
    renameSync(f + ".tmp.webp", f);
    console.log("bled", f);
  }
}
