<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { useAppStore } from '../stores/appStore'
import { trustDocuments } from '../data/trust'

const store = useAppStore()
const t = computed(() => store.t.trust)

const docs = computed(() => trustDocuments.map((d) => ({ ...d, ...t.value.documents[d.id] })))

type ResolvedTrustDoc = (typeof docs.value)[number]

function formatMeta(d: ResolvedTrustDoc) {
  if (d.dateKind === 'since') return t.value.since.replace('{date}', d.date)
  if (d.dateKind === 'validUntil') {
    const valid = t.value.validUntil.replace('{date}', d.date)
    return d.number ? `${t.value.number} ${d.number} · ${valid}` : valid
  }
  return d.number ? `${t.value.number} ${d.number} · ${d.date}` : d.date
}

// ── Просмотр документа ─────────────────────────────────────────────
const activeDoc = ref<ResolvedTrustDoc | null>(null)
const zoomed = ref(false)
const dialog = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLButtonElement | null>(null)
let opener: HTMLElement | null = null

function open(doc: ResolvedTrustDoc, e: Event) {
  if (!doc.image) return
  opener = e.currentTarget as HTMLElement
  activeDoc.value = doc
}

function close() {
  activeDoc.value = null
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
  else if (e.key === 'Tab' && dialog.value) {
    // Фокус остаётся внутри модального окна
    const items = [...dialog.value.querySelectorAll<HTMLElement>('button, a[href]')]
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (first && last && (e.shiftKey ? active === first : active === last)) {
      e.preventDefault()
      ;(e.shiftKey ? last : first).focus()
    }
  }
}

function unlock() {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
}

watch(activeDoc, async (now, before) => {
  zoomed.value = false
  if (now !== null && before === null) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    await nextTick()
    closeBtn.value?.focus()
  } else if (now === null && before !== null) {
    unlock()
    opener?.focus({ preventScroll: true })
  }
})

onUnmounted(unlock)
</script>

<template>
  <section id="trust" class="section bg-tint">
    <div class="wrap">
      <div v-reveal class="text-center">
        <h2 class="t-h2">
          {{ t.title }}<span class="text-primary">{{ t.titleSpan }}</span>
        </h2>
        <p class="t-lead t-muted mx-auto mt-3">{{ t.subtitle }}</p>
      </div>

      <!-- 6 карточек в сетке 3×2 на десктопе -->
      <ul v-reveal.group class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        <li
          v-for="d in docs"
          :key="d.id"
          class="flex flex-col rounded-[20px] border border-ink/5 bg-white p-6 shadow-[0_8px_28px_rgba(5,7,15,0.05)] transition duration-200"
          :class="d.image ? 'cursor-pointer hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-layer' : ''"
          @click="d.image ? open(d, $event) : undefined"
        >
          <!-- Иконка документа в светло-голубом кружке -->
          <span class="doc-ico" aria-hidden="true">
            <svg v-if="d.id === 'ib'" viewBox="0 0 24 24">
              <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <svg v-else-if="d.id === 'registry'" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="13" rx="2" />
              <path d="M8 20h8M12 17v3" />
              <path d="m9.5 10.5 1.75 1.75 3.5-3.5" />
            </svg>
            <svg v-else-if="d.id === 'copyright'" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M14.75 9.5a3.5 3.5 0 1 0 0 5" />
            </svg>
            <svg v-else-if="d.id === 'ktp'" viewBox="0 0 24 24">
              <path d="M3.5 20.5V10l5 3.5V10l5 3.5V6.5l5 3.5v10.5z" />
              <path d="M2.5 20.5h19" />
            </svg>
            <svg v-else-if="d.id === 'aifc'" viewBox="0 0 24 24">
              <path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18M12 3 3 7.5v2.5h18V7.5z" />
            </svg>
            <svg v-else viewBox="0 0 24 24">
              <path d="M12 3 5 6.5v5c0 4.5 3 8.3 7 9.5 4-1.2 7-5 7-9.5v-5z" />
              <path d="m12 8.5 1.1 2.2 2.4.35-1.75 1.7.4 2.45L12 14l-2.15 1.2.4-2.45-1.75-1.7 2.4-.35z" />
            </svg>
          </span>

          <h3 class="mt-5 text-[17px] font-bold leading-snug text-ink">{{ d.title }}</h3>
          <p class="mt-2.5 text-[14px] leading-[1.55] text-ink/64">{{ d.description }}</p>

          <div class="mt-auto pt-6">
            <div class="border-t border-ink/10 pt-4">
              <p class="nums text-[13.5px] font-semibold text-ink/85">{{ formatMeta(d) }}</p>
              <div class="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <span class="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-emerald-600">
                  <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {{ t.confirmed }}
                </span>

                <button
                  v-if="d.image"
                  type="button"
                  aria-haspopup="dialog"
                  :aria-label="`${t.openDocument}: ${d.title}`"
                  class="group/doc inline-flex items-center gap-1 text-[13px] font-semibold text-primary transition hover:text-deep"
                  @click.stop="open(d, $event)"
                >
                  <span>{{ t.openDocument }}</span>
                  <svg class="h-3.5 w-3.5 transition-transform duration-150 group-hover/doc:translate-x-0.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </li>
      </ul>

      <p v-reveal class="t-small t-muted mt-8 text-center">{{ t.note }}</p>
    </div>

    <!-- Просмотр PNG-документа -->
    <Teleport to="body">
      <Transition name="doc-modal">
        <div
          v-if="activeDoc && activeDoc.image"
          ref="dialog"
          role="dialog"
          aria-modal="true"
          :aria-label="activeDoc.title"
          class="fixed inset-0 z-[60] flex flex-col bg-[#05070f]/90 backdrop-blur-md"
        >
          <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 text-white md:px-8">
            <div class="min-w-0 basis-full sm:basis-0 sm:flex-1">
              <p class="truncate text-sm font-semibold md:text-base">{{ activeDoc.title }}</p>
              <p class="nums truncate text-xs text-white/60">{{ formatMeta(activeDoc) }}</p>
            </div>
            <div class="ml-auto flex shrink-0 items-center gap-2">
              <button type="button" class="doc-modal-btn" :aria-label="zoomed ? t.zoomOut : t.zoomIn" :title="zoomed ? t.zoomOut : t.zoomIn" @click="zoomed = !zoomed">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4M8 11h6" />
                  <path v-if="!zoomed" d="M11 8v6" />
                </svg>
              </button>
              <a :href="activeDoc.image" target="_blank" rel="noopener noreferrer" class="doc-modal-btn" :aria-label="t.openNewTab" :title="t.openNewTab">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M14 4h6v6M10 14 20 4M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
                </svg>
              </a>
              <a :href="activeDoc.image" :download="activeDoc.asset ?? `${activeDoc.id}.png`" class="doc-modal-btn" :aria-label="t.download" :title="t.download">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16" />
                </svg>
              </a>
              <button ref="closeBtn" type="button" class="doc-modal-btn" :aria-label="store.t.a11y.close" :title="store.t.a11y.close" @click="close">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>

          <div class="relative min-h-0 flex-1">
            <div class="flex h-full overflow-auto [align-items:safe_center] justify-center px-3 pb-6 pt-2 md:px-12 md:pb-8" @click.self="close">
              <img
                :src="activeDoc.image"
                :alt="activeDoc.title"
                class="m-auto rounded-[8px] bg-white shadow-2xl"
                :class="zoomed ? 'h-auto w-[1100px] max-w-none shrink-0 cursor-zoom-out' : 'h-auto max-h-full w-auto max-w-full shrink-0 cursor-zoom-in'"
                @click="zoomed = !zoomed"
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.doc-ico {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #eef3ff;
  color: #1b59f8;
}
.doc-ico svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.doc-modal-btn {
  @apply flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#05070f]/60 text-white transition hover:border-primary hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white;
}
.doc-modal-enter-active,
.doc-modal-leave-active {
  transition: opacity 180ms ease;
}
.doc-modal-enter-from,
.doc-modal-leave-to {
  opacity: 0;
}
</style>
