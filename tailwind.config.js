/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2056A6',
          dark: '#163D7A',
          light: '#3A7BD5',
        },
        secondary: '#F7A800',
        background: '#F5F7FA',
        surface: '#FFFFFF',
        'text-primary': '#0D1B2A',
        'text-secondary': '#6B7280',
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
        service: {
          seguros: '#2056A6',
          envios: '#E67E22',
          tienda: '#27AE60',
          repuestos: '#8E44AD',
          taxes: '#2C3E50',
          azutech: '#0EA5E9',
        },
      },
    },
  },
  plugins: [],
};
