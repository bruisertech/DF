module.exports = {
  content: ["./*.html"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#060606',
        charcoal: '#0C0C0C',
        surface: '#111111',
        surfaceLight: '#171717',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E6C875',
          pale: '#F3E5AB',
          dark: '#9A7B2C',
          muted: '#7A6329'
        }
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  }
};