/**
 * GSAP и ScrollTrigger: одна регистрация на всё приложение.
 * Используются для появления блоков (directives/reveal.ts) и счёта чисел (CountUp.vue).
 * Фон первого экрана (HeroFlow.vue) работает отдельно, на своём WebGL.
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Анимация выключена: reduced motion, нет окна (сборка) или нет IntersectionObserver */
export const motionOff = () =>
  typeof window === 'undefined' ||
  typeof IntersectionObserver === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
 * Высота страницы меняется без изменения окна (новости пришли с сервера, картинки загрузились):
 * пересчитываем точки срабатывания, иначе блоки появятся не там.
 */
if (typeof window !== 'undefined' && typeof ResizeObserver !== 'undefined') {
  let timer: number | undefined
  let last = 0
  new ResizeObserver(() => {
    const h = document.documentElement.scrollHeight
    if (h === last) return
    last = h
    clearTimeout(timer)
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 150)
  }).observe(document.body)
}

export { gsap, ScrollTrigger }
