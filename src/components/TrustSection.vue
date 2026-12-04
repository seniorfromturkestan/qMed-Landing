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
    <div v-reveal class="lg:grid lg:grid-cols-12 lg:gap-x-6">
      <h2 class="t-h2 lg:col-span-6">{{ t.title }}{{ t.titleSpan }}</h2>
      <p class="t-lead t-muted mt-3 lg:col-span-5 lg:col-start-8 lg:mt-2">{{ t.subtitle }}</p>
    </div>

    <!-- Реестр: документ, номер и дата, статус. Строка кликабельна, если есть ссылка -->
    <ul v-reveal.group class="mt-10 border-t border-ink/10 lg:mt-14">
      <li v-for="d in docs" :key="d.id" class="border-b border-ink/10">
        <component
          :is="d.href ? 'a' : 'div'"
          :href="d.href"
          :target="d.href ? '_blank' : undefined"
          :rel="d.href ? 'noopener noreferrer' : undefined"
          class="row grid grid-cols-1 gap-x-6 gap-y-2 py-5 md:grid-cols-12 md:items-baseline md:py-6"
        >
          <span class="flex gap-4 md:col-span-6">
            <!-- Иконка документа в синем кружке -->
            <span class="doc-ico" aria-hidden="true">
              <svg v-if="d.id === 'ib'" viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z" /><path d="m9 12 2 2 4-4" /></svg>
              <svg v-else-if="d.id === 'registry'" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="2.75" /><path d="M5 6v12c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75V6M5 12c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75" /></svg>
              <svg v-else-if="d.id === 'copyright'" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M14.75 9.5a3.5 3.5 0 1 0 0 5" /></svg>
              <svg v-else viewBox="0 0 24 24"><path d="M3.5 20.5V10l5 3.5V10l5 3.5V6.5l5 3.5v10.5z" /><path d="M2.5 20.5h19" /></svg>
            </span>
            <span class="min-w-0">
              <span class="row-title t-h3 block">{{ d.title }}</span>
              <span class="t-small t-muted mt-1 block max-w-[52ch]">{{ d.description }}</span>
            </span>
          </span>
          <span class="nums pl-16 text-[15px] font-semibold md:col-span-4 md:pl-0">{{ d.number ? `${t.number} ${d.number}, ${d.date}` : t.since.replace('{date}', d.date) }}</span>
          <span class="inline-flex items-center gap-2 pl-16 text-[15px] font-semibold md:col-span-2 md:justify-end md:pl-0">
            <svg class="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            {{ t.confirmed }}
          </span>
        </component>
      </li>
    </ul>
    <p v-reveal class="t-small t-muted mt-6">{{ t.note }}</p>
  </section>
</template>

<style scoped>
.doc-ico {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #1466f5;
  color: #fff;
}
.doc-ico svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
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
