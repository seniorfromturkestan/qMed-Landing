/**
 * Появление при прокрутке: v-reveal на блоке, v-reveal.group на контейнере (дети по очереди).
 * Значение - задержка в мс: v-reveal="100".
 *
 * Скрытое начальное состояние ставится только из скрипта (атрибут data-reveal="" и класс
 * js-reveal на <html>), поэтому без JavaScript всё видно. При prefers-reduced-motion
 * директива ничего не делает. Срабатывает один раз, когда блок на 15% в окне.
 * Сама анимация - в style.css (анимируются только opacity, transform и filter).
 */
import type { Directive } from 'vue'

export const motionOff = () =>
  typeof window === 'undefined' ||
  typeof IntersectionObserver === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let io: IntersectionObserver | null = null

function observer() {
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        el.setAttribute(el.hasAttribute('data-reveal-group') ? 'data-reveal-group' : 'data-reveal', 'in')
        io?.unobserve(el)
      }
    },
    { threshold: 0.15 },
  )
  return io
}

export const reveal: Directive<HTMLElement, number | undefined> = {
  beforeMount(el, binding) {
    if (motionOff()) return
    el.setAttribute(binding.modifiers.group ? 'data-reveal-group' : 'data-reveal', '')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
  },
  mounted(el) {
    if (el.getAttribute('data-reveal') === '' || el.getAttribute('data-reveal-group') === '') observer().observe(el)
  },
  beforeUnmount(el) {
    io?.unobserve(el)
  },
}
