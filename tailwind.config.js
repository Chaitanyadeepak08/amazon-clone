/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                amazon: {
                    DEFAULT: '#FF9900',
                    dark: '#131921',
                    light: '#232F3E',
                }
            }
        },
    },
    plugins: [],
}
