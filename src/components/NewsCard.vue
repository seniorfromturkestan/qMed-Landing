<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { NewsListItem } from '../api/news'
import { useAppStore } from '../stores/appStore'
import { formatNewsDate } from '../utils/newsDate'

const props = defineProps<{
  item: NewsListItem
  /** Крупная карточка (первая новость в списке): обложка слева, текст справа */
  featured?: boolean
}>()

const store = useAppStore()
const date = computed(() => formatNewsDate(props.item.published_at, store.lang))

// Обложки нет или она не загрузилась - остаётся ровная плоскость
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
    class="news-card block h-full rounded-[20px] bg-white p-3"
    :class="featured ? 'md:grid md:grid-cols-12 md:items-center md:gap-x-6' : ''"
  >
    <!-- Обложка: одна пропорция 3:2 на всех карточках -->
    <span class="block aspect-[3/2] overflow-hidden rounded-[14px] bg-[#eef3ff]" :class="featured ? 'md:col-span-7' : ''">
      <img v-if="cover" :src="cover" :alt="item.title" loading="lazy" class="news-img h-full w-full object-cover" @error="broken = true" />
    </span>
    <span class="block" :class="featured ? 'px-2 pb-3 pt-5 md:col-span-5 md:py-4 md:pr-6' : 'px-2 pb-3 pt-4'">
      <time :datetime="item.published_at" class="t-small t-muted nums">{{ date }}</time>
      <component :is="featured ? 'h2' : 'h3'" class="news-title mt-2" :class="featured ? 'news-title-lg' : ''">{{ item.title }}</component>
      <span class="t-small t-muted mt-2 block" :class="featured ? 'line-clamp-4' : 'line-clamp-3'">{{ item.excerpt }}</span>
      <span v-if="featured" class="link t-small mt-4 inline-block">{{ store.t.blog.readMore }}</span>
    </span>
  </RouterLink>
</template>

<style scoped>
.news-title {
  font-size: 1.1875rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.22;
  transition: color 160ms ease;
}
.news-title-lg {
  font-size: clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem);
  letter-spacing: -0.025em;
  line-height: 1.18;
}
.news-card {
  border: 1px solid transparent;
  transition: border-color 160ms ease;
}
.news-card:hover {
  border-color: #1b59f8;
}
.news-card:focus-visible {
  outline-offset: 4px;
}
.news-img {
  transition: transform 200ms ease;
}
.news-card:hover .news-img {
  transform: scale(1.03);
}
.news-card:hover .news-title {
  color: #1b59f8;
}
.news-card:active .news-title {
  color: #0b2d8a;
}
</style>
