const { colors, backgroundImage, typographyComponents, fontFamily } = require('./theme.ts');
const { createThemes } = require('tw-colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],

    content: [
        './pages/**/*.{js,jsx,ts,tsx}',
        './components/**/*.{js,jsx,ts,tsx}',
        './app/**/*.{js,jsx,ts,tsx}',
        './src/**/*.{js,jsx,ts,tsx}',
        './views/**/*.{js,jsx,ts,tsx}',
        './@/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        screens: {
            sm: '576px',

            md: '768px',

            lg: '992px',

            xl: '1200px',

            xxl: '1600px',

            '3xl': '1920px',
        },
        extend: {
            boxShadow: {
                xs: '0px 2px 24px 0px #00000008', // shadow-xsmall
                sm: '0px 2px 36px 0px #0000000A', // shadow-small
                md: '0px 6px 15px -2px #10182814', // shadow-medium
                lg: '0px 8px 24px -3px #1018281A', // shadow-large
                xl: '0px 20px 40px -8px #1018281A', // shadow-xlarge
                xxl: '0px 25px 60px -15px #10182833', // shadow-xxlarge
                'green-12': '0px 0px 36px 0px #C2EAE91F',
                'green-14': '2px 4px 24px 0px #62C9C524',
            },
            textShadow: {
                sm: '0px 2px 6px rgba(16, 24, 40, 0.10)',
                xs: '0px 1px 2px rgba(16, 24, 40, 0.04), 0px 1px 2px rgba(16, 24, 40, 0.04)',
            },
            colors: {
                ...colors,
            },
            backgroundImage: backgroundImage,
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
            },
            gridTemplateColumns: {
                'list-page-2': 'repeat(2, minmax(0, 360px))',
                'list-page-3': 'repeat(3, minmax(0, 360px))',
                'list-page-4': 'repeat(4, minmax(0, 360px))',
                'list-page-5': 'repeat(5, minmax(0, 360px))',
                24: 'repeat(24, minmax(0, 1fr))',
            },
            gridColumn: {
                'span-14': 'span 14 / span 14',
            },
            fontFamily,
        },
    },
    plugins: [
        require('tailwindcss-animate'),
        /** @type {import('tailwindcss/types/config').PluginCreator} */
        ({ addUtilities }) => {
            addUtilities(
                {
                    '.flex-center-between': {
                        '@apply flex items-center justify-between': {},
                    },
                    '.flex-center': {
                        '@apply flex items-center justify-center': {},
                    },
                },
                ['responsive', 'hover']
            );

            addUtilities(typographyComponents);
        },
        createThemes({
            ...colors,
        }),
    ],
};
