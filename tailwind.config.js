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
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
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
        heading: ['var(--font-lexend)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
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
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'admission-ping': 'admissionPing 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'admission-badge-pulse': 'admissionBadgePulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        admissionPing: {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '70%, 100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        admissionBadgePulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.75', transform: 'scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
}
