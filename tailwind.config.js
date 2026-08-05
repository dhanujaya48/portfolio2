/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          dark: '#8B5CF6',
          glow: 'rgba(108, 99, 255, 0.4)',
        },
        secondary: {
          DEFAULT: '#00E5FF',
          glow: 'rgba(0, 229, 255, 0.4)',
        },
        accent: {
          DEFAULT: '#00FFA3',
          glow: 'rgba(0, 255, 163, 0.4)',
        },
        darkBg: {
          DEFAULT: '#09090B',
          card: '#18181B',
          lighter: '#27272A',
          border: 'rgba(255, 255, 255, 0.1)',
        }
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      },
      boxShadow: {
        'glow-primary': '0 0 25px rgba(108, 99, 255, 0.35)',
        'glow-secondary': '0 0 25px rgba(0, 229, 255, 0.35)',
        'glow-accent': '0 0 25px rgba(0, 255, 163, 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
