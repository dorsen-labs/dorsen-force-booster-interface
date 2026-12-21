import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Booster Income — Dorsen Force",
  description:
    "Single-Tree 7 ID Recycle System. Track booster income, growth cycles and withdrawals inside Dorsen Force.",
  icons: {
    icon: "/brand/dorsen-force-logo.svg",
  },
  openGraph: {
    title: "Booster Income — Dorsen Force",
    description:
      "Single-Tree 7 ID Recycle System. Track booster income, growth cycles and withdrawals inside Dorsen Force.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-black">
        <div className="app-backdrop" aria-hidden />
        {children}
      </body>
    </html>
  );
}
