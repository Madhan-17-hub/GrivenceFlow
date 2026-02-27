import { theme } from './src/theme';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: theme.colors,
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            animation: theme.extend.animation,
            keyframes: theme.extend.keyframes,
        },
    },
    plugins: [],
}
