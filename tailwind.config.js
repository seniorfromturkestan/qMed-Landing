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
        primary: '#1b59f8', // действие на белом: кнопки, ссылки, фокус
        deep: '#0b2d8a',    // наведение и нажатие
        ink: '#05070f',     // текст и футер
        tint: '#f4f7ff',    // светлая секция (новости, продукт)
        // Цвета логотипа (сняты с logo-qMed.png): синий #1472FF, циан #06DFF2.
        // Сплошные синие плоскости - #1466F5: тот же синий, чуть глубже, чтобы белый текст проходил AA (4,9 : 1)
        brand: '#1466f5',
        cyan: '#06dff2',
        pale: '#eef3ff',    // бледно-голубая подложка плашек и карточек на белом
        line: '#c9d9ff',    // линия между шагами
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
