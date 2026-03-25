/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "var(--primary)",
                "primary-foreground": "var(--primary-foreground)",
                secondary: "var(--secondary)",
                "secondary-foreground": "var(--secondary-foreground)",
                destructive: "var(--destructive)",
                "destructive-foreground": "var(--destructive-foreground)",
                muted: "var(--muted)",
                "muted-foreground": "var(--muted-foreground)",
            },
            fontFamily: {
                montserrat: ['Montserrat', 'sans-serif'],
            },
        },
        plugins: [],
    },
}
