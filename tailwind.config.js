/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#080914',
        'bg-elevated': '#101326',
        surface: '#151A31',
        'surface-soft': '#1B2340',
        ink: '#F5F6FF',
        muted: '#A7ADC4',
        subtle: '#78819D',
        cyan: '#35D9FF',
        blue: '#456BFF',
        violet: '#8A4DFF',
        magenta: '#F04DCE',
        orange: '#FF8757',
        gold: '#FFD36E',
      },
    },
  },
  plugins: [],
}
