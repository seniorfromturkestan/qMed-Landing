<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import { press } from '../data/press'

const store = useAppStore()

// Публикации СМИ: заголовок берётся из переводов по id
const items = computed(() =>
  press.map((item) => ({
    ...item,
    title: store.t.news.items.find((n) => n.id === item.id)?.title ?? '',
  })),
)
</script>

<template>
  <ul class="border-t border-ink/10">
    <li v-for="item in items" :key="item.id" class="border-b border-ink/10">
      <a :href="item.href" target="_blank" rel="noopener noreferrer" class="press flex items-center gap-4 py-4 sm:gap-6">
        <img :src="item.image" alt="" width="144" height="96" loading="lazy" class="h-[72px] w-[108px] shrink-0 rounded-[10px] bg-ink/[0.06] object-cover sm:h-24 sm:w-36" />
        <span class="min-w-0">
          <span class="t-small t-muted block">{{ item.source }}</span>
          <span class="press-title mt-1 block">{{ item.title }}</span>
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.press-title {
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.3;
  transition: color 160ms ease;
}
.press:hover .press-title {
  color: #1b59f8;
}
.press:active .press-title {
  color: #0b2d8a;
}
</style>
