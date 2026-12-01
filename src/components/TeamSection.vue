<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useAppStore } from '../stores/appStore'
import { team } from '../data/team'

const store = useAppStore()
const t = computed(() => store.t.team)

const people = computed(() =>
  team.map((m) => ({
    id: m.id,
    photo: m.photo,
    name: store.lang === 'EN' ? m.name.en : m.name.local,
    role: m.role[store.lang],
    bio: m.bio?.[store.lang],
  })),
)

// ── Плавающая лента ─────────────────────────────────────────────
// Список выведен дважды, поэтому прокрутка зациклена без шва.
const SPEED = 36 // px в секунду
const track = ref<HTMLElement | null>(null)
let raf = 0
let last = 0
let pos = 0
let inView = false
let hovered = false
let focused = false
let resumeAt = 0
let observer: IntersectionObserver | undefined
const reduced =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Пауза после действий пользователя, чтобы лента не спорила с пальцем или кнопкой */
function hold(ms = 2500) {
  resumeAt = performance.now() + ms
}

function frame(now: number) {
  raf = requestAnimationFrame(frame)
  const el = track.value
  const dt = Math.min(now - last, 64)
  last = now
  if (!el) return
  if (hovered || focused || now < resumeAt) {
    pos = el.scrollLeft
    return
  }
  const half = el.scrollWidth / 2
  pos += (SPEED * dt) / 1000
  if (pos >= half) pos -= half
  el.scrollLeft = pos
}

function start() {
  if (raf || reduced || !inView) return
  last = performance.now()
  pos = track.value?.scrollLeft ?? 0
  raf = requestAnimationFrame(frame)
}
function stop() {
  cancelAnimationFrame(raf)
  raf = 0
}

function move(dir: 1 | -1) {
  const el = track.value
  if (!el) return
  hold()
  const half = el.scrollWidth / 2
  const step = (el.querySelector('li')?.offsetWidth ?? 236) * 2
  if (dir < 0 && el.scrollLeft < step) el.scrollLeft += half
  if (dir > 0 && el.scrollLeft >= half) el.scrollLeft -= half
  el.scrollBy({ left: dir * step, behavior: reduced ? 'auto' : 'smooth' })
}

function setHovered(v: boolean) {
  hovered = v
}
function setFocused(v: boolean) {
  focused = v
}
function onFocus(e: FocusEvent) {
  // Останавливаем только при фокусе с клавиатуры
  setFocused((e.currentTarget as HTMLElement).matches(':focus-visible'))
}
function onPointerEnter(e: PointerEvent) {
  // На тач-экранах наведения нет: там паузу даёт касание
  if (e.pointerType === 'mouse') setHovered(true)
}

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    if (inView) start()
    else stop()
  })
  if (track.value) observer.observe(track.value)
})
onUnmounted(() => {
  stop()
  observer?.disconnect()
})
</script>

<template>
  <section id="team" class="relative overflow-hidden bg-[#05070f] text-white scroll-mt-[70px]">
    <!-- Фоновое свечение -->
    <div aria-hidden="true" class="pointer-events-none absolute -right-40 -top-60 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(27,89,248,0.5),transparent_65%)]" />
    <div aria-hidden="true" class="pointer-events-none absolute -bottom-72 -left-52 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(27,89,248,0.3),transparent_65%)]" />

    <div class="relative z-10 pb-6 pt-14 md:pb-8 md:pt-16">
      <div v-reveal class="reveal mx-auto flex max-w-container items-end justify-between gap-6 px-5">
        <div>
          <h2 class="mb-3 text-3xl font-bold md:text-5xl">
            {{ t.title }}<span class="bg-gradient-to-r from-[#5c8bff] to-[#4fd1ff] bg-clip-text text-transparent">{{ t.titleSpan }}</span>{{ t.titleEnd }}
          </h2>
          <p class="max-w-2xl text-white/60">{{ t.subtitle }}</p>
        </div>
        <div class="hidden shrink-0 gap-3 sm:flex">
          <button
            v-for="dir in ([-1, 1] as const)"
            :key="dir"
            type="button"
            :aria-label="dir < 0 ? t.prev : t.next"
            class="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-primary hover:bg-primary hover:text-white"
            @click="move(dir)"
          >
            <svg class="h-5 w-5" :class="dir < 0 ? 'rotate-180' : ''" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </button>
        </div>
      </div>

      <!-- Лента -->
      <div
        ref="track"
        tabindex="0"
        role="region"
        :aria-label="t.crumb"
        class="team-track scrollbar-none mt-3 overflow-x-auto py-9 outline-none focus-visible:ring-2 focus-visible:ring-primary"
        @pointerenter="onPointerEnter"
        @pointerleave="setHovered(false)"
        @touchstart.passive="hold(4000)"
        @touchend.passive="hold()"
        @wheel.passive="hold()"
        @focus="onFocus"
        @blur="setFocused(false)"
      >
        <ul class="flex w-max">
          <template v-for="copy in [1, 2]" :key="copy">
            <li
              v-for="p in people"
              :key="`${copy}-${p.id}`"
              :aria-hidden="copy === 2"
              class="w-[196px] shrink-0 pr-4 md:w-[236px] md:pr-5"
            >
              <article class="group relative aspect-[4/5] overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.04] transition duration-500 ease-out hover:-translate-y-1.5 hover:border-primary/70 hover:shadow-[0_8px_26px_rgba(27,89,248,0.45)]">
                <img
                  :src="p.photo"
                  :alt="p.name"
                  width="480"
                  height="600"
                  loading="lazy"
                  draggable="false"
                  class="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#05070f] via-[#05070f]/45 via-40% to-transparent" />
                <div v-if="p.bio" class="absolute inset-0 bg-gradient-to-t from-[#05070f] via-[#05070f]/55 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <div class="absolute inset-x-4 bottom-4">
                  <h3 class="text-base font-bold leading-tight">{{ p.name }}</h3>
                  <p class="mt-1 text-[13px] font-semibold text-[#9dbaff]">{{ p.role }}</p>
                  <!-- Биография раскрывается при наведении -->
                  <div v-if="p.bio" class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                    <p class="overflow-hidden text-xs leading-relaxed text-white/80">
                      <span class="block pt-2">{{ p.bio }}</span>
                    </p>
                  </div>
                </div>
              </article>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.team-track {
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
}
</style>
