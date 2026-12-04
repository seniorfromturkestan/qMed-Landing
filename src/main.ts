import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@unhead/vue/client'
import { router } from './router'
import './style.css'
import App from './App.vue'
import { motionOff, reveal } from './directives/reveal'

// Скрытое состояние для появлений включается только при работающем скрипте и без reduced motion
if (!motionOff()) document.documentElement.classList.add('js-reveal')

/*
 * Рамка фокуса - только при работе с клавиатуры. Браузер сам показывает :focus-visible и после
 * программного фокуса (закрыли форму - фокус вернулся на кнопку), даже если всё делали мышью.
 * Запоминаем последний способ ввода; при мыши и касании рамку у ссылок и кнопок скрываем.
 */
const root = document.documentElement
const NAV_KEYS = new Set(['Tab', 'Enter', ' ', 'Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'])
document.addEventListener('pointerdown', () => root.setAttribute('data-input', 'pointer'), true)
document.addEventListener('keydown', (e) => { if (NAV_KEYS.has(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) root.setAttribute('data-input', 'keyboard') }, true)

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(createHead())
app.directive('reveal', reveal)

app.mount('#app')
