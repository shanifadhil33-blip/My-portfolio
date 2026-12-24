import { readFileSync } from "node:fs";
import { join } from "node:path";
import { HEADLINE, ROLE } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `Adhil Shanif, ${ROLE}: ${HEADLINE}`;

// Read at build time; the card is generated once as a static image.
const portrait = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public/adhil-portrait.jpg")).toString("base64")}`;

export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#25427f",
        backgroundImage: "linear-gradient(115deg, #1b3164 0%, #2f56a4 48%, #1d3568 100%)",
        borderBottom: "26px solid #f5cf45",
        padding: "64px 72px",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 720 }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28, fontWeight: 700, color: "#182c59", backgroundColor: "#f7f9fc", padding: "10px 24px", alignSelf: "flex-start" }}>
          Adhil Shanif
        </div>
        <div
          style={{
            marginTop: 28,
            maxWidth: 590,
            fontSize: 78,
            fontWeight: 700,
            color: "#eef2f6",
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          {HEADLINE}
        </div>
        <div style={{ marginTop: 32, fontSize: 30, color: "#d3ddef", lineHeight: 1.35 }}>
          {`${ROLE} · Dubai`}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
      <img
        src={portrait}
        alt=""
        width={300}
        height={375}
        style={{ borderRadius: 4, objectFit: "cover", border: "1px solid rgba(255,255,255,0.12)" }}
      />
    </div>
  );
}
