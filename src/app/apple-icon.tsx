import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iOS, drawn from the same mark as the favicon. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#c2410c",
      }}
    >
      <svg width="132" height="132" viewBox="0 0 32 32">
        <path
          d="M8.5 15.5 16 9l7.5 6.5v8h-15z"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="17.2" r="2.1" fill="#fff" />
        <rect x="15" y="18.2" width="2" height="3.4" rx=".6" fill="#fff" />
      </svg>
    </div>,
    size,
  );
}
