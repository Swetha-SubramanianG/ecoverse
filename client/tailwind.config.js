export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#16A34A',
        secondary: '#0EA5E9',
        accent: '#FACC15',
        ink: '#0F172A',
        canvas: '#F8FAFC'
      },
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.10)',
        glow: '0 18px 60px rgba(22, 163, 74, 0.28)'
      },
      borderRadius: {
        xl2: '1.25rem'
      }
    }
  },
  plugins: []
};
