import { siteConfig } from "@/config/site";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

let font: Promise<Buffer> | undefined;

export const renderShareImage = async ({
  title,
  label,
  date,
}: {
  title: string;
  label: string;
  date?: string;
}) => {
  font ??= readFile(
    path.join(process.cwd(), "assets/og/noto-sans-jp-bold.woff"),
  );

  return new ImageResponse(
    <div
      lang="ja-JP"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 76px",
        background: "linear-gradient(135deg, #0b1417 0%, #163132 100%)",
        color: "#f4f7f4",
        fontFamily: "Noto Sans JP",
        fontWeight: 700,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 27,
          color: "#a6d5c6",
        }}
      >
        <div
          style={{
            width: 38,
            height: 3,
            backgroundColor: "#a6d5c6",
          }}
        />
        {label}
      </div>

      <div
        style={{
          display: "block",
          fontSize: 72,
          lineHeight: 1.22,
          letterSpacing: "-0.035em",
          lineClamp: 3,
          overflow: "hidden",
          overflowWrap: "break-word",
        }}
      >
        {title}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #50706a",
          paddingTop: 24,
          fontSize: 25,
          color: "#a6d5c6",
        }}
      >
        <span>{new URL(siteConfig.url).hostname}</span>
        {date && <span>{date}</span>}
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [{ name: "Noto Sans JP", data: await font, weight: 700 }],
    },
  );
};
