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
        background: '#0D1117',
        surface: '#12161C',
        border: '#1F1F1F',
        accent: {
          DEFAULT: '#84CC16', // lime — swap here if you change accent color site-wide
          hover: '#65A30D',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#E5E5E5',
          muted: '#8B8F98',
        },
        danger: '#EF4444',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'], // Space Grotesk
        body: ['var(--font-body)', 'sans-serif'],        // Inter
        mono: ['var(--font-mono)', 'monospace'],          // JetBrains Mono
      },
      borderRadius: {
        card: '12px',
        pill: '999px',
      },
    },
  },
  plugins: [],
}
