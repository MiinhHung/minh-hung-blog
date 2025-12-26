import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nguyễn Minh Hùng • Blog",
  description: "Personal blog & portfolio của Nguyễn Minh Hùng (Web Developer).",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Nguyễn Minh Hùng • Blog",
    description: "Personal blog & portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}