import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { business } from "@/lib/content/business";

export const alt = `${business.name} — Repairs quoted in writing before we touch the car`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// MASTER §14 / §3.1 values as literals. ImageResponse renders through Satori,
// which never sees globals.css, so this is the one file outside it that may
// spell a token out. Keep them in step with @theme.
const SURFACE = "#1b1916"; // --color-surface
const FG_1 = "#efe7da"; // --color-fg-1
const FG_2 = "#b5ac9f"; // --color-fg-2
const ACCENT = "#e3a23f"; // --color-accent / --color-accent-line

const MARK_HEIGHT = 120;
// logo-mark-fg1.png is 499×240: the tread from logo-mark-512.png cropped to its
// bounding box and painted --color-fg-1, saved at 2× so resvg downsamples.
// Regenerate with PIL: crop to getbbox(), putalpha() onto a #efe7da fill, resize.
const MARK_WIDTH = 249;

// Static instances, committed so `next build` needs no network. Satori cannot
// pick a weight out of the variable Archivo that next/font serves to the page.
const root = process.cwd();
const fontsDir = join(root, "public", "fonts", "og");
const [archivoMedium, archivoSemiBold, plexMono, markPng] = await Promise.all([
  readFile(join(fontsDir, "Archivo-Medium.ttf")),
  readFile(join(fontsDir, "Archivo-SemiBold.ttf")),
  readFile(join(fontsDir, "IBMPlexMono-Regular.ttf")),
  readFile(join(root, "public", "logo-mark-fg1.png"), "base64"),
]);
const markSrc = `data:image/png;base64,${markPng}`;

const foot = [
  "DIAGNOSTIC WAIVED ON REPAIR",
  "ESTIMATE IN WRITING FIRST",
  `${business.address.city}, ${business.address.region}`.toUpperCase(),
];

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          background: SURFACE,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 0,
            width: 2,
            height: size.height,
            background: ACCENT,
          }}
        />
        <img
          src={markSrc}
          alt=""
          width={MARK_WIDTH}
          height={MARK_HEIGHT}
          style={{ position: "absolute", left: 96, top: 80 }}
        />
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 80 + MARK_HEIGHT + 24,
            fontFamily: "Archivo",
            fontWeight: 600,
            fontSize: 20,
            lineHeight: 1,
            letterSpacing: "2.4px", // 0.12em
            color: FG_1,
          }}
        >
          {business.name.toUpperCase()}
        </div>
        <div
          style={{
            position: "absolute",
            left: 96,
            // Centred in the run between the wordmark and the foot line.
            top: 336,
            width: 900,
            fontFamily: "Archivo",
            fontWeight: 500,
            fontSize: 64,
            lineHeight: 1.04, // --lh-tight
            letterSpacing: "-1.92px", // --tr-tighter
            color: FG_1,
          }}
        >
          Repairs quoted in writing before we touch the car.
        </div>
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 560,
            display: "flex",
            fontFamily: "IBM Plex Mono",
            fontWeight: 400,
            fontSize: 20,
            lineHeight: 1,
            color: FG_2,
          }}
        >
          {foot.map((item, i) => (
            <div key={item} style={{ display: "flex" }}>
              {i > 0 && (
                // One mono space (12px at 20px) each side of the separator.
                <div style={{ color: ACCENT, margin: "0 12px" }}>·</div>
              )}
              <div>{item}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: archivoMedium, weight: 500, style: "normal" },
        { name: "Archivo", data: archivoSemiBold, weight: 600, style: "normal" },
        { name: "IBM Plex Mono", data: plexMono, weight: 400, style: "normal" },
      ],
    },
  );
}
