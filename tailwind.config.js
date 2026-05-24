/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans TC', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        graphite: '#17201b',
        mineral: '#385147',
        copper: '#b66a3c',
        mist: '#eef4f1',
        paper: '#fafaf7',
      },
      boxShadow: {
        panel: '0 18px 45px rgba(23, 32, 27, 0.10)',
      },
    },
  },
  plugins: [],
};
