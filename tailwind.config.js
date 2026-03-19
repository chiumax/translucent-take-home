/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        data: ['JetBrains Mono', 'SF Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        cb: {
          blue: '#0052FF',
          'blue-hover': '#0040D6',
          dark: '#0A0B0D',
          gray: {
            50: '#F8F9FA',
            100: '#EFF2F5',
            200: '#D1D5DB',
            300: '#9CA3AF',
            400: '#6B7280',
            500: '#4B5563',
            600: '#374151',
            700: '#1F2937',
            800: '#141519',
          },
        },
      },
    },
  },
  plugins: [],
};
