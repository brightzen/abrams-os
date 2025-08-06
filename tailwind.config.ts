import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: false,
  theme: {
    extend: {
      colors: {
        background: "#fafafa",
        foreground: "#171717",
        "sidebar-bg": "#f5f5f0",
        "input-bg": "#ffffff",
        "border-color": "#e5e5e0",
        "accent-orange": "#ff6b35",
        "accent-blue": "#3b82f6",
        "text-muted": "#6b7280",
        primary: {
          DEFAULT: "#171717",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#f5f5f5",
          foreground: "#171717",
        },
        muted: {
          DEFAULT: "#f5f5f5",
          foreground: "#737373",
        },
        border: "#e5e5e5",
        input: "#e5e5e5",
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
      },
    },
  },
};
export default config; 