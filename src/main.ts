import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@unhead/vue/client'
import { router } from './router'
import './style.css'
import App from './App.vue'
import { motionOff, reveal } from './directives/reveal'

// Скрытое состояние для появлений включается только при работающем скрипте и без reduced motion
if (!motionOff()) document.documentElement.classList.add('js-reveal')

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(createHead())
app.directive('reveal', reveal)

app.mount('#app')
