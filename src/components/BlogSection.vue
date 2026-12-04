<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { useAppStore } from '../stores/appStore'
import { fetchNews, isAbort, type NewsListItem } from '../api/news'
import NewsCard from './NewsCard.vue'

const store = useAppStore()

// На главной показываем три последние новости
const latest = ref<NewsListItem[]>([])
let controller: AbortController | undefined

async function load() {
  controller?.abort()
  controller = new AbortController()
  try {
    const page = await fetchNews(store.lang, 3, 0, controller.signal)
    latest.value = page.data.slice(0, 3)
  } catch (e) {
    // Запрос упал - блок скрываем
    if (!isAbort(e)) latest.value = []
  }
}

// Первая загрузка и перезапрос при смене языка
watch(() => store.lang, load, { immediate: true })
onBeforeUnmount(() => controller?.abort())
</script>

<template>
  <!-- Новостей нет или запрос упал - блок не показываем -->
  <section v-if="latest.length" id="news" class="relative overflow-hidden bg-[#f7f7f7]">
    <div class="relative z-10 mx-auto max-w-container px-5 py-20">
      <div v-reveal class="reveal flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left">
        <div>
          <h2 class="mb-3 text-3xl font-bold md:text-5xl">
            {{ store.t.blog.title }}<span class="text-primary">qMed AI</span>{{ store.t.blog.titleEnd }}
          </h2>
          <p class="text-black/50">{{ store.t.blog.subtitle }}</p>
        </div>
        <RouterLink
          to="/news"
          class="inline-flex shrink-0 items-center gap-2 rounded-btn border-2 border-black px-7 py-3 text-sm font-medium transition hover:bg-black hover:text-white"
        >
          {{ store.t.blog.all }}
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
        </RouterLink>
      </div>

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(item, i) in latest" :key="item.slug" v-reveal="i * 70" class="reveal">
          <NewsCard :item="item" />
        </div>
      </div>
    </div>
  </section>
</template>
