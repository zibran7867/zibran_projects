import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}",
        "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
    ],
    plugins: [heroui({
        themes: {
            light: {
                extend: "light", // <- inherit default values from dark theme
                colors: {
                    background: {
                        DEFAULT: "#FFF8E7",
                    },
                    default: {
                        50: "#f6f6f6",
                    },
                    primary: {
                        DEFAULT: "#FCB400",
                        50: "#0000",
                        100: "#767676",
                        200: "#FFE5C3",
                        foreground: "#000"
                    },
                    secondary: {
                        DEFAULT: "#FE8F00",
                        50: "#FF6F00",
                    },
                    danger: {
                        DEFAULT: '#fc0303',
                        50: '#ffd4d4'
                    },
                    focus: "#F182F6",
                },
            },
        },
    },)]
};