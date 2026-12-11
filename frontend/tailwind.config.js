/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#17382D',
          dark: '#102820',
          light: '#235242',
        },
        cream: {
          DEFAULT: '#F8F4E9',
          dark: '#EFE8D6',
        },
        champagne: {
          DEFAULT: '#C9A96E',
          light: '#DFC695',
          dark: '#A8874A',
        },
        sage: {
          DEFAULT: '#DCE8DD',
          dark: '#B6CEB9',
        },
        charcoal: '#242424',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
