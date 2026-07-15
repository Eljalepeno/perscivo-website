import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "#0D0F12",
        surface: "#15181D",
        surface2: "#1B1F26",
        text: "#F5F7FA",
        muted: "#A8AFBA",
        border: "#2A2F37",
        accent: {
          DEFAULT: "#5E7CFF",
          dim: "#4A63CC",
          bright: "#7C96FF",
        },
        signal: {
          high: "#5FBF8F",
          medium: "#D9A85E",
          low: "#C97575",
        },
      },
      fontFamily: {
        sans: [
          "Inter var",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 5vw, 4.75rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 3.6vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.6rem, 2.4vw, 2.1rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        container: "1180px",
      },
      borderRadius: {
        card: "14px",
        pill: "999px",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 20px 40px -24px rgba(0,0,0,0.6)",
        glow: "0 0 0 1px rgba(94,124,255,0.4), 0 0 40px -8px rgba(94,124,255,0.35)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(94,124,255,0.08) 0%, rgba(13,15,18,0) 60%)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        rise: "rise 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "pulse-dot": "pulse-dot 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
