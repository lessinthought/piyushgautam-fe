import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F2EFE6",
        ink: "#0A0A0A",
        zap: "#F0FF00",
        coral: "#FF3D2E",
        ultra: "#2E36FF",
        sand: "#E5E0CF",
      },
      fontFamily: {
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        body: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "10xl": ["clamp(4rem, 14vw, 13rem)", { lineHeight: "0.85", letterSpacing: "-0.04em" }],
        "9xl": ["clamp(3rem, 10vw, 10rem)", { lineHeight: "0.88", letterSpacing: "-0.035em" }],
        "8xl": ["clamp(2.5rem, 8vw, 7.5rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "7xl": ["clamp(2rem, 6.5vw, 6rem)", { lineHeight: "0.92", letterSpacing: "-0.025em" }],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-rev": "marquee-rev 35s linear infinite",
        grain: "grain 8s steps(10) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-5%,-10%)" },
          "30%": { transform: "translate(3%,-15%)" },
          "50%": { transform: "translate(12%,9%)" },
          "70%": { transform: "translate(-9%,4%)" },
          "90%": { transform: "translate(4%,-3%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
