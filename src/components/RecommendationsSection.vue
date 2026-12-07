<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { useAppStore } from '../stores/appStore'
import { getRecommendations } from '../data/recommendations'

const store = useAppStore()
const t = computed(() => store.t.recommendations)
const letters = computed(() => getRecommendations(store.lang))
// Заголовок бейджа в правом верхнем углу превью: языки версий и число страниц (если > 1)
function badgeText(item: (typeof letters.value)[number]) {
  const parts: string[] = item.versions.map((v) => langName[v.lang])
  const firstPages = item.versions[0]?.pages.length ?? 1
  if (firstPages > 1) parts.push(`${firstPages} ${t.value.pagesShort}`)
  return parts.join(' · ')
}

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
  <section id="recommendations" class="section bg-tint">
    <div class="wrap">
      <div v-reveal class="lg:grid lg:grid-cols-12 lg:gap-x-6">
        <h2 class="t-h2 lg:col-span-6">{{ t.title }}{{ t.titleSpan }}</h2>
        <p class="t-lead t-muted mt-3 lg:col-span-5 lg:col-start-8 lg:mt-2">{{ t.subtitle }}</p>
      </div>

      <!-- Сетка из 4 карточек рекомендательных писем в один ряд на десктопе -->
      <ul v-reveal.group class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-4 xl:gap-5">
        <li
          v-for="(item, i) in letters"
          :key="item.id"
          class="flex flex-col overflow-hidden rounded-[20px] border border-ink/5 bg-white shadow-[0_2px_12px_rgba(5,7,15,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-layer"
        >
          <button
            type="button"
            aria-haspopup="dialog"
            :aria-label="`${t.read}: ${item.org}`"
            class="letter-preview group relative block h-[196px] w-full shrink-0 overflow-hidden px-5 pt-4 text-left lg:h-[176px] xl:h-[196px]"
            @click="open(i, $event)"
          >
            <span class="absolute right-3 top-3 z-10 rounded-full bg-[#05070f]/60 px-2.5 py-1 text-[11px] font-semibold leading-none text-white backdrop-blur-sm">
              {{ badgeText(item) }}
            </span>
            <img
              :src="item.versions[0].thumb"
              alt=""
              width="480"
              height="660"
              loading="lazy"
              class="mx-auto w-[78%] rotate-[2deg] rounded-t-[6px] bg-white shadow-[0_8px_24px_rgba(5,7,15,0.28)] transition-transform duration-300 group-hover:translate-y-[-4px] group-hover:rotate-0"
            />
          </button>

          <div class="flex flex-1 flex-col p-5 lg:p-4 xl:p-5">
            <svg
              class="h-4 w-[22px] shrink-0 text-primary"
              viewBox="0 0 22 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8.8 0H4.9C2.2 2.4.5 5.6.5 9.2c0 3.7 2.2 6.3 5.1 6.3 2.5 0 4.3-1.8 4.3-4.2 0-2.3-1.6-4-3.8-4-.5 0-1 .1-1.4.3.5-2.7 2-5.3 4.1-7.6Zm11.7 0h-3.9c-2.7 2.4-4.4 5.6-4.4 9.2 0 3.7 2.2 6.3 5.1 6.3 2.5 0 4.3-1.8 4.3-4.2 0-2.3-1.6-4-3.8-4-.5 0-1 .1-1.4.3.5-2.7 2-5.3 4.1-7.6Z" />
            </svg>

            <p
              v-if="item.fact"
              class="nums mt-3 inline-flex self-start rounded-full bg-pale px-2.5 py-1 text-[11px] font-semibold leading-tight text-primary"
            >
              {{ item.fact }}
            </p>

            <blockquote class="mt-3 text-[13.5px] leading-[1.55] text-ink/80 xl:text-[14px]">
              {{ item.quote }}
            </blockquote>

            <p v-if="item.translated" class="mt-2 text-xs text-ink/50">
              {{ t.translated }}
            </p>

            <div class="mt-auto pt-5">
              <div class="border-t border-ink/10 pt-4">
                <h3 class="text-[14px] font-semibold leading-snug text-ink">{{ item.org }}</h3>
                <p class="mt-1 text-xs leading-snug text-ink/55">{{ item.position }} {{ item.signer }}</p>
                <p class="nums mt-0.5 text-xs text-ink/50">{{ item.date }}</p>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  :aria-label="`${t.read}: ${item.org}`"
                  class="group/btn mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-semibold text-primary transition hover:text-deep"
                  @click="open(i, $event)"
                >
                  <span>{{ t.read }}</span>
                  <svg
                    class="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </li>
      </ul>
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
.letter-preview {
  background: linear-gradient(160deg, #1b59f8 0%, #1466f5 48%, #0b2d8a 100%);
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
