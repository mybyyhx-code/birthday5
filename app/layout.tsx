import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "mybhappybirthday",
  description: "A quiet birthday time capsule for warm messages from friends."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
