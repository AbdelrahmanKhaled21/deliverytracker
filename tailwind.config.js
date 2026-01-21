/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#0a0a0a', // or #0f1419
          secondary: '#1a1a1a',
        },
        border: {
          subtle: '#2a2a2a',
        },
        text: {
          primary: '#e5e5e5',
          secondary: '#a1a1a1',
        },
        accent: {
          blue: '#3b82f6',
        },
        status: {
          pending: '#f59e0b',
          picked_up: '#3b82f6',
          in_transit: '#8b5cf6',
          delivered: '#10b981',
          cancelled: '#ef4444',
        }
      },
    },
  },
  plugins: [],
}
