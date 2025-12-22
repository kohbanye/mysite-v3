import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/site";
import "highlight.js/styles/github-dark.css";
import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Sans_Mono } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans",
  subsets: ["latin"],
});

const notoSansMono = Noto_Sans_Mono({
  variable: "--font-noto-sans-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

type Props = Readonly<{ children: React.ReactNode }>;

const RootLayout = ({ children }: Props) => {
  return (
    <html lang="en">
      <body
        className={`${notoSansJP.variable} ${notoSansMono.variable} antialiased`}
      >
        <Layout>{children}</Layout>
      </body>
    </html>
  );
};

export default RootLayout;
