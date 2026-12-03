<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useAppStore } from '../stores/appStore'
import { getRecommendations } from '../data/recommendations'

const store = useAppStore()
const t = computed(() => store.t.recommendations)
const letters = computed(() => getRecommendations(store.lang))

// ── Лента ───────────────────────────────────────────────────────
const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function updateEdges() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
}

function slide(dir: 1 | -1) {
  const el = track.value
  const card = el?.querySelector<HTMLElement>(':scope > div')
  if (!el || !card) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' })
}

onMounted(() => {
  updateEdges()
  window.addEventListener('resize', updateEdges)
})

// ── Просмотр письма ─────────────────────────────────────────────
const index = ref<number | null>(null)
const zoomed = ref(false)
const current = computed(() => (index.value === null ? null : letters.value[index.value]))
// Выбранная языковая версия письма в просмотре
const ver = ref(0)
const version = computed(() => current.value?.versions[ver.value] ?? current.value?.versions[0])
const langName = { RU: 'Русский', KZ: 'Қазақша' } as const
function pickVersion(v: number) {
  ver.value = v
  zoomed.value = false
}
const closeBtn = ref<HTMLButtonElement | null>(null)
const dialog = ref<HTMLElement | null>(null)
let opener: HTMLElement | null = null

function open(i: number, e: Event) {
  opener = e.currentTarget as HTMLElement
  index.value = i
}
function close() {
  index.value = null
}
function step(dir: 1 | -1) {
  if (index.value === null) return
  const n = letters.value.length
  index.value = (index.value + dir + n) % n
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
  else if (e.key === 'Tab' && dialog.value) {
    // Фокус остаётся внутри окна
    const items = [...dialog.value.querySelectorAll<HTMLElement>('button')]
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (e.shiftKey ? active === first : active === last) {
      e.preventDefault()
      ;(e.shiftKey ? last : first).focus()
    }
  }
}

function unlock() {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
}

watch(index, async (now, before) => {
  zoomed.value = false
  ver.value = 0
  if (now !== null && before === null) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    await nextTick()
    closeBtn.value?.focus()
  } else if (now === null) {
    unlock()
    opener?.focus({ preventScroll: true })
  }
})
onUnmounted(() => {
  unlock()
  window.removeEventListener('resize', updateEdges)
})
</script>

<template>
  <section id="recommendations" class="relative overflow-hidden bg-[#f4f7ff] scroll-mt-[70px]">
    <div class="relative z-10 mx-auto max-w-container px-5 py-20">
      <div v-reveal class="reveal flex items-end justify-between gap-6">
        <div>
          <h2 class="mb-3 text-3xl font-bold md:text-5xl">
            {{ t.title }}<span class="text-primary">{{ t.titleSpan }}</span>
          </h2>
          <p class="max-w-2xl text-black/50">{{ t.subtitle }}</p>
        </div>
        <div class="hidden shrink-0 gap-3 sm:flex">
          <button
            v-for="dir in ([-1, 1] as const)"
            :key="dir"
            type="button"
            :aria-label="dir < 0 ? t.prev : t.next"
            :disabled="dir < 0 ? atStart : atEnd"
            class="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 text-black/70 transition hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-30"
            @click="slide(dir)"
          >
            <svg class="h-5 w-5" :class="dir < 0 ? 'rotate-180' : ''" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </button>
        </div>
      </div>

      <!-- Лента с прокруткой: на телефоне вертикальные карточки, с планшета горизонтальные -->
      <div
        ref="track"
        class="scrollbar-none -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-8 pt-2"
        @scroll.passive="updateEdges"
      >
        <div v-for="(l, i) in letters" :key="l.id" v-reveal="Math.min(i, 2) * 80" class="reveal w-[84vw] max-w-[380px] shrink-0 snap-start md:w-[540px] md:max-w-none">
          <article class="group relative flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_15px_40px_rgba(27,89,248,0.10)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(27,89,248,0.22)] md:flex-row">
            <!-- Письмо -->
            <div class="relative h-[210px] shrink-0 overflow-hidden bg-gradient-to-br from-primary to-[#0b2d8a] md:h-auto md:w-[200px]">
              <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.28),transparent_55%)]" />
              <img
                :src="l.versions[0].thumb"
                :alt="`${t.letter}: ${l.org}`"
                width="480"
                height="660"
                loading="lazy"
                class="absolute left-1/2 top-6 w-[200px] -translate-x-1/2 rotate-[4deg] rounded-[6px] shadow-[0_20px_45px_rgba(0,0,0,0.4)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-0 md:top-1/2 md:w-[150px] md:-translate-y-1/2 md:group-hover:-translate-y-[54%]"
              />
              <span class="absolute left-3 top-3 rounded-full bg-[#05070f]/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{{ l.versions.map((v) => langName[v.lang]).join(' · ') }}<template v-if="l.versions[0].pages.length > 1"> · {{ l.versions[0].pages.length }} {{ t.pagesShort }}</template></span>
            </div>

            <div class="flex min-w-0 flex-1 flex-col p-6">
              <p v-if="l.fact" class="mb-3 inline-flex self-start rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold text-primary">{{ l.fact }}</p>
              <blockquote class="relative pl-7 text-[15px] leading-relaxed text-black/80">
                <svg class="absolute left-0 top-0.5 h-5 w-5 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 6C6 7.500 3.500 10.700 3.500 14.500 3.500 17 5.200 19 7.500 19s4-1.700 4-4-1.600-3.800-3.600-3.800c-.3 0-.6 0-.8.1.5-1.500 1.800-2.900 3.700-3.800L10 6zm9.500 0c-4 1.500-6.500 4.700-6.500 8.500 0 2.500 1.700 4.500 4 4.500s4-1.700 4-4-1.600-3.800-3.600-3.800c-.3 0-.6 0-.8.1.5-1.500 1.800-2.900 3.700-3.800L19.500 6z" /></svg>
                {{ l.quote }}
              </blockquote>
              <p v-if="l.translated" class="mt-2 pl-7 text-xs text-black/40">{{ t.translated }}</p>

              <div class="mt-auto pt-5">
                <div class="flex items-end justify-between gap-4 border-t border-black/[0.07] pt-4">
                  <div class="min-w-0">
                    <h3 class="text-[15px] font-bold leading-snug">{{ l.org }}</h3>
                    <p class="mt-1 text-[13px] text-black/55">{{ l.position }} {{ l.signer }} · {{ l.date }}</p>
                  </div>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    :aria-label="`${t.read}: ${l.org}`"
                    :title="t.read"
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary"
                    @click="open(i, $event)"
                  >
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Просмотр на весь экран -->
    <Teleport to="body">
      <Transition name="letter">
        <div
          v-if="current"
          ref="dialog"
          role="dialog"
          aria-modal="true"
          :aria-label="`${t.letter}: ${current.org}`"
          class="fixed inset-0 z-[60] flex flex-col bg-[#05070f]/90 backdrop-blur-md"
        >
          <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 text-white md:px-8">
            <p class="min-w-0 basis-full truncate text-sm font-medium sm:basis-0 sm:flex-1 md:text-base">{{ current.org }}</p>
            <div class="ml-auto flex shrink-0 items-center gap-2">
              <div v-if="current.versions.length > 1" class="mr-1 flex rounded-full border border-white/20 p-1" role="group" :aria-label="t.version">
                <button
                  v-for="(v, vi) in current.versions"
                  :key="v.lang"
                  type="button"
                  :aria-pressed="ver === vi"
                  class="rounded-full px-3 py-1.5 text-xs font-semibold transition md:text-sm"
                  :class="ver === vi ? 'bg-white text-[#05070f]' : 'text-white/70 hover:text-white'"
                  @click="pickVersion(vi)"
                >
                  {{ langName[v.lang] }}
                </button>
              </div>
              <span v-else class="mr-2 hidden text-sm text-white/60 sm:inline">{{ version && langName[version.lang] }}</span>
              <span class="mr-2 hidden text-sm text-white/60 sm:inline">{{ (index ?? 0) + 1 }} / {{ letters.length }}</span>
              <button type="button" class="letter-btn" :aria-label="zoomed ? t.zoomOut : t.zoomIn" @click="zoomed = !zoomed">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M8 11h6" /><path v-if="!zoomed" d="M11 8v6" /></svg>
              </button>
              <button ref="closeBtn" type="button" class="letter-btn" :aria-label="store.t.a11y.close" @click="close">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
          </div>

          <div class="relative min-h-0 flex-1">
            <div class="flex h-full flex-col gap-4 overflow-auto [align-items:safe_center] px-3 pb-24 md:px-20 md:pb-4" @click.self="close">
              <img
                v-for="(page, p) in version?.pages ?? []"
                :key="page"
                :src="page"
                :alt="(version?.pages.length ?? 1) > 1 ? `${t.letter}: ${current.org}, ${p + 1}/${version?.pages.length}` : `${t.letter}: ${current.org}`"
                width="1454"
                height="2000"
                class="rounded-[6px] bg-white shadow-2xl first:mt-auto last:mb-auto"
                :class="zoomed ? 'h-auto w-[1100px] max-w-none shrink-0 cursor-zoom-out' : 'h-auto max-h-full w-auto max-w-full shrink-0 cursor-zoom-in'"
                @click="zoomed = !zoomed"
              />
            </div>
            <button type="button" class="letter-btn absolute bottom-5 left-[calc(50%-52px)] md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-6" :aria-label="t.prev" @click="step(-1)">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 5 8 12 15 19" /></svg>
            </button>
            <button type="button" class="letter-btn absolute bottom-5 right-[calc(50%-52px)] md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-6" :aria-label="t.next" @click="step(1)">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 5 16 12 9 19" /></svg>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.letter-btn {
  @apply flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#05070f]/60 text-white transition hover:border-primary hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white;
}
.letter-enter-active,
.letter-leave-active {
  transition: opacity 0.25s ease;
}
.letter-enter-from,
.letter-leave-to {
  opacity: 0;
}
</style>
