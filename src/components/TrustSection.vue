<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import { trustDocuments } from '../data/trust'

const store = useAppStore()
const t = computed(() => store.t.trust)

const docs = computed(() => trustDocuments.map((d) => ({ ...d, ...t.value.documents[d.id] })))
</script>

<template>
  <section id="trust" class="wrap section">
    <div class="lg:grid lg:grid-cols-12 lg:gap-x-6">
      <h2 class="t-h2 lg:col-span-6">{{ t.title }}{{ t.titleSpan }}</h2>
      <p class="t-lead t-muted mt-3 lg:col-span-5 lg:col-start-8 lg:mt-2">{{ t.subtitle }}</p>
    </div>

    <!-- Реестр: документ, номер и дата, статус. Строка кликабельна, если есть ссылка -->
    <ul class="mt-10 border-t border-ink/10 lg:mt-14">
      <li v-for="d in docs" :key="d.id" class="border-b border-ink/10">
        <component
          :is="d.href ? 'a' : 'div'"
          :href="d.href"
          :target="d.href ? '_blank' : undefined"
          :rel="d.href ? 'noopener noreferrer' : undefined"
          class="row grid grid-cols-1 gap-x-6 gap-y-2 py-5 md:grid-cols-12 md:items-baseline md:py-6"
        >
          <span class="md:col-span-6">
            <span class="row-title t-h3 block">{{ d.title }}</span>
            <span class="t-small t-muted mt-1 block max-w-[52ch]">{{ d.description }}</span>
          </span>
          <span class="nums text-[15px] font-semibold md:col-span-4">{{ d.number ? `${t.number} ${d.number}, ${d.date}` : t.since.replace('{date}', d.date) }}</span>
          <span class="inline-flex items-center gap-2 text-[15px] font-semibold md:col-span-2 md:justify-end">
            <svg class="h-4 w-4 text-[#16a34a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            {{ t.confirmed }}
          </span>
        </component>
      </li>
    </ul>
    <p class="t-small t-muted mt-6">{{ t.note }}</p>
  </section>
</template>

<style scoped>
.row-title {
  transition: color 160ms ease;
}
a.row:hover .row-title {
  color: #1b59f8;
}
a.row:active .row-title {
  color: #0b2d8a;
}
</style>
