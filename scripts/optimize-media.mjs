// Shrinks oversized images in public/media in place: longest edge 2560px,
// WebP, metadata (including GPS) stripped. Filenames are kept because they
// double as captions; only the extension changes, and any path to the old
// file in content/ is updated. Safe to re-run: small files and
// already-converted ones are skipped, so quality never degrades twice.
//
//   npm run optimize
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const MEDIA = path.join(ROOT, "public", "media");
const CONTENT = path.join(ROOT, "content");
const MAX_EDGE = 2560;
const SMALL_ENOUGH = 350 * 1024;

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
  );

const tmp = mkdtempSync(path.join(os.tmpdir(), "media-"));
let before = 0;
let after = 0;

async function optimize(file) {
  const ext = path.extname(file).toLowerCase();
  if (!/^\.(jpe?g|png|webp|heic)$/.test(ext) || file.includes(`${path.sep}tools${path.sep}`)) return;
  const size = statSync(file).size;

  let input = file;
  if (ext === ".heic") {
    // sharp's prebuilt binaries can't decode HEIC; macOS can.
    input = path.join(tmp, `${path.basename(file)}.jpg`);
    try {
      execFileSync("sips", ["-s", "format", "jpeg", file, "--out", input], { stdio: "ignore" });
    } catch {
      console.warn(`skipped (HEIC needs macOS to convert): ${path.relative(ROOT, file)}`);
      return;
    }
  } else {
    const meta = await sharp(file, { limitInputPixels: false }).metadata();
    if ((ext === ".webp" || size <= SMALL_ENOUGH) && Math.max(meta.width, meta.height) <= MAX_EDGE) return;
  }

  const output = await sharp(input, { limitInputPixels: false })
    .rotate()
    .resize(MAX_EDGE, MAX_EDGE, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toBuffer();
  if (ext === ".webp" && output.length >= size) return;

  const target = file.slice(0, -path.extname(file).length) + ".webp";
  writeFileSync(target, output);
  if (target !== file) {
    rmSync(file);
    const url = (f) => "/" + path.relative(path.join(ROOT, "public"), f).split(path.sep).join("/");
    for (const json of walk(CONTENT).filter((f) => f.endsWith(".json"))) {
      const text = readFileSync(json, "utf-8");
      if (text.includes(`"${url(file)}"`)) {
        writeFileSync(json, text.replaceAll(`"${url(file)}"`, `"${url(target)}"`));
      }
    }
  }
  before += size;
  after += output.length;
  console.log(`${(size / 1e6).toFixed(1)} → ${(output.length / 1e6).toFixed(2)} MB  ${path.relative(MEDIA, target)}`);
}

const queue = walk(MEDIA);
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await optimize(queue.shift());
  })
);

rmSync(tmp, { recursive: true, force: true });
console.log(`\n${(before / 1e6).toFixed(0)} MB → ${(after / 1e6).toFixed(1)} MB`);
