/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "egg-shell": "#f9f8f6",
        "calendar-blue": "#2563eb",
      },
    },
  },
  plugins: [],
};
