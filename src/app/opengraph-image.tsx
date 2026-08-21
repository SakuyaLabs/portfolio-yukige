import { ImageResponse } from "next/og";

export const alt = "Yukige";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OGP画像。next/ogのデフォルトフォントは日本語グリフを持たないため、英語のみで構成する
 * （①〜⑦と共通方針）。`edge` runtimeは指定しない（⑥Nolan Phase 5で、deprecated警告に加え
 * 静的生成が無効化される副作用があると判明したため）。
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#12141C",
          backgroundImage:
            "radial-gradient(circle at 80% 18%, rgba(201,138,61,0.18), transparent 55%), radial-gradient(circle at 10% 90%, rgba(91,123,160,0.2), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            color: "#C98A3D",
            textTransform: "uppercase",
          }}
        >
          Yukige
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 58,
            fontWeight: 700,
            color: "#F4F1E8",
            lineHeight: 1.35,
            maxWidth: 900,
          }}
        >
          A quiet night among the mountains
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 24,
            color: "#9D988B",
          }}
        >
          Onsen ryokan, 8 rooms
        </div>
      </div>
    ),
    { ...size },
  );
}
