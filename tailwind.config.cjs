module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f9ff',
          100: '#e6f3ff',
          500: '#0f6ed4',
          700: '#0b4f9f'
        }
      },
      boxShadow: {
        soft: '0 6px 18px rgba(12,35,78,0.08)'
      },
      borderRadius: {
        xl: '14px'
      }
    }
  },
  plugins: []
}
