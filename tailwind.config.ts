import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "fed-bg-primary": "#050816",
        "fed-bg-secondary": "#0B1020",
        "fed-surface": "#111827",
        "fed-border": "rgba(255,255,255,0.08)",
        "fed-orange": "#F26522",
        "fed-orange-soft": "#FF8A4C",
        "fed-blue": "#3B82F6",
        "fed-purple": "#8B5CF6",
        "fed-text-primary": "#FFFFFF",
        "fed-text-secondary": "rgba(255,255,255,0.7)",
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      keyframes: {
        "pulse-node": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(1.5)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        aurora: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(242,101,34,0.3)" },
          "50%": { boxShadow: "0 0 60px rgba(242,101,34,0.8)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "rise": {
          "0%": { transform: "translateY(0px)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-100vh)", opacity: "0" },
        },
      },
      animation: {
        "pulse-node": "pulse-node 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
        "aurora": "aurora 8s ease infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        "rise": "rise 8s ease-in-out infinite",
      },
      backgroundImage: {
        "fed-gradient": "linear-gradient(135deg, #050816 0%, #0B1020 50%, #0D0A1E 100%)",
        "orange-gradient": "linear-gradient(135deg, #F26522, #FF8A4C)",
        "blue-purple-gradient": "linear-gradient(135deg, #3B82F6, #8B5CF6)",
      },
    },
  },
  plugins: [],
};
export default config;
