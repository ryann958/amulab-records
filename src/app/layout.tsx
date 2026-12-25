import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Amulab Records | Cerita Musikmu",
    template: "%s | Amulab Records",
  },
  description:
    "Amulab Records mendukung perjalanan musik dan karya para artis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}