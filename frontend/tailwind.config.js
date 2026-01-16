/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sura: {
          blue: '#0033A0',
          dark: '#002677',
          light: '#004BCC',
          gray: '#666666',
        }
      }
    },
  },
  plugins: [],
}
