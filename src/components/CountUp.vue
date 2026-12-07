<script setup lang="ts">
/**
 * Число, которое считается с нуля до значения, когда попадает в окно. Один раз, 1,5 с, замедление к концу.
 * Для диктора и в разметке всегда итоговое значение (скрытый текст), счёт - только видимый слой.
 * Ширина зафиксирована невидимой копией итогового значения: вокруг ничего не сдвигается.
 * Значение без чисел или с «/» (24/7) не считается. При prefers-reduced-motion - сразу итог.
 * Счёт - GSAP, запуск - ScrollTrigger, когда 15% числа вошло в окно.
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { gsap, ScrollTrigger, motionOff } from '../motion/gsap'

const props = defineProps<{
  /** Итоговое значение как оно пишется: '92%', '3.4x', '10 000', '24/7' */
  value: string
  /** Задержка перед счётом, мс */
  delay?: number
}>()

const DURATION = 1500
// Начало: необязательный префикс, число (с разрядами через пробел/запятую и дробью), остаток
const parsed = computed(() => {
  if (props.value.includes('/')) return null
  const m = props.value.match(/^(\D*?)(\d[\d\s ,]*\d|\d)(?:\.(\d+))?(.*)$/)
  if (!m) return null
  const sep = /[\s ]/.test(m[2]) ? ' ' : m[2].includes(',') ? ',' : ''
  return {
    prefix: m[1],
    target: Number(m[2].replace(/[\s ,]/g, '') + (m[3] ? `.${m[3]}` : '')),
    decimals: m[3]?.length ?? 0,
    sep,
    suffix: m[4],
  }
})

function format(n: number) {
  const p = parsed.value
  if (!p) return props.value
  const fixed = n.toFixed(p.decimals)
  const [int, frac] = fixed.split('.')
  const grouped = p.sep ? int.replace(/\B(?=(\d{3})+(?!\d))/g, p.sep) : int
  return `${p.prefix}${grouped}${frac ? `.${frac}` : ''}${p.suffix}`
}

const shown = ref(parsed.value && !motionOff() ? format(0) : props.value)
const el = ref<HTMLElement | null>(null)
let st: ScrollTrigger | undefined
let tween: gsap.core.Tween | undefined
let done = false

function run() {
  const p = parsed.value
  if (!p || done) return
  done = true
  const state = { v: 0 }
  // power2.out = 1 - (1 - t)^3, как раньше
  tween = gsap.to(state, {
    v: p.target,
    duration: DURATION / 1000,
    delay: (props.delay ?? 0) / 1000,
    ease: 'power2.out',
    onUpdate: () => (shown.value = format(state.v)),
    onComplete: () => (shown.value = props.value),
  })
}

onMounted(() => {
  if (!parsed.value || motionOff() || !el.value) {
    shown.value = props.value
    return
  }
  st = ScrollTrigger.create({ trigger: el.value, start: '15% bottom', once: true, onEnter: run })
  if (st.scroll() >= st.start) run()
})
// Смена языка меняет запись числа: показываем итог без повторного счёта
watch(
  () => props.value,
  (v) => {
    if (done || motionOff()) shown.value = v
    else shown.value = parsed.value ? format(0) : v
  },
)
onBeforeUnmount(() => {
  st?.kill()
  tween?.kill()
})
</script>

<template>
  <span ref="el" class="count">
    <span class="sr-only">{{ value }}</span>
    <span class="count-box" aria-hidden="true">
      <!-- Невидимая копия итогового числа держит ширину -->
      <span class="count-ghost">{{ value }}</span>
      <span class="count-live">{{ shown }}</span>
    </span>
  </span>
</template>

<style scoped>
.count-box {
  display: inline-grid;
  font-variant-numeric: tabular-nums lining-nums;
}
.count-ghost,
.count-live {
  grid-area: 1 / 1;
  white-space: nowrap;
}
.count-ghost {
  visibility: hidden;
}
/* Слой счёта во всю ширину итогового числа, цифры прижаты вправо: знак (%, x, +) стоит на месте и ничего не сдвигается */
.count-live {
  text-align: right;
}
</style>
