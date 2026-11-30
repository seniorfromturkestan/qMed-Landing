<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import { trustDocuments, integrations, type IntegrationStatus } from '../data/trust'

const store = useAppStore()
const t = computed(() => store.t.trust)

const docs = computed(() =>
  trustDocuments.map((d) => ({ ...d, ...t.value.documents[d.id] })),
)

const groups = computed(() =>
  (['done', 'inProgress', 'planned'] as IntegrationStatus[]).map((status) => ({
    status,
    label: t.value.status[status],
    items: integrations.filter((i) => i.status === status),
  })),
)

const groupClass: Record<IntegrationStatus, string> = {
  done: 'border-[#05070f]',
  inProgress: 'border-primary',
  planned: 'border-dashed border-black/25',
}
const labelClass: Record<IntegrationStatus, string> = {
  done: 'text-[#05070f]',
  inProgress: 'text-primary',
  planned: 'text-black/50',
}
const chipClass: Record<IntegrationStatus, string> = {
  done: 'bg-[#05070f] text-white',
  inProgress: 'bg-primary/10 text-primary',
  planned: 'bg-black/[0.05] text-black/60',
}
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

      <div class="mt-12 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-10">
        <!-- Документы -->
        <div>
          <h3 class="mb-4 text-sm font-semibold uppercase tracking-wider text-black/40">{{ t.regulatory }}</h3>
          <div class="flex flex-col gap-4">
            <component
              :is="d.href ? 'a' : 'div'"
              v-for="(d, i) in docs"
              :key="d.id"
              v-reveal="i * 70"
              :href="d.href"
              :target="d.href ? '_blank' : undefined"
              :rel="d.href ? 'noopener noreferrer' : undefined"
              class="reveal flex items-start gap-4 rounded-[16px] border border-black/[0.06] bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(27,89,248,0.2)]"
            >
              <!-- Иконка -->
              <span class="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <svg v-if="d.id === 'ib'" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
                <svg v-else-if="d.id === 'registry'" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="m7 10 2 2 4-4" /></svg>
                <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><path d="M14.83 14.83a4 4 0 1 1 0-5.66" /></svg>
              </span>
              <span class="min-w-0">
                <span class="block text-lg font-bold leading-snug">{{ d.title }}</span>
                <span class="mt-1 block text-sm text-black/60">{{ d.description }}</span>
                <span class="mt-2 block text-sm font-medium text-black/70">
                  {{ t.number }} {{ d.number }} · {{ d.date }}
                </span>
                <span class="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#16a34a]">
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7" /></svg>
                  {{ t.confirmed }}
                </span>
              </span>
            </component>
          </div>
        </div>

        <!-- Интеграции -->
        <div>
          <h3 class="mb-4 text-sm font-semibold uppercase tracking-wider text-black/40">{{ t.integrations }}</h3>
          <div class="flex flex-col gap-4">
            <div
              v-for="(g, i) in groups"
              :key="g.status"
              v-reveal="i * 70"
              class="reveal rounded-[16px] border-2 p-5"
              :class="groupClass[g.status]"
            >
              <p class="mb-3 text-sm font-semibold" :class="labelClass[g.status]">{{ g.label }}</p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="it in g.items"
                  :key="it.code"
                  class="rounded-full px-3 py-1.5 text-sm font-medium"
                  :class="chipClass[g.status]"
                  :title="t.systems[it.code] ?? it.code"
                >{{ it.code }}</span>
              </div>
              <p v-if="g.status !== 'planned'" class="mt-3 text-[13px] leading-relaxed text-black/50">
                {{ g.items.map((it) => t.systems[it.code] ?? it.code).join(' · ') }}
              </p>
            </div>
          </div>
          <p class="mt-4 text-[13px] text-black/40">{{ t.note }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
