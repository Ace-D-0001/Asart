/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        condensed: ['"Roboto Condensed"', 'system-ui', 'sans-serif'],
        display: ['"Roboto Condensed"', '"Outfit"', '"Inter"', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        bg: '#FFFFFF',
        'bg-alt': '#F8F7F4',      // warm architectural off-white / lime stone
        'bg-card': '#FAFAF9',
        fg: '#111111',           // deep architectural near-black
        'fg-muted': '#555555',   // secondary text
        'fg-subtle': '#888888',  // captions & meta tags
        border: '#E8E6E1',       // delicate subtle border
        'border-dark': '#CCCCCC',
        accent: '#18181B',       // black accent
        gold: '#BFA15F',         // subtle architectural brass tone
      },
      letterSpacing: {
        'tightest': '-0.035em',
        'widest-nav': '0.18em',
        'super-wide': '0.25em',
      },
      lineHeight: {
        'editorial': '1.75',
      },
      transitionTimingFunction: {
        'architectural': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
