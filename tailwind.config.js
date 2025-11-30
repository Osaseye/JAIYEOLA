/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blush-pink': '#F8BBD0',
        'accent-rose': '#F06292',
        'neutral-light': '#FFF5F7',
        'warm-dark': '#3A2E3F',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'], // You might want to add a custom font later
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

