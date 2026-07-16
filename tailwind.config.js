/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05060f',
          900: '#080a16',
          850: '#0b0e1f',
          800: '#0f1228',
          700: '#161a36',
          600: '#1e2347',
        },
        aurora: {
          blue: '#3b82f6',
          cyan: '#22d3ee',
          violet: '#8b5cf6',
          pink: '#ec4899',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Clash Display"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'aurora-1': 'aurora1 18s ease-in-out infinite',
        'aurora-2': 'aurora2 22s ease-in-out infinite',
        'aurora-3': 'aurora3 26s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'float-mid': 'floatMid 6s ease-in-out infinite',
        'float-fast': 'floatFast 4s ease-in-out infinite',
        'spin-slow': 'spinSlow 24s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'gradient-x': 'gradientX 6s ease infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'scroll-x': 'scrollX 40s linear infinite',
        'scroll-x-rev': 'scrollXRev 40s linear infinite',
        'wave': 'wave 8s ease-in-out infinite',
        'border-spin': 'borderSpin 4s linear infinite',
      },
      keyframes: {
        aurora1: {
          '0%,100%': { transform: 'translate(0,0) scale(1)', opacity: '0.5' },
          '50%': { transform: 'translate(8%,6%) scale(1.25)', opacity: '0.8' },
        },
        aurora2: {
          '0%,100%': { transform: 'translate(0,0) scale(1.1)', opacity: '0.4' },
          '50%': { transform: 'translate(-10%,4%) scale(1.35)', opacity: '0.7' },
        },
        aurora3: {
          '0%,100%': { transform: 'translate(0,0) scale(1)', opacity: '0.35' },
          '50%': { transform: 'translate(6%,-8%) scale(1.2)', opacity: '0.6' },
        },
        floatSlow: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        floatMid: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        floatFast: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientX: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulseGlow: {
          '0%,100%': { opacity: '0.4', filter: 'blur(40px)' },
          '50%': { opacity: '0.8', filter: 'blur(60px)' },
        },
        scrollX: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollXRev: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        wave: {
          '0%,100%': { transform: 'translateX(0) scaleY(1)' },
          '50%': { transform: 'translateX(-25%) scaleY(0.85)' },
        },
        borderSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
