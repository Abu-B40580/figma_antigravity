/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#556B2F', // Dark Olive Green
                secondary: '#F5F5DC', // Beige/Cream
                accent: '#DAA520', // Golden
                'light-green': '#F0F8F1',
                'brown-footer': '#8B4513'
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
