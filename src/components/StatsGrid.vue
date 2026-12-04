<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'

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
    <div class="lg:grid lg:grid-cols-12 lg:gap-x-6">
      <div class="lg:col-span-4">
        <h2 class="t-h2">{{ store.t.stats.title }}</h2>
        <p class="t-body t-muted mt-4">{{ intro }}</p>
        <ol v-if="chain.length" class="mt-8 border-t border-ink/10">
          <li v-for="(c, i) in chain" :key="c" class="flex items-baseline gap-4 border-b border-ink/10 py-3">
            <span class="nums t-small w-5 text-ink/64">{{ i + 1 }}</span>
            <span class="text-[1.0625rem] font-semibold">{{ c }}</span>
          </li>
        </ol>
      </div>
      <dl class="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
        <div
          v-for="s in stats"
          :key="s.n"
          class="grid grid-cols-1 items-baseline gap-x-8 border-t border-ink/10 py-6 last:border-b sm:grid-cols-[minmax(0,5.5fr)_minmax(0,4.5fr)] lg:py-8"
        >
          <dt class="num nums">{{ s.n }}</dt>
          <dd class="t-body t-muted mt-2 sm:mt-0">{{ s.t }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
/* Числа как типографический элемент */
.num {
  font-size: clamp(4.25rem, 2rem + 9vw, 9.5rem);
  font-weight: 700;
  letter-spacing: -0.06em;
  line-height: 0.86;
}
</style>
