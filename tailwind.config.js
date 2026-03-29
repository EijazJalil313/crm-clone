import colors from './src/theme/colors.js'

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: colors.app.background,
                surface: colors.app.surfaceElevated,
                surfaceLight: colors.app.backgroundAlt,

                primary: colors.brand.primary,
                'primary-hover': colors.brand.primaryHover,
                'primary-active': colors.brand.primaryActive,

                'text-primary': colors.text.primary,
                'text-secondary': colors.text.secondary,
                'text-muted': colors.text.muted,
                placeholder: colors.text.muted,

                border: colors.border.strong,

                success: colors.semantic.success,
                warning: colors.semantic.warning,
                danger: colors.semantic.danger,
            },
            fontFamily: {
                montserrat: ['Montserrat', 'sans-serif'],
            },
        },
        plugins: [],
    },
}
