import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        warmth: {
          50: '#fef7f0',
          100: '#fdecd9',
          200: '#fad5b1',
          300: '#f6b87f',
          400: '#f1924b',
          500: '#ed7526',
          600: '#de5b1c',
          700: '#b84419',
          800: '#93371c',
          900: '#77301a',
        },
        sage: {
          50: '#f6f7f4',
          100: '#e9ece3',
          200: '#d3d9c8',
          300: '#b5c0a4',
          400: '#96a47e',
          500: '#7a8a61',
          600: '#5f6d4b',
          700: '#4b563d',
          800: '#3e4633',
          900: '#353c2d',
        },
      },
    },
  },
  plugins: [],
}
export default config
