<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useAppStore } from '../stores/appStore'
import { team } from '../data/team'

const store = useAppStore()
const t = computed(() => store.t.team)

// Все 16 человек одной лентой, порядок как в данных
const people = computed(() =>
  team.map((m) => ({
    id: m.id,
    photo: m.photo,
    name: store.lang === 'EN' ? m.name.en : m.name.local,
    role: m.role[store.lang],
    bio: m.bio?.[store.lang],
  })),
)

/*
 * Бесконечная лента: список выведен трижды, видимая позиция держится в средней копии.
 * Крайние копии скрыты от чтения с экрана и фокуса. Прокрутка нативная, поэтому
 * свайп, стрелки клавиатуры и инерция работают сами; автопрокрутка двигает scrollLeft.
 */
const COPIES = [0, 1, 2]
const SPEED = 28 // px в секунду

const section = ref<HTMLElement | null>(null)
const anchor = ref<HTMLElement | null>(null)
const scroller = ref<HTMLElement | null>(null)

const pause = { hover: false, focus: false, touch: false, button: false, offscreen: true, reduced: false }
let pos = 0
let last = 0
let raf = 0
let touchTimer: number | undefined
let idleTimer: number | undefined
let io: IntersectionObserver | undefined
let motionQuery: MediaQueryList | undefined

const count = () => people.value.length
/** Ширина одной копии списка */
function setWidth() {
  const el = scroller.value
  if (!el || el.children.length < count() * 2) return 0
  return (el.children[count()] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft
}
/** Шаг кнопок: карточка плюс промежуток */
function step() {
  const el = scroller.value
  if (!el || el.children.length < 2) return 280
  return (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft
}
/** Держим позицию в средней копии: перенос на целую копию незаметен */
function normalize() {
  const el = scroller.value
  const w = setWidth()
  if (!el || !w) return
  let p = el.scrollLeft
  while (p >= 2 * w) p -= w
  while (p < w * 0.5) p += w
  if (Math.abs(p - el.scrollLeft) > 0.5) el.scrollLeft = p
  pos = el.scrollLeft
}
/** Первая карточка средней копии встаёт на левый край контейнера */
function placeStart() {
  const el = scroller.value
  if (!el || !anchor.value) return
  const offset = anchor.value.getBoundingClientRect().left - el.getBoundingClientRect().left
  el.scrollLeft = (el.children[count()] as HTMLElement).offsetLeft - offset
  pos = el.scrollLeft
}

const running = () =>
  !pause.hover && !pause.focus && !pause.touch && !pause.button && !pause.offscreen && !pause.reduced && !document.hidden

function tick(now: number) {
  raf = requestAnimationFrame(tick)
  const el = scroller.value
  if (!el || !running()) {
    last = 0
    return
  }
  if (last) {
    // Ленту сдвинули рукой - продолжаем с нового места
    if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft
    pos += (SPEED * Math.min(now - last, 64)) / 1000
    const w = setWidth()
    if (w && pos >= 2 * w) pos -= w
    el.scrollLeft = pos
  } else {
    pos = el.scrollLeft
  }
  last = now
}
function start() {
  if (!raf) raf = requestAnimationFrame(tick)
}
function stop() {
  cancelAnimationFrame(raf)
  raf = 0
  last = 0
}

/** После ручной прокрутки (свайп, кнопки, клавиши) возвращаемся в среднюю копию */
function onScroll() {
  if (raf && running()) return
  clearTimeout(idleTimer)
  idleTimer = window.setTimeout(() => {
    pause.button = false
    if (!pause.touch) normalize()
  }, 160)
}

function go(dir: 1 | -1) {
  const el = scroller.value
  if (!el) return
  pause.button = true
  normalize()
  el.scrollBy({ left: dir * step(), behavior: pause.reduced ? 'auto' : 'smooth' })
  onScroll()
}

// Мышь над лентой
function onPointerEnter(e: PointerEvent) {
  if (e.pointerType === 'mouse') pause.hover = true
}
function onPointerLeave(e: PointerEvent) {
  if (e.pointerType === 'mouse') pause.hover = false
}
// Касание: стоп, после отпускания продолжаем через 3 секунды
function onTouchStart() {
  clearTimeout(touchTimer)
  pause.touch = true
}
function onTouchEnd() {
  clearTimeout(touchTimer)
  touchTimer = window.setTimeout(() => {
    pause.touch = false
    normalize()
  }, 3000)
}
// Фокус с клавиатуры внутри блока (кнопки или сама лента)
function onFocusIn(e: FocusEvent) {
  const target = e.target as HTMLElement
  if (target.matches(':focus-visible')) pause.focus = true
}
function onFocusOut(e: FocusEvent) {
  if (!section.value?.contains(e.relatedTarget as Node | null)) pause.focus = false
}

function onMotionChange() {
  pause.reduced = !!motionQuery?.matches
}
function onResize() {
  normalize()
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  onMotionChange()
  motionQuery.addEventListener('change', onMotionChange)
  placeStart()
  // Вне экрана лента стоит и не тратит кадры
  io = new IntersectionObserver(([entry]) => {
    pause.offscreen = !entry.isIntersecting
    if (entry.isIntersecting) start()
    else stop()
  })
  if (scroller.value) io.observe(scroller.value)
  window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
  stop()
  io?.disconnect()
  motionQuery?.removeEventListener('change', onMotionChange)
  window.removeEventListener('resize', onResize)
  clearTimeout(touchTimer)
  clearTimeout(idleTimer)
})
// Смена языка меняет высоту и ширину карточек: возвращаемся к началу
watch(() => store.lang, () => nextTick(placeStart))
</script>

<template>
  <section id="team" ref="section" class="section overflow-x-clip" @focusin="onFocusIn" @focusout="onFocusOut">
    <div class="wrap">
      <div v-reveal class="flex flex-wrap items-end justify-between gap-x-6 gap-y-6">
        <div ref="anchor" class="max-w-[720px]">
          <h2 class="t-h2">{{ t.title }}{{ t.titleSpan }}{{ t.titleEnd }}</h2>
          <p class="t-lead t-muted mt-3">{{ t.subtitle }}</p>
        </div>
        <div class="flex gap-2">
          <button type="button" class="nav-btn" :aria-label="t.prev" @click="go(-1)">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
          <button type="button" class="nav-btn" :aria-label="t.next" @click="go(1)">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Лента на всю ширину окна -->
    <ul
      ref="scroller"
      v-reveal.group
      class="ribbon scrollbar-none mt-10 lg:mt-14"
      tabindex="0"
      :aria-label="t.title + t.titleSpan + t.titleEnd"
      @scroll.passive="onScroll"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
      @touchcancel.passive="onTouchEnd"
    >
      <template v-for="copy in COPIES" :key="copy">
        <li
          v-for="p in people"
          :key="`${copy}-${p.id}`"
          class="person"
          :aria-hidden="copy !== 1 ? 'true' : undefined"
          :inert="copy !== 1"
        >
          <div class="aspect-[4/5] overflow-hidden rounded-[14px] bg-white">
            <img :src="p.photo" :alt="copy === 1 ? p.name : ''" width="480" height="600" loading="lazy" draggable="false" class="h-full w-full object-cover" />
          </div>
          <div class="px-2 pb-2 pt-4">
            <h3 class="person-name">{{ p.name }}</h3>
            <p class="t-small mt-1 font-semibold text-ink/70">{{ p.role }}</p>
            <p v-if="p.bio" class="t-small mt-2 text-ink/70">{{ p.bio }}</p>
          </div>
        </li>
      </template>
    </ul>
  </section>
</template>

<style scoped>
.ribbon {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  border-radius: 4px;
}
.ribbon:focus-visible {
  outline-offset: -2px;
}
/* Карточка: портрет на бледно-голубой подложке */
.person {
  flex: 0 0 min(72vw, 260px);
  padding: 8px;
  border-radius: 20px;
  background: #eef3ff;
  user-select: none;
}
@media (min-width: 1024px) {
  .ribbon {
    gap: 24px;
  }
  .person {
    flex-basis: 264px;
  }
}
.person-name {
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.25;
}

/* Кнопки «назад» и «вперёд»: зона 44 px и больше */
.nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  border: 1px solid rgba(5, 7, 15, 0.2);
  background: #fff;
  color: #05070f;
  transition: border-color 160ms ease, color 160ms ease, background-color 160ms ease, transform 160ms ease;
}
.nav-btn:hover {
  border-color: #1b59f8;
  color: #1b59f8;
}
.nav-btn:active {
  background: #f4f7ff;
  border-color: #0b2d8a;
  color: #0b2d8a;
  transform: scale(0.96);
}
</style>
