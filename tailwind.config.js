/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0C10',        // near-black
        charcoal: '#171A1F',   // charcoal surface
        graphite: '#22272E',   // lighter charcoal
        blue: {
          DEFAULT: '#2E8DFF',  // electric blue (brand accents/text)
          600: '#1370DE',      // CTA button bg — passes WCAG AA on white text
          700: '#0F5AC0',      // CTA hover
        },
        navy: '#0C2A4D',       // deep navy accent
        mist: '#F4F7FB',       // soft blue-gray background
        line: '#E4E9F0',       // hairline borders
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(10,12,16,0.04), 0 8px 24px rgba(10,12,16,0.06)',
        cardhover: '0 2px 4px rgba(10,12,16,0.06), 0 18px 44px rgba(12,42,77,0.14)',
        nav: '0 1px 0 rgba(228,233,240,1), 0 6px 20px rgba(10,12,16,0.05)',
        blue: '0 8px 24px rgba(46,141,255,0.35)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
