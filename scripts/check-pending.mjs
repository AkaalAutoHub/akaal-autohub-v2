// Release gate (MASTER §9.10): with NEXT_PUBLIC_RELEASE=1 the build fails while
// any plate is still waiting on a client photo. Two signals are scanned in
// app/ and components/: a `<Plate>` tag with no `src` prop (the condition
// itself — Plate derives `data-pending` from `!src`, so call sites never write
// the attribute) and the `TODO(client): photo` comment beside it.
// components/ui/Plate.tsx defines the pending state and is exempt.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";

if (process.env.NEXT_PUBLIC_RELEASE !== "1") process.exit(0);

const ROOTS = ["app", "components"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mdx"]);
const EXEMPT = new Set(["components/ui/Plate.tsx"]);
const PATTERNS = ["TODO(client): photo"];
const PLATE_RE = /<Plate\b[\s\S]*?\/>/g; // Plate is always self-closing

const hits = [];
for (const root of ROOTS) {
  if (!existsSync(root)) continue;
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !EXTENSIONS.has(extname(entry.name))) continue;
    const file = relative(process.cwd(), join(entry.parentPath ?? entry.path, entry.name));
    if (EXEMPT.has(file)) continue;
    const text = readFileSync(file, "utf8");
    const found = PATTERNS.filter((p) => text.includes(p));
    const srcless = (text.match(PLATE_RE) ?? []).filter((tag) => !/\bsrc=/.test(tag));
    if (srcless.length) found.push(`${srcless.length} <Plate> without src`);
    if (found.length) hits.push(`${file}  (${found.join(", ")})`);
  }
}

if (hits.length) {
  console.error("Release build blocked: pending client photos remain.\n");
  for (const h of hits) console.error(`  ${h}`);
  console.error("\nDrop the photo into public/photos/, set `src` on the <Plate>, delete the TODO(client) line.");
  process.exit(1);
}
