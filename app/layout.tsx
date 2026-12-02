import type { Metadata, Viewport } from "next";
import { Doto, Geist_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { CalEmbed } from "@/components/cal-embed";
import { Cursor } from "@/components/cursor";
import { Field } from "@/components/field";
import { Hud } from "@/components/hud";
import { Motion } from "@/components/motion";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const display = Instrument_Sans({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const dot = Doto({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-dot",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-mono",
  display: "swap",
});

// Runs before first paint: marks JS as available (reveals depend on it) and
// restores the visitor's inverted/normal choice.
const BOOT = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: [
    "Piyush Gautam",
    "Piyush Gautam portfolio",
    "Piyush Gautam Cernis",
    "Cernis co-founder",
    "Cernis CTO",
    "agentic AI engineer",
    "multi-agent systems",
    "SDLC automation",
    "AI engineer Bengaluru",
    "computer vision",
    "Three.js developer",
    "IIT Kharagpur",
  ],
  alternates: {
    canonical: "/",
    types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
    firstName: "Piyush",
    lastName: "Gautam",
    username: "lessinthought",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Piyush Gautam, co-founder and CTO of Cernis: a portrait drawn in points",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${dot.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div className="guides" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        {children}
        <Field />
        <Hud />
        <Cursor />
        <Motion />
        <CalEmbed />
      </body>
    </html>
  );
}
