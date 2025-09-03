/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', 
  theme: {
    extend: {
      colors: { 
        "bg-color": "#228720", 
        "bg-color1": "#F5F5F6", 
      },
    },
  },
  plugins: [],
};
