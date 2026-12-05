/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172720",
        moss: "#315b49",
        sage: "#e7eee8",
        cream: "#f8f7f2",
        orange: "#e87d4c",
      },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
      boxShadow: { soft: "0 18px 60px rgba(28, 48, 37, .09)" },
    },
  },
  plugins: [],
};
