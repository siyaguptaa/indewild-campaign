/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F8F3EE',
          deep: '#EFE6D9',
          stone: '#E4D8C6',
        },
        berry: {
          DEFAULT: '#7A1F2B',
          deep: '#591620',
          light: '#9C3040',
        },
        forest: {
          DEFAULT: '#2F4635',
          deep: '#20302A',
          light: '#456151',
        },
        gold: {
          DEFAULT: '#C9A24B',
          light: '#E0C482',
          deep: '#A9843A',
        },
        ink: '#2B2622',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      backgroundImage: {
        travertine:
          'radial-gradient(circle at 20% 20%, rgba(201,162,75,0.07), transparent 40%), radial-gradient(circle at 80% 60%, rgba(122,31,43,0.05), transparent 45%), linear-gradient(180deg, #F8F3EE 0%, #F3ECE2 100%)',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(43,38,34,0.25)',
        glow: '0 0 60px rgba(201,162,75,0.35)',
      },
      borderRadius: {
        organic: '48% 52% 60% 40% / 45% 40% 60% 55%',
      },
    },
  },
  plugins: [],
}
