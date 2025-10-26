/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 3.9%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 72%, 51%)',
        accent: 'hsl(24, 95%, 53%)',
        border: 'hsl(240, 3.7%, 15.9%)',
        chart1: 'hsl(142, 76%, 36%)',
        chart2: 'hsl(24, 95%, 53%)',
        chart3: 'hsl(197, 71%, 52%)',
        chart4: 'hsl(271, 81%, 56%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 5%, 12%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(240, 5%, 64.9%)',
        primaryHover: 'hsl(142, 76%, 30%)',
        surfaceHover: 'hsl(240, 5%, 16%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 32px hsla(142, 76%, 36%, 0.08)',
        'glow': '0 0 32px hsla(142, 76%, 36%, 0.3)',
        'button': '0 4px 16px hsla(142, 76%, 36%, 0.2)',
        'cardHover': '0 12px 48px hsla(142, 76%, 36%, 0.12)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      transitionDuration: {
        'base': '250ms',
        'fast': '150ms',
        'slow': '400ms',
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}