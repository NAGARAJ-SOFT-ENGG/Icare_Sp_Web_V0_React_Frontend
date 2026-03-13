/** @type {import('tailwindcss').Config} */
export default {
  content: [
     "./index.html",
    './src/**/*.{html,js,jsx,ts,tsx,cjs}',
  ],
 theme: {
    extend: {
      colors: {
        primary: "#4C62B8",          // For buttons and dark backgrounds
        primaryLight: "#F2F8FD",     // For light backgrounds
        secondaryLight: "#DDE8FC",     // For lighter-dark backgrounds
        textPrimary: "#1F2937",      // Main text
        textSecondary: "#6B7280",    // Secondary/subtext
        outline: "#D1D5DB",          // Dividers, table outlines
        heading: "#357EC9",          // Headings
        buttonBlue: "#3E58BC",      // button hover
        inputBoxBg:"#FAFAFA"
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
         condensed: ['Roboto Condensed', 'sans-serif'],
        slab: ['Roboto Slab', 'serif'],
      },
    },
  },
//   plugins: [
//   require('tailwind-scrollbar'),
// ],
}

