/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#79BE09',
        secondary: '#45464A',
        accent: '#FFFFD1',
      },
    },
  },
  plugins: [],
}