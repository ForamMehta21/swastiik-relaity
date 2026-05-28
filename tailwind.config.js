/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        ivory: '#F4EFE6',
        forest: {
          DEFAULT: '#0F4C3A',
          dark: '#0A3527',
          light: '#1B6A52'
        },
        gold: {
          DEFAULT: '#C9A961',
          dark: '#A8893F',
          light: '#E2C98A'
        },
        terracotta: '#B5562E',
        charcoal: '#1F2937'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 76, 58, 0.15)',
        card: '0 4px 24px -4px rgba(31, 41, 55, 0.08)'
      }
    }
  },
  plugins: []
}
