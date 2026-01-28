/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        zen: {
          bg: 'var(--zen-bg)',
          surface: 'var(--zen-surface)',
          border: 'var(--zen-border)',
          muted: 'var(--zen-muted)',
          text: 'var(--zen-text)',
          accent: 'var(--zen-accent)',
        },
      },
      fontFamily: {
        sans: ['Rubik', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'zen': '0.75rem',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
