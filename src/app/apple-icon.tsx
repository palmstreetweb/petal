import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { bg, accent } = business.brand;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={130} height={130} viewBox="0 0 24 24" fill={accent}>
          <path d="M12 1.5c-3.4 2.6-6 6.4-6 10.6 0 4.1 2.7 7.4 6 8.4 3.3-1 6-4.3 6-8.4 0-4.2-2.6-8-6-10.6z" />
          <circle cx="12" cy="13.5" r="1.6" fill={bg} />
        </svg>
      </div>
    ),
    size
  );
}
