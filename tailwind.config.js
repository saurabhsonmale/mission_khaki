export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F172A',
        royal: '#1E3A8A',
        gold: '#D97706',
        amber: '#F59E0B',
        slatesoft: '#F8FAFC'
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'sans-serif']
      },
      boxShadow: {
        soft: '0 12px 40px rgba(15,23,42,.08)'
      }
    }
  },
  plugins: []
}
