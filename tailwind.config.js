/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      'mukta': ['Mukta', 'sans-serif'],
    },
    extend: {
      colors: {
        "me-primary": "#2b60de",
        "me-secondary": "#292929",
        "me-bg-social": "#313131",
        "me-bg-folio": "#343434",
        "me-bg-menu": "#212121",
        "me-dil": "#fff40",
        "me-text": "#99999",
      },
    },
  },
  plugins: [],
}

