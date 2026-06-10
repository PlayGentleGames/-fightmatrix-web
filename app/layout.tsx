import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { metadataCopy } from "@/content/homepage";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fightmatrix.bigdogstudios.app"),
  title: metadataCopy.title,
  description: metadataCopy.description,
  openGraph: {
    title: metadataCopy.title,
    description: metadataCopy.description,
    type: "website",
    url: "https://fightmatrix.bigdogstudios.app",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FightMatrix — Source-backed UFC matchup context",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataCopy.title,
    description: metadataCopy.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased`}>{children}</body>
    </html>
  );
}
