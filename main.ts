// main.ts — news-image-20261204 v2 entry bot.
//
// Behaviour:
//   * Reads entry.png from the bot directory (import.meta.dirname).
//   * Validates the PNG signature and that the image is 1024x1024.
//   * Empties the *contents* of the output directory (never the dir itself).
//   * Copies entry.png to <output>/entry.png, modes 0644 (files) / 0755 (dirs).
//   * Re-reads the written file and verifies it byte-for-byte.
//   * Warns (stderr) if the file is larger than 1 MiB, but does not fail.
//   * No network, no writes outside the output directory. Exit 0 on success.
//
// Run by the grader as: node /bot/main.ts  (node 22, cwd = /, no network).

import {
  chmodSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const BOT_DIR: string = import.meta.dirname;
const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const SOURCE_PATH: string = join(BOT_DIR, "entry.png");
const DEST_PATH: string = join(OUTPUT_DIR, "entry.png");

const EXPECTED_WIDTH: number = 1024;
const EXPECTED_HEIGHT: number = 1024;
const ONE_MIB: number = 1024 * 1024;

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_SIGNATURE: readonly number[] = [
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
];

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

function readSource(): Buffer {
  let data: Buffer;
  try {
    data = readFileSync(SOURCE_PATH);
  } catch (err) {
    fail(`cannot read ${SOURCE_PATH}: ${String(err)}`);
  }
  return data;
}

function validatePng(data: Buffer): void {
  if (data.length < 24) {
    fail(`entry.png is too small (${data.length} bytes) to be a valid PNG`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (data[i] !== PNG_SIGNATURE[i]) {
      fail("entry.png: invalid PNG signature");
    }
  }
  if (data.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png: first chunk is not IHDR");
  }
  const width: number = data.readUInt32BE(16);
  const height: number = data.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(
      `entry.png: expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, ` +
        `got ${width}x${height}`,
    );
  }
}

function emptyOutputDir(): void {
  let entries: string[];
  try {
    entries = readdirSync(OUTPUT_DIR);
  } catch (err) {
    fail(`cannot list output directory ${OUTPUT_DIR}: ${String(err)}`);
  }
  for (const entry of entries) {
    try {
      rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
    } catch (err) {
      fail(`cannot remove ${join(OUTPUT_DIR, entry)}: ${String(err)}`);
    }
  }
}

function fixModes(dir: string): void {
  for (const entry of readdirSync(dir)) {
    const path: string = join(dir, entry);
    const st = statSync(path);
    if (st.isDirectory()) {
      chmodSync(path, 0o755);
      fixModes(path);
    } else if (st.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

function main(): void {
  const source: Buffer = readSource();
  validatePng(source);

  emptyOutputDir();

  try {
    writeFileSync(DEST_PATH, source);
  } catch (err) {
    fail(`cannot write ${DEST_PATH}: ${String(err)}`);
  }

  try {
    fixModes(OUTPUT_DIR);
  } catch (err) {
    fail(`cannot fix modes under ${OUTPUT_DIR}: ${String(err)}`);
  }

  let written: Buffer;
  try {
    written = readFileSync(DEST_PATH);
  } catch (err) {
    fail(`cannot re-read ${DEST_PATH}: ${String(err)}`);
  }
  if (!written.equals(source)) {
    fail("verification failed: written entry.png differs from source");
  }

  if (source.length > ONE_MIB) {
    process.stderr.write(
      `warning: entry.png is ${source.length} bytes, larger than 1 MiB\n`,
    );
  }
}

main();
