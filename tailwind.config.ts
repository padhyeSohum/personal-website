import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            // The actual colour values live in src/app/globals.css (:root).
            colors: {
                ink: {
                    DEFAULT: "rgb(var(--ink-900) / <alpha-value>)",
                    950: "rgb(var(--ink-950) / <alpha-value>)",
                    900: "rgb(var(--ink-900) / <alpha-value>)",
                    800: "rgb(var(--ink-800) / <alpha-value>)",
                    700: "rgb(var(--ink-700) / <alpha-value>)",
                    600: "rgb(var(--ink-600) / <alpha-value>)",
                },
                fg: "rgb(var(--fg) / <alpha-value>)",
                accent: "rgb(var(--accent) / <alpha-value>)",
            },
            fontFamily: {
                // Inter for regular text (loaded in src/app/layout.tsx).
                sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
                // Menlo for emphasized words.
                mono: ["Menlo", "ui-monospace", "SFMono-Regular", "Consolas", "Liberation Mono", "monospace"],
            },
            keyframes: {
                // Gentle bob for the "scroll down" arrow.
                nudge: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(6px)" },
                },
                "fade-in": {
                    from: { opacity: "0" },
                    to: { opacity: "1" },
                },
            },
            animation: {
                nudge: "nudge 2s ease-in-out infinite",
                "fade-in": "fade-in 300ms ease-out",
            },
        },
    },
    plugins: [],
} satisfies Config;
