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
  <section v-if="latest.length" id="news" class="section bg-tint">
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
        <div>
          <h2 class="t-h2">{{ store.t.blog.title }}qMed AI{{ store.t.blog.titleEnd }}</h2>
          <p class="t-lead t-muted mt-3">{{ store.t.blog.subtitle }}</p>
        </div>
        <RouterLink to="/news" class="btn btn-secondary">{{ store.t.blog.all }}</RouterLink>
      </div>

      <!-- Первая новость шире, остальные уже -->
      <div class="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12">
        <NewsCard
          v-for="(item, i) in latest"
          :key="item.slug"
          :item="item"
          :class="i === 0 ? 'sm:col-span-2 lg:col-span-6' : 'lg:col-span-3'"
        />
      </div>
    </div>
  </section>
</template>
