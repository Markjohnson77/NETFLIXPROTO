/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                netflix: {
                    red: '#E50914',
                    black: '#141414',
                    dark: '#181818',
                    light: '#2F2F2F'
                }
            },
            animation: {
                'spin-slow': 'spin 1.5s linear infinite',
            }
        },
    },
    plugins: [],
}