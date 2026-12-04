<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { useAppStore } from '../stores/appStore'
import { getRecommendations } from '../data/recommendations'

const store = useAppStore()
const t = computed(() => store.t.recommendations)
const letters = computed(() => getRecommendations(store.lang))
// Ведущее письмо - то, где есть измеримый факт; остальные идут строками
const indexed = computed(() => letters.value.map((l, i) => ({ l, i })))
const lead = computed(() => indexed.value.find((x) => x.l.fact) ?? indexed.value[0])
const rest = computed(() => indexed.value.filter((x) => x !== lead.value))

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
onUnmounted(unlock)
</script>

<template>
  <section id="recommendations" class="section">
    <div class="wrap">
      <div v-reveal class="lg:grid lg:grid-cols-12 lg:gap-x-6">
        <h2 class="t-h2 lg:col-span-6">{{ t.title }}{{ t.titleSpan }}</h2>
        <p class="t-lead t-muted mt-3 lg:col-span-5 lg:col-start-8 lg:mt-2">{{ t.subtitle }}</p>
      </div>

      <!-- «1 + 3»: слева три письма строками, справа письмо с измеримым результатом -->
      <div class="mt-10 lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-x-6">
        <article v-if="lead" v-reveal="80" class="lead-letter p-6 sm:p-10 lg:order-2 lg:col-span-7">
          <p v-if="lead.l.fact" class="t-h3 nums">{{ lead.l.fact }}</p>
          <blockquote class="quote mt-4">{{ lead.l.quote }}</blockquote>
          <p v-if="lead.l.translated" class="t-small mt-2">{{ t.translated }}</p>
          <div class="mt-8 flex items-end gap-5">
            <img :src="lead.l.versions[0].thumb" alt="" width="480" height="660" loading="lazy" class="w-[96px] shrink-0 rounded-[4px] bg-white" />
            <div class="min-w-0">
              <h3 class="font-semibold leading-snug">{{ lead.l.org }}</h3>
              <p class="t-small nums mt-1">{{ lead.l.position }} {{ lead.l.signer }}, {{ lead.l.date }}</p>
              <button type="button" aria-haspopup="dialog" :aria-label="`${t.read}: ${lead.l.org}`" class="link t-small mt-1 inline-flex min-h-[44px] items-center" @click="open(lead.i, $event)">{{ t.read }}</button>
            </div>
          </div>
        </article>

        <ul v-reveal.group class="mt-4 flex flex-col gap-3 lg:order-1 lg:col-span-5 lg:mt-0 lg:pr-2">
          <li v-for="r in rest" :key="r.l.id" class="flex gap-4 rounded-card border border-ink/10 bg-white p-4">
            <img :src="r.l.versions[0].thumb" alt="" width="480" height="660" loading="lazy" class="h-[76px] w-[55px] shrink-0 rounded-[3px] border border-ink/10 object-cover object-top" />
            <div class="min-w-0">
              <h3 class="font-semibold leading-snug">{{ r.l.org }}</h3>
              <p class="t-small t-muted nums mt-1">{{ r.l.position }} {{ r.l.signer }}, {{ r.l.date }}</p>
              <button type="button" aria-haspopup="dialog" :aria-label="`${t.read}: ${r.l.org}`" class="link t-small inline-flex min-h-[44px] items-center" @click="open(r.i, $event)">{{ t.read }}</button>
            </div>
          </li>
        </ul>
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
/* Главное письмо: сплошной синий логотипа, весь текст белый (4,9 : 1) */
.lead-letter {
  border-radius: 28px;
  background: #1466f5;
  color: #fff;
}
.lead-letter .link {
  color: #fff;
  text-decoration-color: rgba(255, 255, 255, 0.6);
}
.lead-letter .link:hover {
  text-decoration-color: #fff;
}
.lead-letter .link:active {
  color: #eef3ff;
}
.lead-letter :focus-visible {
  outline-color: #fff;
  box-shadow: 0 0 0 4px #1466f5;
}
.quote {
  font-size: clamp(1.25rem, 1rem + 1vw, 1.75rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}
.letter-btn {
  @apply flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#05070f]/60 text-white transition hover:border-primary hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white;
}
.letter-enter-active,
.letter-leave-active {
  transition: opacity 180ms ease;
}
.letter-enter-from,
.letter-leave-to {
  opacity: 0;
}
</style>
