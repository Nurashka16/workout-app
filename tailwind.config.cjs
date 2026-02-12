/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "index.html",
        "src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-family)', 'sans-serif'],
                raleway: ['var(--second-family)', 'sans-serif'],
                gilroy: ['var(--third-family)', 'sans-serif'],
            },
        }
    },
    plugins: [],
};