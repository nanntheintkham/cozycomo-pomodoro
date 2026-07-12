import tailwindcssAnimate from 'tailwindcss-animate'
import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Baloo 2"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FFFDF9',
          100: '#FFF8F0',
          200: '#FFF1DF',
          300: '#F5E6D3',
        },
        blush: {
          100: '#FFEEF2',
          200: '#FFD6E0',
          300: '#FFB8CA',
          400: '#F997B3',
          500: '#F07A9E',
        },
        lavender: {
          100: '#F2EAFB',
          200: '#E5D4F0',
          300: '#D3B8E8',
          400: '#B98EDB',
          500: '#9C6BC9',
        },
        skyblue: {
          100: '#E8F3FF',
          200: '#CCE5FF',
          300: '#A8D0F5',
          400: '#7FB8EA',
          500: '#5A9FDE',
        },
        sage: {
          100: '#EFF5EC',
          200: '#D4E5D4',
          300: '#B3D2B3',
          400: '#8FBD8F',
          500: '#6DA36D',
        },
        latte: {
          100: '#F5EDE4',
          200: '#E8D5BE',
          300: '#D4B896',
          400: '#B8925F',
          500: '#8B6B43',
        },
        nightplum: {
          50: '#EDE9F7',
          100: '#C9BEE0',
          200: '#9C87BF',
          300: '#6E5A94',
          400: '#453868',
          500: '#2C2244',
          600: '#1E1733',
          700: '#141024',
        },
      },
      borderRadius: {
        xl2: '1.5rem',
        xl3: '2rem',
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(120, 90, 130, 0.18)',
        softer: '0 4px 16px -4px rgba(120, 90, 130, 0.12)',
        glow: '0 0 40px -8px rgba(249, 151, 179, 0.45)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.035)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        blink: {
          '0%, 96%, 100%': { transform: 'scaleY(1)' },
          '98%': { transform: 'scaleY(0.1)' },
        },
        tailwag: {
          '0%, 100%': { transform: 'rotate(-8deg)' },
          '50%': { transform: 'rotate(8deg)' },
        },
        jump: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '30%': { transform: 'translateY(-18px) scale(1.05)' },
          '60%': { transform: 'translateY(0) scale(0.98)' },
        },
        heartFloat: {
          '0%': { transform: 'translateY(0) scale(0.6)', opacity: '0' },
          '20%': { opacity: '1' },
          '100%': { transform: 'translateY(-40px) scale(1)', opacity: '0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        breathe: 'breathe 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        sparkle: 'sparkle 2.5s ease-in-out infinite',
        blink: 'blink 5s ease-in-out infinite',
        tailwag: 'tailwag 2s ease-in-out infinite',
        jump: 'jump 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
        heartFloat: 'heartFloat 1.6s ease-out forwards',
        gradientShift: 'gradientShift 15s ease infinite',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config
