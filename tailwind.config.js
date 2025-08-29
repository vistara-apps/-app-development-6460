/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 100% 50%)',
        accent: 'hsl(140 50% 50%)',
        bg: 'hsl(220 20% 15%)',
        surface: 'hsl(220 20% 20%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 60%)',
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
        'heading1': ['1.875rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading2': ['1.5rem', { lineHeight: '1.3', fontWeight: '700' }],
        'body': ['1rem', { lineHeight: '1.75', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 16px 48px hsla(0, 0%, 0%, 0.24)',
      },
      animation: {
        'fast': '100ms cubic-bezier(0.4, 0, 0.2, 1)',
        'base': '200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slow': '400ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      maxWidth: {
        'container': '80rem',
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
      gap: {
        'gutter': '24px',
      }
    },
  },
  plugins: [],
}