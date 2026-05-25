/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        acid: '#39ff14',
        'acid-dim': '#2bc40e',
        hotpink: '#ff1493',
        'hotpink-dim': '#cc1075',
        mold: '#4a7c3f',
        'mold-light': '#6b9e5a',
        cyber: '#00ffff',
        'cyber-dim': '#00cccc',
        void: '#0a0a0f',
        'void-light': '#1a1a2e',
        'void-card': '#12121f',
        rust: '#b7410e',
        'rust-light': '#d4642a',
        bile: '#8b9a1a',
      },
      fontFamily: {
        display: ['"Noto Sans SC"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      animation: {
        shake: 'shake 0.5s ease-in-out',
        glitch: 'glitch 0.3s ease-in-out infinite',
        'glitch-text': 'glitchText 0.2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        'scan-line': 'scanLine 8s linear infinite',
        flicker: 'flicker 0.15s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.5s ease-out',
        wiggle: 'wiggle 0.3s ease-in-out',
        marquee: 'marquee 20s linear infinite',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px) rotate(-1deg)' },
          '75%': { transform: 'translateX(5px) rotate(1deg)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        glitchText: {
          '0%, 100%': { textShadow: '2px 0 #ff1493, -2px 0 #00ffff' },
          '50%': { textShadow: '-2px 0 #ff1493, 2px 0 #00ffff' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px #39ff14, 0 0 20px #39ff1440' },
          '50%': { boxShadow: '0 0 15px #39ff14, 0 0 40px #39ff1460, 0 0 60px #39ff1420' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-3deg)' },
          '75%': { transform: 'rotate(3deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backgroundImage: {
        noise: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
        grid: 'linear-gradient(rgba(57,255,20,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '30px 30px',
      },
    },
  },
  plugins: [],
}
