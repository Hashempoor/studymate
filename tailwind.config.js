/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        iran: ["IranYekan", "sans-serif"],
      },
      colors: {
        mint: "#9EE6CF",
        calmblue: "#C8E4F7",
      },
    },
  },
  plugins: [],
};
