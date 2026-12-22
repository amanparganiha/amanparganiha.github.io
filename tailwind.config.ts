import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: token("ground"),
        surface: token("surface"),
        sunk: token("sunk"),
        ink: { DEFAULT: token("ink"), 2: token("ink-2") },
        line: token("line"),
        bad: { DEFAULT: token("bad"), on: token("on-bad") },
      },
      fontFamily: {
        sans: ["Figtree", "system-ui", '"Segoe UI"', "sans-serif"],
      },
      borderRadius: {
        control: "10px",
        panel: "18px",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
