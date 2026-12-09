import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = await readFile(join(process.cwd(), "public/brand/mark.png"));
const jakarta500 = await readFile(join(process.cwd(), "assets/og/PlusJakartaSans-500.woff"));
const jakarta800 = await readFile(join(process.cwd(), "assets/og/PlusJakartaSans-800.woff"));
const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fffdf6",
          fontFamily: "Jakarta",
          color: "#1c1a17",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={markSrc} width={84} height={84} alt="" />
          <div style={{ display: "flex", fontSize: 52, fontWeight: 800 }}>
            <span>Infer</span>
            <span style={{ color: "#b45309" }}>Dove</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>
            Hospitality intelligence, without the wait.
          </div>
          <div style={{ fontSize: 30, color: "#4a4640" }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {["Sub-second dashboards", "Data Health built in", "AI on governed metrics"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: 999,
                background: "#fff8e1",
                color: "#b45309",
                fontSize: 24,
                fontWeight: 500,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Jakarta", data: jakarta500, weight: 500, style: "normal" },
        { name: "Jakarta", data: jakarta800, weight: 800, style: "normal" },
      ],
    },
  );
}
