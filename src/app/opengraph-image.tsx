
import { ImageResponse } from "next/og";

export const alt =
  "60 SECONDS — The Year That Almost Slipped Away";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0D2B17",
          color: "#FFD438",
          padding: "60px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "65%",
          }}
        >
          <div
            style={{
              fontSize: 42,
              fontWeight: 900,
              color: "#FFF3D3",
            }}
          >
            monica.
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                fontSize: 150,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              60
            </div>

            <div
              style={{
                fontSize: 95,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              SECONDS.
            </div>

            <div
              style={{
                fontSize: 30,
                color: "#FFF3D3",
                marginTop: 20,
              }}
            >
              The Year That Almost Slipped Away.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 19,
              color: "#BCE5CD",
            }}
          >
            <div>THE ART OF THE UNEXPECTED</div>
            <div style={{ marginTop: 8 }}>
              An interactive experience by Uzor
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 55,
            top: 135,
            width: 360,
            height: 360,
            borderRadius: "50%",
            border: "18px solid #009421",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 290,
              height: 290,
              borderRadius: "50%",
              border: "5px solid #FFD438",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontWeight: 900,
              }}
            >
              01:00
            </div>

            <div
              style={{
                fontSize: 19,
                color: "#BCE5CD",
              }}
            >
              EVERY SECOND COUNTS
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
