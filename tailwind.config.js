/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './index.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A1A',
        surface: '#12122A',
        elevated: '#1A1A35',
        card: '#1E1E3C',
        accent: '#00B4D8',
        'accent-dark': '#0077B6',
        'accent-subtle': 'rgba(0,180,216,0.15)',
        hotstar: '#1565C0',
        border: '#2A2A4A',
        divider: 'rgba(255,255,255,0.08)',
        overlay: 'rgba(0,0,0,0.6)',
        rating: '#FFD700',
        muted: '#6B6B8A',
        secondary: '#B0B0CC',
      },
      fontFamily: {
        sans: ['System'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
    },
  },
  plugins: [],
};
