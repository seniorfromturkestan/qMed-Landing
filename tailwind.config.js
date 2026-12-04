/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Пять цветов с ролями. Прозрачности чернил: /64 вторичный текст, /10 линии
      colors: {
        primary: '#1b59f8', // действие: кнопки, ссылки, фокус, единственный синий блок
        deep: '#0b2d8a',    // наведение и нажатие
        ink: '#05070f',     // текст и футер
        tint: '#f4f7ff',    // светлая плоскость
      },
      opacity: {
        64: '0.64',
      },
      borderRadius: {
        sm: '5px',
        md: '7px',
        field: '10px', // поля
        card: '16px',  // карточки
        plane: '28px', // светлые плоскости под экранами и фото
        btn: '30px',
        xl: '50px',
      },
      maxWidth: {
        container: '1200px',
        read: '720px',
      },
      spacing: {
        gutter: 'clamp(20px, 5vw, 48px)',
        section: 'clamp(56px, 8vw, 96px)',
      },
      boxShadow: {
        // Единственная тень: всплывающие слои
        layer: '0 12px 32px rgba(5, 7, 15, 0.12)',
      },
      fontFamily: {
        sans: [
          'Montserrat', 'system-ui', '-apple-system', 'BlinkMacSystemFont',
          '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
