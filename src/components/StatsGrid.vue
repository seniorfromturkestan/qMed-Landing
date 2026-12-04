<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import CountUp from './CountUp.vue'

const store = useAppStore()

const stats = computed(() => [
  { n: '92%', t: store.t.stats.item1 },
  { n: '3.4x', t: store.t.stats.item2 },
  { n: '48%', t: store.t.stats.item3 },
  { n: '24/7', t: store.t.stats.item4 },
])
// Описание вида «…: данные → риск → очередь внимания → действие → результат.»
// Часть после двоеточия - настоящая последовательность, выводим её шагами
const parts = computed(() => store.t.stats.description.split(':'))
const intro = computed(() => parts.value[0])
const chain = computed(() => (parts.value[1] ?? '').replace(/\.\s*$/, '').split('→').map((s) => s.trim()).filter(Boolean))
</script>

<template>
  <section id="scenarios" class="wrap section">
    <div class="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
      <div class="lg:col-span-5">
        <div v-reveal>
          <h2 class="t-h2">{{ store.t.stats.title }}</h2>
          <p class="t-body t-muted mt-4">{{ intro }}</p>
        </div>
        <!-- Шаги: синие кружки с номерами, линия между ними -->
        <ol v-if="chain.length" v-reveal.group class="mt-8">
          <li v-for="(c, i) in chain" :key="c" class="step">
            <span class="dot nums" aria-hidden="true">{{ i + 1 }}</span>
            <span class="text-[1.0625rem] font-semibold">{{ c }}</span>
          </li>
        </ol>
      </div>
      <!-- Четыре числа плитками 2 × 2: первая синяя, остальные бледно-голубые -->
      <dl v-reveal.group class="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7 lg:mt-0">
        <div v-for="(s, i) in stats" :key="s.n" class="tile" :class="{ 'tile-blue': i === 0 }">
          <dt class="num nums"><CountUp :value="s.n" /></dt>
          <dd class="t-body tile-text mt-3">{{ s.t }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.step {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 0;
}
.step:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 17px;
  top: 44px;
  bottom: -8px;
  width: 2px;
  background: #c9d9ff;
}
.dot {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #1466f5;
  color: #fff;
  font-size: 0.9375rem;
  font-weight: 700;
}
.tile {
  padding: 24px;
  border-radius: 20px;
  background: #eef3ff;
}
@media (min-width: 1024px) {
  .tile {
    padding: 28px;
  }
}
/* Числа: 64 px на телефоне, 80 px на десктопе */
.num {
  font-size: clamp(4rem, 3.2rem + 1.6vw, 5rem);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 0.95;
  color: #1b59f8;
}
.tile-text {
  color: rgba(5, 7, 15, 0.7);
}
.tile-blue {
  background: #1466f5;
}
.tile-blue .num,
.tile-blue .tile-text {
  color: #fff;
}
</style>
