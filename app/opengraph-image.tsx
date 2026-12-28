import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const alt = `${SITE.name} — ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 15% 15%, rgba(99,102,241,0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(6,182,212,0.28), transparent 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 20,
              fontSize: 44,
              fontWeight: 700,
              color: "white",
              background: "linear-gradient(135deg, #6366F1, #06B6D4)",
            }}
          >
            S
          </div>
          <div style={{ color: "#94A3B8", fontSize: 28 }}>{SITE.url.replace("https://", "")}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "8px 20px",
              borderRadius: 999,
              border: "1px solid rgba(99,102,241,0.4)",
              color: "#a5b4fc",
              fontSize: 24,
            }}
          >
            LLM evaluation · Agent memory · Explainable ML
          </div>
          <div style={{ display: "flex", color: "#F8FAFC", fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            {`Hi, I'm ${SITE.name}.`}
          </div>
          <div style={{ color: "#94A3B8", fontSize: 34, maxWidth: 900, lineHeight: 1.35 }}>
            {SITE.headline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, color: "#64748B", fontSize: 26 }}>
          <span style={{ color: "#6366F1" }}>{SITE.role}</span>
          <span>·</span>
          <span>{SITE.location}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
