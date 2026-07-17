import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const mono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Piyush Gautam — From Nand to Production",
  description:
    "Founder & engineer in Bengaluru, building Cernis. AI systems, backends, and real-time graphics.",
  authors: [{ name: "Piyush Gautam" }],
  openGraph: {
    title: "Piyush Gautam — From Nand to Production",
    description:
      "Founder & engineer in Bengaluru, building Cernis. AI systems, backends, and real-time graphics.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F2EFE6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${grotesk.variable} ${mono.variable}`}>
      <body className="bg-bone text-ink antialiased grain">{children}</body>
    </html>
  );
}
