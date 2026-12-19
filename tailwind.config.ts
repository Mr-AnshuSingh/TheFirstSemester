import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper-rgb) / <alpha-value>)',
        paper2: 'rgb(var(--paper2-rgb) / <alpha-value>)',
        paper3: 'rgb(var(--paper3-rgb) / <alpha-value>)',
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        dim: 'rgb(var(--tw-dim-rgb) / <alpha-value>)',
        hair: 'rgb(var(--ink-rgb) / var(--hair-alpha))',
        accentRed: 'rgb(var(--red-rgb) / <alpha-value>)',
        accentTeal: 'rgb(var(--teal-rgb) / <alpha-value>)',
        accentGold: 'rgb(var(--gold-rgb) / <alpha-value>)',
        accentBlue: 'rgb(var(--blue-rgb) / <alpha-value>)',
        accentGreen: 'rgb(var(--green-rgb) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        hand: ['var(--font-caveat)', 'Caveat', '"Segoe Print"', '"Bradley Hand"', 'cursive'],
      },
      fontSize: {
        badge: ['12px', { lineHeight: '16px' }],
        meta: ['14px', { lineHeight: '20px' }],
        body: ['16px', { lineHeight: '1.6' }],
        subhead: ['18px', { lineHeight: '24px' }],
        title: ['22px', { lineHeight: '28px' }],
        'hand-sm': ['24px', { lineHeight: '1.1' }],
        'hand-md': ['30px', { lineHeight: '1.05' }],
        'hand-lg': ['38px', { lineHeight: '1.0' }],
        'hand-xl': ['48px', { lineHeight: '0.95' }],
      },
      boxShadow: {
        sketch: '3px 3px 0 rgb(var(--ink-rgb))',
        sketchy: '2px 2px 0 rgb(var(--ink-rgb) / 0.9)',
        sketchLg: '4px 4px 0 rgb(var(--ink-rgb))',
      },
    },
  },
  plugins: [],
};

export default config;
