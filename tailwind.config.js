export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#0ef',
        dark: '#081b29',
      },
      keyframes: {
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideTop: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideBottom: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        slideRight: 'slideRight 0.9s ease-out both',
        slideLeft: 'slideLeft 0.9s ease-out both',
        slideTop: 'slideTop 0.9s ease-out both',
        slideBottom: 'slideBottom 0.9s ease-out both',
        fadeIn: 'fadeIn 0.9s ease-out both',
      },
      boxShadow: {
        glow: '0 0 50px rgba(14, 239, 255, 0.18)',
      },
    },
  },
  plugins: [],
};
