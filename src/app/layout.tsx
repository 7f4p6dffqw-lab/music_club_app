import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "音楽部 管理アプリ",
  description: "部員・バンド・活動記録の管理",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
