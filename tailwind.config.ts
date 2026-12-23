import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-elevated': 'var(--bg-surface-elevated)',
        overlay: 'var(--bg-overlay)',
        'accent-primary': 'var(--accent-primary)',
        'accent-secondary': 'var(--accent-secondary)',
        'accent-primary-muted': 'var(--accent-primary-muted)',
        'signal-positive': 'var(--signal-positive)',
        'signal-caution': 'var(--signal-caution)',
        'signal-critical': 'var(--signal-critical)',
        'signal-info': 'var(--signal-info)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        'text-inverse': 'var(--text-inverse)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'kpi': ['1.75rem', { lineHeight: '1.15', letterSpacing: '-0.03em', fontWeight: '600' }],
        'h1': ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.02em', fontWeight: '600' }],
        'h2': ['0.9375rem', { lineHeight: '1.35', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h3': ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '600' }],
        'body': ['0.8125rem', { lineHeight: '1.45', letterSpacing: '0em', fontWeight: '400' }],
        'meta': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '500' }],
        'micro': ['0.6875rem', { lineHeight: '1.3', letterSpacing: '0.06em', fontWeight: '500' }],
      },
      borderRadius: {
        none: '0px',
        chip: '2px',
        control: '4px',
        card: '4px',
        DEFAULT: '4px',
      },
      borderColor: {
        hairline: 'var(--border-default)',
        'hairline-hover': 'var(--border-hover)',
        'hairline-active': 'var(--accent-primary)',
      },
      boxShadow: {
        none: 'none',
        drawer: '0 16px 32px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};

export default config;

