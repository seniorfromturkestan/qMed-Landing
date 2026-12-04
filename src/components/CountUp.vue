<script setup lang="ts">
/**
 * Число, которое считается с нуля до значения, когда попадает в окно. Один раз, 1,5 с, замедление к концу.
 * Для диктора и в разметке всегда итоговое значение (скрытый текст), счёт - только видимый слой.
 * Ширина зафиксирована невидимой копией итогового значения: вокруг ничего не сдвигается.
 * Значение без чисел или с «/» (24/7) не считается. При prefers-reduced-motion - сразу итог.
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { motionOff } from '../directives/reveal'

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
let raf = 0
let timer: number | undefined
let io: IntersectionObserver | undefined
let done = false

function run() {
  const p = parsed.value
  if (!p || done) return
  done = true
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION)
    const eased = 1 - Math.pow(1 - t, 3)
    shown.value = t < 1 ? format(p.target * eased) : props.value
    if (t < 1) raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}

onMounted(() => {
  if (!parsed.value || motionOff() || !el.value) {
    shown.value = props.value
    return
  }
  io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      io?.disconnect()
      timer = window.setTimeout(run, props.delay ?? 0)
    },
    { threshold: 0.15 },
  )
  io.observe(el.value)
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
  io?.disconnect()
  cancelAnimationFrame(raf)
  clearTimeout(timer)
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
