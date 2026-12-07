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
  <!-- 4 в ряд на десктопе, 2 на планшете, 1 на телефоне. Вся карточка - ссылка -->
  <ul v-reveal.group class="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
    <li v-for="item in items" :key="item.id">
      <a :href="item.href" target="_blank" rel="noopener noreferrer" class="press-card block h-full rounded-[20px] bg-white p-3">
        <span class="block aspect-[16/10] overflow-hidden rounded-[14px] bg-[#eef3ff]">
          <img :src="item.image" alt="" width="480" height="300" loading="lazy" class="press-img h-full w-full object-cover" />
        </span>
        <span class="block px-2 pb-3 pt-4">
          <span class="t-small t-muted block">{{ item.source }}</span>
          <span class="press-title mt-1 block">{{ item.title }}</span>
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.press-card {
  border: 1px solid transparent;
  transition: border-color 160ms ease;
}
.press-card:hover {
  border-color: #1b59f8;
}
.press-card:focus-visible {
  outline-offset: 4px;
}
.press-img {
  transition: transform 200ms ease;
}
.press-title {
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.3;
  transition: color 160ms ease;
}
.press-card:hover .press-img {
  transform: scale(1.03);
}
.press-card:hover .press-title {
  color: #1b59f8;
}
.press-card:active .press-title {
  color: #0b2d8a;
}
</style>
