import type {Config} from 'tailwindcss';
import {nextui} from '@nextui-org/react';

const config: Config = {
    content: [
        './app/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
    ],
    plugins: [
        nextui({
            themes: {
                light: {
                    colors: {
                        primary: {DEFAULT: '#b45309', foreground: '#ffffff'},
                    },
                },
            },
        }),
    ],
};
export default config;
