/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: {
        // Landscape phones / chhoti height wali screens ke liye
        short: { raw: '(max-height: 520px)' },
      },
      colors: {
        cream: '#fff7ee',
        ivory: '#fffaf3',
        peach: {
          light: '#ffeadb',
          DEFAULT: '#fcd5b4',
          deep: '#f4b086',
        },
        marigold: {
          light: '#fdd65b',
          DEFAULT: '#f7a21b',
          deep: '#e8730c',
        },
        sindoor: '#b0202f',
        maroon: {
          DEFAULT: '#7c1a2a',
          dark: '#5a0f1d',
        },
        gold: {
          light: '#f3dfa2',
          DEFAULT: '#c9a24a',
          deep: '#9c7a2b',
        },
        leaf: {
          light: '#7fb069',
          DEFAULT: '#3f7d3a',
          deep: '#24552a',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        display: ['Cinzel', '"Cormorant Garamond"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Poppins', 'sans-serif'],
        deva: ['"Tiro Devanagari Sanskrit"', '"Noto Serif Devanagari"', 'serif'],
      },
      keyframes: {
        fall: {
          '0%': { transform: 'translate3d(0,-10vh,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translate3d(60px,110vh,0) rotate(360deg)', opacity: '0.2' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        swing: {
          '0%,100%': { transform: 'rotate(3deg)' },
          '50%': { transform: 'rotate(-3deg)' },
        },
        sway: {
          '0%,100%': { transform: 'rotate(2deg)' },
          '50%': { transform: 'rotate(-2deg)' },
        },
        flicker: {
          '0%,100%': { transform: 'scaleY(1) scaleX(1)', opacity: '1' },
          '25%': { transform: 'scaleY(1.08) scaleX(.94)', opacity: '.92' },
          '50%': { transform: 'scaleY(.95) scaleX(1.04)', opacity: '1' },
          '75%': { transform: 'scaleY(1.05) scaleX(.97)', opacity: '.95' },
        },
        twinkle: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '.35' },
        },
        cardIn: {
          '0%': { opacity: '0', transform: 'translateY(40px) scale(.9)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        eq: {
          '0%,100%': { transform: 'scaleY(.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        glint: {
          '0%': { transform: 'translateX(0)' },
          '55%,100%': { transform: 'translateX(170px)' },
        },
        sparkle: {
          '0%,100%': { transform: 'scale(0) rotate(0deg)', opacity: '0' },
          '50%': { transform: 'scale(1) rotate(90deg)', opacity: '1' },
        },
        heartbeat: {
          '0%,100%': { transform: 'scale(1)' },
          '15%': { transform: 'scale(1.15)' },
          '30%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        fall: 'fall linear infinite',
        floaty: 'floaty 4s ease-in-out infinite',
        swing: 'swing 4s ease-in-out infinite',
        sway: 'sway 3.5s ease-in-out infinite',
        flicker: 'flicker 1.2s ease-in-out infinite',
        twinkle: 'twinkle 2s ease-in-out infinite',
        cardIn: 'cardIn .9s cubic-bezier(.2,.8,.2,1) both',
        eq: 'eq .9s ease-in-out infinite',
        glint: 'glint 3.5s ease-in-out infinite',
        sparkle: 'sparkle 2.2s ease-in-out infinite',
        heartbeat: 'heartbeat 1.6s ease-in-out infinite',
        shimmer: 'shimmer 5s linear infinite',
        fadeUp: 'fadeUp 1s ease-out both',
        spinSlow: 'spinSlow 40s linear infinite',
      },
    },
  },
  plugins: [],
}
