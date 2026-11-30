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
        ember: token('ember'),
        'on-ember': token('on-ember'),
        signal: token('signal'),
        console: token('console'),
        'console-ink': token('console-text')
      },
      fontFamily: {
        display: ['var(--font-display)'],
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
      transitionTimingFunction: {
        out: 'var(--ease-out)'
      }
    }
  },
  plugins: []
}
