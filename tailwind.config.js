/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        ivory: 'rgb(var(--c-ivory) / <alpha-value>)',
        parchment: 'rgb(var(--c-parchment) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        forest: 'rgb(var(--c-forest) / <alpha-value>)',
        sage: 'rgb(var(--c-sage) / <alpha-value>)',
        olive: 'rgb(var(--c-olive) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        'gold-soft': 'rgb(var(--c-gold-soft) / <alpha-value>)',
        danger: 'rgb(var(--c-danger) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Fraunces Variable', 'Amiri', 'Georgia', 'serif'],
        sans: ['Inter Variable', 'Noto Sans Arabic', 'system-ui', 'sans-serif'],
        arabic: ['Noto Sans Arabic', 'Inter Variable', 'sans-serif'],
        quran: ['Amiri', 'Fraunces Variable', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(23 38 30 / 0.04), 0 8px 28px -18px rgb(23 38 30 / 0.22)',
        lift: '0 2px 4px rgb(23 38 30 / 0.05), 0 18px 48px -24px rgb(23 38 30 / 0.30)',
      },
      borderRadius: { xl2: '1.25rem' },
      maxWidth: { shell: '90rem', prose2: '44rem' },
      transitionTimingFunction: { gentle: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        sway: { '0%,100%': { transform: 'rotate(-1.5deg)' }, '50%': { transform: 'rotate(1.5deg)' } },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fadeIn 0.35s ease both',
        sway: 'sway 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
