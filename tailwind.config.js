/** @type {import('tailwindcss').Config} */
export default {
  content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
       ],
  theme: {
    extend: {
      fontFamily:{
        custom:["founders"]      //with this we can use font-custom
      },
      colors: {
        'ochiwhite': '#F1F1F1',
        'ochiblack': '#212121',
        'ochigreen': '#004D43',
        'ochigreenl': '#CDEA68',

      },
    },
  },
  plugins: [],
}
