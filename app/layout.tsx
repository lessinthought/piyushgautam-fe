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
    "Senior Software Engineer in Bengaluru, incoming MSCS at NYU '26. From transistors to tensors to pixels — first principles, all the way up.",
  authors: [{ name: "Piyush Gautam" }],
  openGraph: {
    title: "Piyush Gautam — From Nand to Production",
    description:
      "Senior SWE in Bengaluru. Incoming MSCS @ NYU '26. From transistors to tensors to pixels — first principles, all the way up.",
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
