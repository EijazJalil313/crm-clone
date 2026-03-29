/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: '#291866',
                surface: '#1f124f',
                surfaceLight: '#2e1c78',

                primary: '#6366f1',
                'primary-hover': '#4f46e5',
                'primary-active': '#4338ca',

                'text-primary': '#ffffff',
                'text-secondary': '#cbd5f5',
                'text-muted': '#94a3b8',
                placeholder: '#64748b',

                border: '#3b2a85',

                success: '#22c55e',
                warning: '#f59e0b',
                danger: '#ef4444',
            },
            fontFamily: {
                montserrat: ['Montserrat', 'sans-serif'],
            },
        },
        plugins: [],
    },
}
