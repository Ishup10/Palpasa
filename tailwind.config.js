/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
            primary: "#355E3B",
            darkbg: "#0A142F",
            lightbg: "#F9F9F9",
      },
      
      fontFamily: {
        primary: ["Poppins", "sans-serif"],  
        secondary: ["Yeseva One", "serif"],
        montserrat: ['Montserrat', 'sans-serif']
      },
    },
  },
  plugins: [],
};
