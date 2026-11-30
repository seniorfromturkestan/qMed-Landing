<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import { trustDocuments } from '../data/trust'

const store = useAppStore()
const t = computed(() => store.t.trust)

const docs = computed(() =>
  trustDocuments.map((d) => ({ ...d, ...t.value.documents[d.id] })),
)
</script>

<template>
  <section id="trust" class="relative overflow-hidden bg-white">
    <div class="relative z-10 mx-auto max-w-container px-5 py-20">
      <!-- Шапка -->
      <div v-reveal class="reveal text-center">
        <h2 class="mb-4 text-3xl font-bold md:text-5xl">
          {{ t.title }}<span class="text-primary">{{ t.titleSpan }}</span>
        </h2>
        <p class="mx-auto max-w-2xl text-black/50">{{ t.subtitle }}</p>
      </div>

      <!-- Документы -->
      <div class="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <component
          :is="d.href ? 'a' : 'div'"
          v-for="(d, i) in docs"
          :key="d.id"
          v-reveal="i * 70"
          :href="d.href"
          :target="d.href ? '_blank' : undefined"
          :rel="d.href ? 'noopener noreferrer' : undefined"
          class="reveal flex flex-col rounded-[16px] border border-black/[0.06] bg-white p-6 shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(27,89,248,0.2)]"
        >
          <!-- Иконка -->
          <span class="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <svg v-if="d.id === 'ib'" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
            <svg v-else-if="d.id === 'registry'" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="m7 10 2 2 4-4" /></svg>
            <svg v-else-if="d.id === 'ktp'" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21h20" /><path d="M4 21V9l6 4V9l6 4V4h4v17" /><path d="M9 17h1M14 17h1" /></svg>
            <svg v-else class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><path d="M14.83 14.83a4 4 0 1 1 0-5.66" /></svg>
          </span>

          <span class="mt-5 block text-[17px] font-bold leading-snug">{{ d.title }}</span>
          <span class="mt-2 block text-sm leading-relaxed text-black/60">{{ d.description }}</span>

          <span class="mt-auto block pt-4"><span class="mb-4 block border-t border-black/[0.06]" />
            <span class="block text-sm font-medium text-black/70">{{ d.number ? `${t.number} ${d.number} · ${d.date}` : t.since.replace('{date}', d.date) }}</span>
            <span class="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#16a34a]">
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7" /></svg>
              {{ t.confirmed }}
            </span>
          </span>
        </component>
      </div>

      <p v-reveal class="reveal mt-8 text-center text-[13px] text-black/40">{{ t.note }}</p>
    </div>
  </section>
</template>
