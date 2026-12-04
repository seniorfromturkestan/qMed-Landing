import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@unhead/vue/client'
import { router } from './router'
import './style.css'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(createHead())

// v-reveal больше ничего не делает: блоки не появляются сами. Атрибут уходит из шаблонов по мере редизайна
app.directive('reveal', {})

app.mount('#app')
