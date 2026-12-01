/** @type {import('tailwindcss').Config} */
const token = (name) => `oklch(var(--c-${name}) / <alpha-value>)`

export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        line: token('line'),
        ink: token('text'),
        muted: token('muted'),
        faint: token('faint'),
        brand: token('brand'),
        'brand-deep': token('brand-deep'),
        'brand-soft': token('brand-soft'),
        'on-brand': token('on-brand'),
        lemon: token('lemon'),
        'on-lemon': token('on-lemon'),
        ok: token('ok'),
        danger: token('danger'),
        night: token('night'),
        'night-ink': token('night-text')
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)']
      },
      fontSize: {
        'step--1': 'var(--step--1)',
        'step-0': 'var(--step-0)',
        'step-1': 'var(--step-1)',
        'step-2': 'var(--step-2)',
        'step-3': 'var(--step-3)',
        'step-4': 'var(--step-4)'
      },
      spacing: {
        section: 'var(--space-section)'
      },
      borderRadius: {
        xl2: 'var(--radius)'
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)'
      }
    }
  },
  plugins: []
}
