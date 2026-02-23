/** @type {import('tailwindcss').Config} */
const config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fbf9f1',
                    100: '#f5efd5',
                    200: '#ebe0aa',
                    300: '#e0cc78',
                    400: '#d5b54e',
                    500: '#d4af37', // Gold #D4AF37
                    600: '#aa8625',
                    700: '#886420',
                    800: '#725120',
                    900: '#624420',
                    950: '#38240f',
                },
                surface: {
                    50: '#f6f6f7',
                    100: '#e1e3e6',
                    200: '#c2c6cd',
                    300: '#9ba2ae',
                    400: '#767f8f',
                    500: '#5b6475',
                    600: '#464d5c',
                    700: '#3a3f4b',
                    800: '#323640',
                    900: '#2b2e35',
                    950: '#1a1c20',
                },
                accent: {
                    50: '#fdf2f8',
                    100: '#fce7f3',
                    200: '#fbcfe8',
                    300: '#f9a8d4',
                    400: '#f472b6',
                    500: '#ec4899',
                    600: '#db2777',
                    700: '#be185d',
                    800: '#9d174d',
                    900: '#831843',
                    950: '#500724',
                }
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            fontFamily: {
                sans: ['var(--font-inter)'],
                serif: ['var(--font-playfair)'],
            },
            letterSpacing: {
                widest: '0.1em',
                mega: '0.25em',
            },
            keyframes: {
                shimmer: {
                    '100%': { transform: 'translateX(100%)' },
                },
            },
            animation: {
                shimmer: 'shimmer 2s infinite',
            },
        },
    },
    plugins: [],
};

export default config;
