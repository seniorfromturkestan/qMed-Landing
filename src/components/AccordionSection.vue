<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAppStore } from '../stores/appStore'

const store = useAppStore()
const items = computed(() => store.t.faq.items)

// Открытый пункт (по умолчанию первый)
const activeId = ref<number | null>(1)
function toggle(id: number) {
  activeId.value = activeId.value === id ? null : id
}
</script>

<template>
  <section id="faq" class="wrap section">
    <div class="lg:grid lg:grid-cols-12 lg:gap-x-6">
      <h2 v-reveal class="t-h2 lg:col-span-4">{{ store.t.faq.title }}</h2>

      <div v-reveal="80" class="mt-8 border-t border-ink/10 lg:col-span-7 lg:col-start-6 lg:mt-0">
        <div v-for="item in items" :key="item.id" class="border-b border-ink/10">
          <h3>
            <button
              :id="`faq-q-${item.id}`"
              type="button"
              class="faq-q flex min-h-[72px] w-full items-center justify-between gap-6 py-4 text-left"
              :aria-expanded="activeId === item.id"
              :aria-controls="`faq-a-${item.id}`"
              @click="toggle(item.id)"
            >
              <span class="t-h3">{{ item.title }}</span>
              <svg class="h-6 w-6 shrink-0 transition-transform duration-200" :class="activeId === item.id ? 'rotate-45' : ''" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            </button>
          </h3>
          <div
            :id="`faq-a-${item.id}`"
            role="region"
            :aria-labelledby="`faq-q-${item.id}`"
            class="grid transition-[grid-template-rows] duration-200 ease-out"
            :style="{ gridTemplateRows: activeId === item.id ? '1fr' : '0fr' }"
          >
            <div class="overflow-hidden" :class="activeId === item.id ? '' : 'invisible'">
              <p class="t-body t-muted pb-6">{{ item.content }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-q {
  transition: color 160ms ease;
}
.faq-q:hover {
  color: #1b59f8;
}
.faq-q:active {
  color: #0b2d8a;
}
</style>
