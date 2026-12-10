/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        shukery: {
          yellow: '#FFD83D',
          'yellow-deep': '#F5C400',
          cream: '#F7F4EC',
          'cream-dark': '#EDE7D8',
          espresso: '#22201C',
          caramel: '#C68A35',
          matcha: '#4F7745',
          'matcha-soft': '#E5EFE0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        brand: ['"Archivo Black"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
