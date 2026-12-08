import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            gridTemplateRows: {
                // 10 rows that together fill 90vh (minus the nine 1rem gaps), but any row
                // grows past that if a tile's text needs more room, instead of clipping it.
                bento: "repeat(10, minmax(calc((90vh - 9rem) / 10), auto))",
            },
        },
    },
    plugins: [],
} satisfies Config;
