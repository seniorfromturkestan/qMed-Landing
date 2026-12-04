<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'

const store = useAppStore()
// Тезисы из прежней бегущей строки, теперь стоят на месте
const items = computed(() => store.t.marquee.split('•').map((s) => s.trim()).filter(Boolean))
</script>

<template>
  <section class="wrap pt-[clamp(40px,6vw,72px)]">
    <ul class="grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="item in items" :key="item" class="border-t border-ink/10 py-4 text-[1.0625rem] font-semibold leading-snug lg:pb-0">{{ item }}</li>
    </ul>
  </section>
</template>
