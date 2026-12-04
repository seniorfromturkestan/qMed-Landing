import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '../views/LandingView.vue'
import ImageView from '../views/ImageView.vue'
import CertificatesView from '../views/CertificatesView.vue'
import NewsListView from '../views/NewsListView.vue'
import NewsArticleView from '../views/NewsArticleView.vue'
import { certificates } from '../data/certificates'

const certificateRoutes = certificates.map((c) => ({
  path: `/${c.id}`,
  name: `image-${c.id}`,
  component: ImageView,
  meta: { hideLayout: true },
  props: {
    imageSrc: c.src,
    imageAlt: `qMed AI — ${c.id}`,
    pageTitle: `${c.id} — qMed AI`,
  },
}))

const routes = [
  {
    path: '/',
    name: 'home',
    component: LandingView,
  },
  {
    path: '/news',
    name: 'news',
    component: NewsListView,
  },
  {
    path: '/news/:slug',
    name: 'news-article',
    component: NewsArticleView,
  },
  {
    path: '/certificates',
    name: 'certificates',
    component: CertificatesView,
    meta: { hideLayout: true },
  },
  ...certificateRoutes,
  // Временная страница образца стиля (удаляется на этапе 8)
  // Неизвестный адрес
  // ВРЕМЕННО: образец цвета, удалить после выбора варианта
  { path: '/color-sample', name: 'color-sample', component: () => import('../views/ColorSampleView.vue'), meta: { hideLayout: true } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
]

// Скролл наверх при смене маршрута, сохраняя позицию при «назад».
export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    // Якоря вида /#platform работают и при переходе с других страниц (например, из /news)
    if (to.hash) {
      // Даём странице отрисоваться, затем прыгаем к якорю с учётом фиксированной шапки
      return new Promise((resolve) => setTimeout(() => resolve({ el: to.hash, top: 70 }), 50))
    }
    return { top: 0 }
  },
})

