/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'game-black': '#0a0a0a',
                'game-dark': '#1a1a1a',
                'game-crimson': '#8a0a1a',
                'game-gold': '#d4af37',
                'game-text': '#e0e0e0',
            },
            fontFamily: {
                'cinematic': ['Cinzel', 'serif'],
                'body': ['Lato', 'sans-serif'],
            },
            animation: {
                'fadeIn': 'fadeIn 1.5s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
