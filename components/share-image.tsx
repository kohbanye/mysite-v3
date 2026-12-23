import { siteConfig } from "@/config/site";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";

export const shareImageSize = { width: 1200, height: 630 };

let font: Promise<Buffer> | undefined;

const createShareImage = async (content: ReactElement) => {
  font ??= readFile(
    path.join(process.cwd(), "assets/og/noto-sans-jp-bold.woff"),
  );

  return new ImageResponse(content, {
    ...shareImageSize,
    fonts: [{ name: "Noto Sans JP", data: await font, weight: 700 }],
  });
};

export const renderShareImage = ({
  title,
  label,
}: {
  title: string;
  label: string;
}) =>
  createShareImage(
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
      </div>
    </div>,
  );

export const renderNoteShareImage = (title: string) =>
  createShareImage(
    <div
      lang="ja-JP"
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundColor: "#333c4a",
        color: "#faeedf",
        fontFamily: "Noto Sans JP",
        fontWeight: 700,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 97,
          top: 70,
          width: 973,
          height: 469,
          borderRadius: 36,
          backgroundColor: "#465568",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 125,
          top: 95,
          width: 1003,
          height: 480,
          borderRadius: 36,
          border: "2px solid #8a9bb1",
          backgroundColor: "#536277",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 152,
          top: 122,
          width: 949,
          height: 426,
          borderRadius: 27,
          border: "2px solid #74849b",
          backgroundColor: "#434f63",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 154,
          width: 824,
          height: 354,
          borderLeft: "3px solid #899bb4",
          borderBottom: "3px solid #899bb4",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 155,
          left: 1007,
          display: "flex",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: "#8599b2",
          }}
        />
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: "#aec0d4",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 166,
          right: 148,
          bottom: 163,
          left: 206,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "block",
            fontSize: 73,
            lineHeight: 1.36,
            lineClamp: 3,
            overflow: "hidden",
            whiteSpace: "pre-line",
            wordBreak: "break-word",
          }}
        >
          {title}
        </div>
      </div>
    </div>,
  );
