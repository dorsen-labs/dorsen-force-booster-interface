import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import ContextProvider from "@/context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Booster Income — Dorsen Force",
  description:
    "2×1 Matrix & Multi-Slot Booster Protocol. Join slots, track live positions, and claim cycle & referral rewards on-chain.",
  icons: {
    icon: "/brand/dorsen-force-logo.svg",
  },
  openGraph: {
    title: "Booster Income — Dorsen Force",
    description:
      "2×1 Matrix & Multi-Slot Booster Protocol. Join slots, track live positions, and claim cycle & referral rewards on-chain.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#06050c",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const headersObj = await headers();
  const cookies = headersObj.get("cookie");

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#06050c]">
        <div className="app-backdrop" aria-hidden />
        <ContextProvider cookies={cookies}>{children}</ContextProvider>
      </body>
    </html>
  );
}
