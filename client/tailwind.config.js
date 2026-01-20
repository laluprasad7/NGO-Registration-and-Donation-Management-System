/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            fontFamily: {
                sans: ['Exo 2', 'sans-serif'],
                display: ['Orbitron', 'sans-serif'],
            },
            colors: {
                // High-Tech Cyberpunk Palette
                background: '#030712', // Very dark blue/black
                surface: '#0f172a',    // Slightly lighter for cards
                primary: {
                    DEFAULT: '#0ea5e9', // Sky Blue Neon
                    glow: '#38bdf8',
                },
                secondary: {
                    DEFAULT: '#a855f7', // Purple Neon
                    glow: '#c084fc',
                },
                accent: {
                    DEFAULT: '#10b981', // Emerald Neon
                    glow: '#34d399',
                },
                'cyber-black': '#020617',
                'neon-blue': '#00f3ff',
                'neon-purple': '#bf00ff',
            },
            backgroundImage: {
                'tech-grid': "radial-gradient(circle at center, transparent 0%, #030712 100%), linear-gradient(rgba(14, 165, 233, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(14, 165, 233, 0.1) 1px, transparent 1px)",
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            },
            boxShadow: {
                'neon-blue': '0 0 5px theme("colors.neon-blue"), 0 0 20px theme("colors.neon-blue")',
                'neon-purple': '0 0 5px theme("colors.neon-purple"), 0 0 20px theme("colors.neon-purple")',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        },
    },
    plugins: [],
}
