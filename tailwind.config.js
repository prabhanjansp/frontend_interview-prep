/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Section Colors
        'js-core': '#4472C4',
        'js-advanced': '#2E75B6',
        'react-basics': '#ED7D31',
        'react-advanced': '#E74C3C',
        'performance': '#70AD47',
        'state-mgmt': '#7030A0',
        'system-design': '#C55A11',
        'coding': '#C00000',
        'security': '#8B4513',
        'architecture': '#4B0082',
        'real-world': '#008080',
        
        // Level Colors
        'beginner': '#70AD47',
        'intermediate': '#FFC000',
        'advanced': '#FF0000',
        
        // Priority Colors
        'priority-high': '#FF0000',
        'priority-medium': '#FFC000',
        'priority-low': '#70AD47',
        
        // Status Colors
        'status-completed': '#70AD47',
        'status-in-progress': '#FFC000',
        'status-not-started': '#D0D0D0',
        
        // Dark Mode Colors
        'dark-bg': {
          100: '#1a1a2e',
          200: '#16213e',
          300: '#0f3460',
          400: '#533483',
          500: '#e94560',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 3s ease-in-out infinite',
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
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}