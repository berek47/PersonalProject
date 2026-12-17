#!/usr/bin/env node
// Generates site imagery through the Codex CLI's built-in image generation.
// Usage: node scripts/gen-images.mjs scripts/image-jobs.json [--only name1,name2] [--concurrency 4] [--force]
import { spawn } from "node:child_process";
import { existsSync, readFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const jobsFile = args[0];
const flag = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const only = flag("--only")?.split(",");
const concurrency = Number(flag("--concurrency") ?? 4);
const force = args.includes("--force");

const { style = {}, jobs } = JSON.parse(readFileSync(jobsFile, "utf8"));

const queue = jobs.filter((j) => (!only || only.includes(j.name)) && (force || !(existsSync(path.join(root, j.out)) || existsSync(path.join(root, j.out.replace(/\.png$/, ".webp"))))));
console.log(`${queue.length} image(s) to generate, concurrency ${concurrency}`);

function run(job) {
  return new Promise((resolve) => {
    const out = path.join(root, job.out);
    mkdirSync(path.dirname(out), { recursive: true });
    const preface = job.style ? style[job.style] ?? "" : "";
    const size =
      job.size === "MAX_PORTRAIT"
        ? "the LARGEST portrait size your image tool allows (try 2160x3840 first, then 2048x3072, else 1024x1536)"
        : job.size === "MAX_LANDSCAPE"
          ? "the LARGEST landscape size your image tool allows (try 3840x2160 first, then 3072x2048, else 1536x1024)"
          : (job.size ?? "1024x1536");
    const transparent = job.transparent
      ? " The image MUST have a fully transparent background (PNG with alpha channel, background: transparent) - only the subject is visible, no floor, no shadow box, no backdrop."
      : "";
    const ref = job.ref
      ? " The attached image is the reference outfit: reproduce that exact garment (same colours, same embroidery pattern, same fabric) faithfully."
      : "";
    const prompt =
      `Use your image generation tool to create exactly ONE image at size ${size}.${ref}${transparent}\n\n` +
      `${preface} ${job.prompt}\n\nNo text, no logos, no watermark.\n\n` +
      `After it is generated, copy the resulting PNG to ${job.out} (relative to the current directory), ` +
      `then print only the final path. Do not create or modify any other file.`;
    const cmd = ["exec", "--skip-git-repo-check", "-s", "workspace-write", "-C", root];
    if (job.ref) cmd.push(`--image=${path.join(root, job.ref)}`);
    cmd.push("--");
    cmd.push(prompt);
    const t0 = Date.now();
    const p = spawn("codex", cmd, { stdio: ["ignore", "pipe", "pipe"] });
    let log = "";
    p.stdout.on("data", (d) => (log += d));
    p.stderr.on("data", (d) => (log += d));
    p.on("close", (code) => {
      const ok = existsSync(out);
      console.log(`${ok ? "OK  " : "FAIL"} ${job.name} (${Math.round((Date.now() - t0) / 1000)}s, exit ${code})`);
      if (!ok) console.log(log.slice(-800));
      resolve(ok);
    });
  });
}

let i = 0;
const failed = [];
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    while (i < queue.length) {
      const job = queue[i++];
      if (!(await run(job))) failed.push(job.name);
    }
  }),
);
console.log(failed.length ? `Failed: ${failed.join(",")}` : "All done.");
