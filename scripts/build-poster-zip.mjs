// Builds public/downloads/vetssi-posters-DRAFT.zip from the six poster files
// plus a README stating their draft status. Runs before `dev` and `build`.
//
// Dependency-free: a "stored" (uncompressed) ZIP. The posters are PNGs, which
// are already compressed. Output is deterministic (fixed timestamps), so an
// unchanged poster set produces a byte-identical archive.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTER_DIR = path.join(ROOT, "public", "downloads", "posters");
const OUT = path.join(ROOT, "public", "downloads", "vetssi-posters-DRAFT.zip");

const README = `VetSSI clinical posters: CLINICAL REVIEW DRAFTS
================================================

These six posters are preliminary clinical review drafts. They are not
approved for clinical use and are not for public distribution.

The QR codes shown in the artwork are placeholders and are NOT functional.
Functional codes will link to stable topic addresses (vetssi.com/t/...).

The images are screen-resolution previews, not print-ready files.

  1. Instrument Processing and Sterilisation
  2. Surgical Changing Area
  3. Patient Preparation
  4. Operating Theatre Entrance
  5. Operating Theatre
  6. Postoperative Care (Recovery and Hospitalisation)

Each poster's activities, with links to instructions and supporting
protocols: https://vetssi.com/posters
`;

const CRC_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// 2026-12-01 00:00, DOS format.
const DOS_TIME = 0;
const DOS_DATE = ((2026 - 1980) << 9) | (12 << 5) | 1;

function buildZip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf8");
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); // version needed
    local.writeUInt16LE(0x0800, 6); // UTF-8 names
    local.writeUInt16LE(0, 8); // stored
    local.writeUInt16LE(DOS_TIME, 10);
    local.writeUInt16LE(DOS_DATE, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, nameBuf, data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4); // version made by
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(DOS_TIME, 12);
    central.writeUInt16LE(DOS_DATE, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, nameBuf);

    offset += 30 + nameBuf.length + data.length;
  }
  const centralSize = centrals.reduce((n, b) => n + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...centrals, end]);
}

const files = fs.readdirSync(POSTER_DIR).filter((f) => f.endsWith(".png")).sort();
if (files.length !== 6) {
  throw new Error(`Expected 6 posters in ${POSTER_DIR}, found ${files.length}`);
}
const entries = [
  { name: "vetssi-posters-DRAFT/README.txt", data: Buffer.from(README.replace(/\n/g, "\r\n"), "utf8") },
  ...files.map((f) => ({ name: `vetssi-posters-DRAFT/${f}`, data: fs.readFileSync(path.join(POSTER_DIR, f)) })),
];
fs.writeFileSync(OUT, buildZip(entries));
console.log(`Poster collection: ${path.relative(ROOT, OUT)} (${files.length} posters)`);
