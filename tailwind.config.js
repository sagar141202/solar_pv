/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0b1220',
                page: '#0f172a',
                accent: '#00d084',
                violet: '#7c5cff',
                info: '#3aa0ff',
                warning: '#ffb020',
                danger: '#ff4d6d',
                text: '#e6eef8',
                muted: '#9fb1c6'
            },
        },
    },
    plugins: [],
}
