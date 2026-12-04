<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { NewsListItem } from '../api/news'
import { useAppStore } from '../stores/appStore'
import { formatNewsDate } from '../utils/newsDate'

const props = defineProps<{
  item: NewsListItem
  /** Крупная карточка (первая новость в списке) */
  featured?: boolean
}>()

const store = useAppStore()

const date = computed(() => formatNewsDate(props.item.published_at, store.lang))

// Обложки нет или она не загрузилась - показываем градиент
const broken = ref(false)
watch(
  () => props.item.cover_image_url,
  () => (broken.value = false),
)
const cover = computed(() => (broken.value ? null : props.item.cover_image_url))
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
      :class="[cover ? '' : 'bg-gradient-to-br from-primary to-[#0b2d8a]', featured ? 'min-h-[260px] md:min-h-[420px]' : 'aspect-[16/10]']"
    >
      <img
        v-if="cover"
        :src="cover"
        :alt="item.title"
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        @error="broken = true"
      />
      <div
        v-else
        class="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.22),transparent_45%),radial-gradient(circle_at_15%_85%,rgba(255,255,255,0.12),transparent_40%)]"
      />
    </div>

    <!-- Текст -->
    <div v-if="featured" class="flex flex-col justify-center gap-4 p-7 md:p-11">
      <time :datetime="item.published_at" class="text-sm text-white/55">{{ date }}</time>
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
      <time :datetime="item.published_at" class="mt-auto pt-2 text-[13px] text-black/50">{{ date }}</time>
    </div>
  </RouterLink>
</template>
