import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { deep: "#064B35", fresh: "#65B82E", gold: "#D6A443", navy: "#081F44", ivory: "#FAF9F4" },
    fontFamily: { serif: ["var(--font-playfair)", "Georgia", "serif"], sans: ["var(--font-montserrat)", "system-ui", "sans-serif"] },
    boxShadow: { soft: "0 1px 2px rgba(6,75,53,.06),0 8px 18px -6px rgba(6,75,53,.12),0 28px 48px -22px rgba(6,75,53,.28)" },
  } },
  plugins: [],
} satisfies Config;
