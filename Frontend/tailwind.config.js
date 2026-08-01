/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#f8f9fa',
          dim: '#d9dadb',
          bright: '#f8f9fa',
          container: '#edeeef',
          low: '#f3f4f5',
          high: '#e7e8e9',
          highest: '#e1e3e4',
          variant: '#e1e3e4',
        },
        on: {
          surface: '#191c1d',
          'surface-variant': '#3d4a3e',
          primary: '#ffffff',
          'primary-container': '#005027',
          secondary: '#ffffff',
          'secondary-container': '#6f5900',
          tertiary: '#ffffff',
          'tertiary-container': '#454545',
          error: '#ffffff',
          'error-container': '#93000a',
          background: '#191c1d',
        },
        primary: {
          DEFAULT: '#006d37',
          container: '#2ecc71',
          inverse: '#4ae183',
          fixed: '#6bfe9c',
          'fixed-dim': '#4ae183',
        },
        secondary: {
          DEFAULT: '#735c00',
          container: '#fed023',
          fixed: '#ffe084',
          'fixed-dim': '#eec209',
        },
        tertiary: {
          DEFAULT: '#5e5e5e',
          container: '#b3b3b3',
          fixed: '#e2e2e2',
          'fixed-dim': '#c6c6c6',
        },
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        background: '#f8f9fa',
        outline: {
          DEFAULT: '#6c7b6d',
          variant: '#bbcbbb',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        label: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        brutal: '4px 4px 0px 0px rgba(0,0,0,1)',
        'brutal-sm': '2px 2px 0px 0px rgba(0,0,0,1)',
        'brutal-lg': '8px 8px 0px 0px rgba(0,0,0,1)',
      },
      borderRadius: {
        sm: '0.5rem',
        DEFAULT: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '3rem',
        full: '9999px',
      },
      borderWidth: {
        '1.5': '1.5px',
        2: '2px',
        3: '3px',
      },
      spacing: {
        'stack-sm': '12px',
        'stack-md': '24px',
        'stack-lg': '40px',
        'container-padding': '24px',
        'gutter': '16px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
