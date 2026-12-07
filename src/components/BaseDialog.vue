<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'

/**
 * Общий диалог: role="dialog", фокус не выходит из окна, Esc и клик по фону закрывают,
 * страница под окном не прокручивается, после закрытия фокус возвращается на кнопку-источник.
 */
const props = defineProps<{
  open: boolean
  /** Название окна для скринридера */
  label: string
  /** Лист на весь экран (мобильное меню) */
  sheet?: boolean
}>()
const emit = defineEmits<{ close: [] }>()

const panel = ref<HTMLElement | null>(null)
let opener: HTMLElement | null = null

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])'

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    emit('close')
    return
  }
  if (e.key !== 'Tab' || !panel.value) return
  const items = [...panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)]
  if (!items.length) {
    e.preventDefault()
    return
  }
  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement
  if (e.shiftKey ? active === first || active === panel.value : active === last) {
    e.preventDefault()
    ;(e.shiftKey ? last : first).focus()
  }
}

function unlock() {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      opener = document.activeElement as HTMLElement | null
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
      await nextTick()
      panel.value?.focus()
    } else {
      unlock()
      opener?.focus({ preventScroll: true })
    }
  },
)
onUnmounted(unlock)
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div
        v-if="open"
        class="fixed inset-0 z-[60] flex justify-center bg-ink/60"
        :class="sheet ? '' : 'items-end sm:items-center sm:p-6'"
        @click.self="emit('close')"
      >
        <div
          ref="panel"
          role="dialog"
          aria-modal="true"
          :aria-label="label"
          tabindex="-1"
          class="w-full overflow-y-auto outline-none"
          :class="sheet ? 'h-[100dvh] bg-white' : 'max-h-[100dvh] sm:max-h-[calc(100dvh-48px)] sm:w-auto'"
        >
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 180ms ease;
}
.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
</style>
