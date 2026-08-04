/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#07080c",
          card: "#0d0f17",
          border: "rgba(0, 243, 255, 0.15)",
          cyan: "#00f3ff",
          magenta: "#ff0055",
          purple: "#b026ff",
          green: "#00ff66",
          amber: "#ffb700",
          gray: "#8a99ad",
          dark: "#121522"
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif']
      },
      animation: {
        'scanline': 'scanline 8s linear infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'glitch-anim': 'glitch-skew 1s infinite linear alternate-reverse',
        'float': 'float 6s ease-in-out infinite'
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 8px rgba(0,243,255,0.4))' },
          '50%': { opacity: '0.9', filter: 'drop-shadow(0 0 18px rgba(0,243,255,0.8))' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}
