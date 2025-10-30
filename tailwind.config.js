/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     "./src/**/*.{html,ts, css, scss}",
  ],
  theme: {
    extend: {
      fontFamily: {
        primary: ["Cabin", "sans-serif"],
        ubuntu: ["Ubuntu", "sans-serif"],
        roboto: ["Roboto", "serif"],
      },
      colors: {
        default: "var(--default)",
        white: "#ffffff",
        black: "#1A202C",
        green: "var(--green)",
        gradient: "#FF2520",
        primary: "var(--primary)",
        accent: "var(--accent)",
        secondary: "var(--secondary)",
        "primary-shade": "var(--primary-shade)",
        dark: "var(--dark)",
        grey: "var(--grey)",
        warn: "var(--warn)",
        danger: "var(--danger)",
        success: "var(--success)",
        tertiary: "var(--tertiary)",
      },
    },
    screens: {
      xs: "320px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1920px",
      "4xl": "2560px",
    },
  },
  safelist: [
    {
      pattern: /grid-cols-(1|2|3|4|5|6|7|8|9|10|11|12)/,
    },
  ],
  plugins: [],
};
