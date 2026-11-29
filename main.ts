// news-image-20261129 entry — "THE WORLD, Sunday 29 November 2026".
//
// What this program does, in plain terms: the finished picture lives in
// this repository as one long line of base64 text (entry.png.b64). This
// program turns that text back into the PNG and puts it at
// /output/entry.png, which is where the grader looks for it. It runs on
// Node 22 with the standard library only — no network, no browser, no
// extra packages.
//
// Before writing anything it proves the decoded bytes are really the
// picture we meant to ship: the PNG magic bytes, the IHDR chunk, and
// exactly 1024 by 1024 pixels. After writing it reads the file back and
// checks every byte matches, so a half-written file can never pass
// silently.
//
// Local runs:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

function die(message: string): never {
  console.error(`news-image-20261129: ${message}`);
  process.exit(1);
}

// The width and height stored in a PNG's IHDR chunk, or null when the
// bytes are not a PNG at all.
function pngDimensions(bytes: Buffer): { width: number; height: number } | null {
  if (bytes.length < 33) return null;
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) return null;
  if (bytes.toString("latin1", 12, 16) !== "IHDR") return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

const repoDir = dirname(fileURLToPath(import.meta.url));
const encoded = readFileSync(join(repoDir, "entry.png.b64"), "utf8").trim();
if (encoded.length === 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) {
  die("entry.png.b64 is empty or is not a single line of base64");
}

const picture = Buffer.from(encoded, "base64");
const dims = pngDimensions(picture);
if (dims === null) {
  die("entry.png.b64 does not decode to a PNG file");
}
if (dims.width !== WANT_WIDTH || dims.height !== WANT_HEIGHT) {
  die(`decoded picture is ${dims.width}x${dims.height}, want ${WANT_WIDTH}x${WANT_HEIGHT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
writeFileSync(target, picture, { mode: 0o644 });

// The container's umask can strip the world-readable bit, and the gate
// reads this file as another user — so make the file we just created
// world-readable. Only this one file is ever chmodded, never a directory.
try {
  chmodSync(target, 0o644);
} catch {
  // If the write above succeeded, a chmod failure here is not fatal.
}

// Read it back and prove the file on disk is byte-for-byte the picture.
const written = readFileSync(target);
if (!written.equals(picture)) {
  die("entry.png on disk does not match the decoded picture");
}
console.log(`news-image-20261129: wrote ${target} (${picture.length} bytes, 1024x1024 PNG)`);
