<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import { press } from '../data/press'

const store = useAppStore()

// Карточки публикаций СМИ: заголовок берётся из переводов по id
const items = computed(() =>
  press.map((item) => ({
    ...item,
    title: store.t.news.items.find((n) => n.id === item.id)?.title ?? '',
  })),
)
</script>

<template>
  <div class="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-5 px-5 scrollbar-none sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:mx-0 sm:px-0 sm:pb-0">
    <a
      v-for="(item, i) in items"
      :key="item.id"
      v-reveal="i * 70"
      :href="item.href"
      target="_blank"
      rel="noopener noreferrer"
      class="reveal relative overflow-hidden rounded-[16px] aspect-[4/5] group cursor-pointer shadow-[0_15px_40px_rgba(0,0,0,0.10)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(27,89,248,0.25)] w-[82vw] max-w-[320px] shrink-0 snap-center sm:w-auto sm:max-w-none"
    >
      <img
        :src="item.image"
        :alt="item.title"
        loading="lazy"
        class="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent z-10" />
      <div class="absolute inset-x-4 bottom-4 z-20 text-white">
        <span class="inline-block rounded-full bg-white/20 text-xs font-medium px-3 py-1 mb-2">{{ item.source }}</span>
        <p class="text-sm md:text-base font-medium leading-snug">{{ item.title }}</p>
      </div>
    </a>
  </div>
</template>
