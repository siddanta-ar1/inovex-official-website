/**
 * Generates low-quality image placeholders (LQIP) for every photograph in
 * public/, and writes them to app/lib/image-blur.ts as base64 data URIs.
 *
 * next/image only produces a blurDataURL automatically for statically imported
 * images. Everything on this site is referenced by string path, so without this
 * every photo pops in from an empty box. A 16px-wide JPEG is ~300-600 bytes,
 * small enough to inline in the HTML and still carry the image's colour.
 *
 * Run:  node scripts/gen-blur.mjs
 */
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const PUBLIC = path.resolve("public");
const PHOTO_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
/* Logos and wordmarks are flat art on transparency — a blurred smear behind
 * them looks like a rendering fault, not a loading state. */
const SKIP = /^(inovex-|partner-)/;

async function walk(dir, prefix = "") {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const rel = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      out.push(...(await walk(path.join(dir, entry.name), rel)));
    } else if (PHOTO_EXT.has(path.extname(entry.name).toLowerCase())) {
      if (!SKIP.test(entry.name)) out.push(rel);
    }
  }
  return out;
}

const files = (await walk(PUBLIC)).sort();
const entries = [];

for (const rel of files) {
  const buf = await sharp(path.join(PUBLIC, rel))
    .resize(16, 16, { fit: "inside" })
    .jpeg({ quality: 40 })
    .toBuffer();
  entries.push([rel, `data:image/jpeg;base64,${buf.toString("base64")}`]);
}

const body = entries
  .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
  .join("\n");

await writeFile(
  path.resolve("app/lib/image-blur.ts"),
  `/*
 * GENERATED FILE — do not edit by hand.
 * Regenerate with \`node scripts/gen-blur.mjs\` after adding or replacing a
 * photograph in public/.
 *
 * Maps a public path to a 16px base64 JPEG used as next/image's blurDataURL.
 * See the script for why these are not produced automatically.
 */
export const IMAGE_BLUR: Record<string, string> = {
${body}
};

/** Undefined for anything unknown, which \`Media\` treats as "no placeholder". */
export function blurFor(src: string): string | undefined {
  return IMAGE_BLUR[src];
}
`,
  "utf8",
);

const bytes = entries.reduce((n, [, v]) => n + v.length, 0);
console.log(`generated ${entries.length} placeholders, ${(bytes / 1024).toFixed(1)} KB total`);
console.log(`average ${Math.round(bytes / entries.length)} bytes each`);
