/**
 * Появление при прокрутке на GSAP + ScrollTrigger: v-reveal на блоке, v-reveal.group на контейнере
 * (дети по очереди, шаг 80 мс, не больше 6 шагов). Значение - задержка в мс: v-reveal="100".
 *
 * Срабатывает один раз, когда 15% блока вошло в окно: прозрачность 0→1, сдвиг 24→0 px,
 * размытие 8→0 px (на телефоне до 768 px без размытия), 600 мс, замедление к концу.
 * Скрытое начальное состояние ставится только из скрипта (атрибут data-reveal="" и класс
 * js-reveal на <html>, правило в style.css), поэтому без JavaScript всё видно.
 * При prefers-reduced-motion директива ничего не делает.
 */
import type { Directive } from 'vue'
import { gsap, ScrollTrigger, motionOff } from '../motion/gsap'

export { motionOff }

const STEP = 0.08
const MAX_STEPS = 5
const made = new WeakMap<HTMLElement, { st: ScrollTrigger; tween?: gsap.core.Tween }>()

function play(el: HTMLElement, group: boolean, delay: number) {
  const rec = made.get(el)
  if (!rec || rec.tween) return
  const targets = group ? Array.from(el.children) : [el]
  const blur = window.innerWidth >= 768
  el.setAttribute(group ? 'data-reveal-group' : 'data-reveal', 'in')
  rec.tween = gsap.fromTo(
    targets,
    // Свой слой на время появления: размытие и сдвиг без перерисовки содержимого каждый кадр
    { opacity: 0, y: 24, filter: blur ? 'blur(8px)' : 'none', willChange: blur ? 'opacity, transform, filter' : 'opacity, transform' },
    {
      opacity: 1,
      y: 0,
      filter: blur ? 'blur(0px)' : 'none',
      duration: 0.6,
      ease: 'power4.out',
      delay,
      stagger: group ? (i: number) => Math.min(i, MAX_STEPS) * STEP : 0,
      // После появления стили снимаются: дальше работают обычные hover и переходы
      clearProps: 'opacity,transform,filter,willChange',
    },
  )
}

export const reveal: Directive<HTMLElement, number | undefined> = {
  beforeMount(el, binding) {
    if (motionOff()) return
    el.setAttribute(binding.modifiers.group ? 'data-reveal-group' : 'data-reveal', '')
  },
  mounted(el, binding) {
    if (motionOff()) return
    const group = !!binding.modifiers.group
    const delay = (binding.value ?? 0) / 1000
    const st = ScrollTrigger.create({
      trigger: el,
      start: '15% bottom',
      once: true,
      onEnter: () => play(el, group, delay),
    })
    made.set(el, { st })
    // Блок уже выше окна (страницу открыли посреди): показываем сразу
    if (st.scroll() >= st.start) play(el, group, delay)
  },
  beforeUnmount(el) {
    const rec = made.get(el)
    rec?.st.kill()
    rec?.tween?.kill()
    made.delete(el)
  },
}
