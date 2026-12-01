<script setup lang="ts">
import type { NewsItem } from '../data/news'
import { useAppStore } from '../stores/appStore'

defineProps<{
  item: NewsItem
  /** Крупная карточка (первая новость в списке) */
  featured?: boolean
}>()

const store = useAppStore()

const covers: Record<number, string> = {
  1: 'bg-gradient-to-br from-primary to-[#0b2d8a]',
  2: 'bg-gradient-to-br from-[#05070f] via-[#0f2f7a] to-primary',
  3: 'bg-gradient-to-br from-[#2f7cff] via-primary to-[#0f2f7a]',
  4: 'bg-gradient-to-br from-[#0d1b3f] to-primary',
}
</script>

<template>
  <RouterLink
    :to="{ name: 'news-article', params: { slug: item.slug } }"
    class="group relative block overflow-hidden rounded-[16px] shadow-[0_15px_40px_rgba(0,0,0,0.10)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(27,89,248,0.25)]"
    :class="featured ? 'md:grid md:grid-cols-[1.15fr_1fr] bg-[#05070f] text-white' : 'flex flex-col bg-white text-black'"
  >
    <!-- Обложка -->
    <div
      class="relative overflow-hidden"
      :class="[item.image ? '' : covers[item.cover], featured ? 'min-h-[260px] md:min-h-[420px]' : 'aspect-[16/10]']"
    >
      <img
        v-if="item.image"
        :src="item.image"
        :alt="item.title"
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <template v-else>
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.22),transparent_45%),radial-gradient(circle_at_15%_85%,rgba(255,255,255,0.12),transparent_40%)]" />
        <span
          class="absolute left-5 bottom-3 select-none whitespace-nowrap font-extrabold leading-none tracking-tight text-white/10"
          :class="featured ? 'text-[72px] md:text-[104px]' : 'text-[56px]'"
        >{{ item.coverWord }}</span>
      </template>
      <span class="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        {{ item.categoryLabel }}
      </span>
      <span class="absolute right-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
        {{ item.source }}
      </span>
    </div>

    <!-- Текст -->
    <div v-if="featured" class="flex flex-col justify-center gap-4 p-7 md:p-11">
      <div class="flex items-center gap-3 text-sm text-white/55">
        <time :datetime="item.dateISO">{{ item.date }}</time>
        <span class="h-1 w-1 rounded-full bg-white/40" />
        <span>{{ item.readMinutes }} {{ store.t.blog.minRead }}</span>
      </div>
      <h2 class="text-2xl font-bold leading-tight md:text-[30px]">{{ item.title }}</h2>
      <p class="text-[15px] text-white/70">{{ item.excerpt }}</p>
      <span class="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-[#9ab6ff]">
        {{ store.t.blog.readMore }}
        <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
      </span>
    </div>
    <div v-else class="flex flex-1 flex-col gap-2.5 p-6">
      <h3 class="text-lg font-bold leading-snug">{{ item.title }}</h3>
      <p class="line-clamp-3 text-sm text-black/60">{{ item.excerpt }}</p>
      <div class="mt-auto flex items-center gap-3 pt-2 text-[13px] text-black/50">
        <time :datetime="item.dateISO">{{ item.date }}</time>
        <span class="h-1 w-1 rounded-full bg-black/30" />
        <span>{{ item.readMinutes }} {{ store.t.blog.minRead }}</span>
      </div>
    </div>
  </RouterLink>
</template>
