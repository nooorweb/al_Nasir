/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        'primary-light': 'rgb(var(--color-primary-light) / <alpha-value>)',
        navy: 'rgb(var(--color-navy) / <alpha-value>)',
        'navy-deep': 'rgb(var(--color-navy-deep) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-deep': 'rgb(var(--color-accent-deep) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        linen: 'rgb(var(--color-linen) / <alpha-value>)',
        body: 'rgb(var(--color-body) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        'card-border': 'rgb(var(--color-card-border) / <alpha-value>)',
        surfaceTotal: 'rgb(var(--color-surface-total) / <alpha-value>)',
        totalBorder: 'rgb(var(--color-total-border) / <alpha-value>)',
        mutedText: 'rgb(var(--color-muted-text) / <alpha-value>)',
        'success-green': 'rgb(var(--color-success) / <alpha-value>)',
        'success-surface': 'rgb(var(--color-success-surface) / <alpha-value>)',
        'success-text': 'rgb(var(--color-success-text) / <alpha-value>)',
        'error-red': 'rgb(var(--color-error) / <alpha-value>)',
        'error-strong': 'rgb(var(--color-error-strong) / <alpha-value>)',
        'error-surface': 'rgb(var(--color-error-surface) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-lexend)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['ui-serif', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
        heading: ['var(--font-bricolage)', 'var(--font-lexend)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      spacing: {
        section: 'var(--section-spacing)',
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        card: 'var(--card-radius)',
      },
      boxShadow: {
        card: 'var(--card-shadow)',
        floating: 'var(--floating-shadow)',
        editorial: 'var(--editorial-shadow)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'spin-slow': 'spin 28s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
