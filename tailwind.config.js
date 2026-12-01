/** Configuração do Tailwind usada para gerar css/style.css (veja o README). */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0284C7', ice: '#F0F9FF' },
        zap:   { DEFAULT: '#16A34A', dark: '#15803D', light: '#22C55E' },
        navy:  '#0F172A'
      },
      fontFamily: {
        display: ['Nunito', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(2,132,199,.25)',
        cta:  '0 12px 24px -8px rgba(22,163,74,.55)'
      }
    }
  }
}
