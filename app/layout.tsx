import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MUMU Morning Brief — 미국 뉴스를 업무와 주식으로",
  description:
    "Gemini API 키 하나로 전날 미국 뉴스를 내 업무 영향, 시장 시나리오, 동료에게 공유할 한마디로 바꾸는 무료 브리핑 도구",
  openGraph: {
    title: "MUMU Morning Brief",
    description: "어제 미국 뉴스를 오늘 내 업무와 주식으로. Gemini API 키 하나로 완성합니다.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MUMU Morning Brief" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MUMU Morning Brief",
    description: "어제 미국 뉴스를 오늘 내 업무와 주식으로.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
