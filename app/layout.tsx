import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VA-26順番メーカー",
  description: "ルーレットより早く順番を決めれます",
  openGraph: {
    title: "VA-26順番メーカー",
    description: "ルーレットより早く順番を決めれます",
    url: "https://order-va-26.vercel.app/",
    siteName: "順番メーカー",
    locale: "ja_JP",
    type: "article",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
