<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useHead } from '@unhead/vue'
import { useAppStore } from '../stores/appStore'
import { fetchNews, isAbort, type NewsListItem } from '../api/news'
import NewsCard from '../components/NewsCard.vue'
import NewsCardSkeleton from '../components/NewsCardSkeleton.vue'
import ContactBanner from '../components/ContactBanner.vue'
import PressCards from '../components/PressCards.vue'

const store = useAppStore()

useHead(() => ({
  title: store.t.meta.newsTitle,
  link: [{ rel: 'canonical', href: 'https://qmedai.kz/news' }],
  meta: [
    {
      name: 'description',
      content: store.t.meta.newsDescription,
    },
    { property: 'og:title', content: store.t.meta.newsTitle },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://qmedai.kz/news' },
  ],
}))

/** Сколько новостей в первой загрузке и сколько добавляет «Показать ещё» */
const FIRST_PAGE = 4
const MORE_STEP = 3
/** Потолок limit на бэкенде */
const MAX_LIMIT = 50

const items = ref<NewsListItem[]>([])
const total = ref(0)
const status = ref<'loading' | 'ready' | 'error'>('loading')
const loadingMore = ref(false)
const moreFailed = ref(false)
let controller: AbortController | undefined

/** Первая загрузка, «Повторить» и перезапрос при смене языка */
async function load() {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller
  // При смене языка уже показанное остаётся на экране, перезапрашиваем столько же
  const limit = Math.min(Math.max(items.value.length, FIRST_PAGE), MAX_LIMIT)
  if (!items.value.length) status.value = 'loading'
  loadingMore.value = false
  moreFailed.value = false
  try {
    const page = await fetchNews(store.lang, limit, 0, signal)
    items.value = page.data
    total.value = page.total
    status.value = 'ready'
  } catch (e) {
    if (isAbort(e)) return
    items.value = []
    status.value = 'error'
  }
}

async function loadMore() {
  if (loadingMore.value) return
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller
  loadingMore.value = true
  moreFailed.value = false
  try {
    const page = await fetchNews(store.lang, MORE_STEP, items.value.length, signal)
    // Если между запросами вышла новая новость, страницы сдвигаются - повторы отбрасываем
    const known = new Set(items.value.map((n) => n.id))
    items.value = [...items.value, ...page.data.filter((n) => !known.has(n.id))]
    total.value = page.data.length ? page.total : items.value.length
  } catch (e) {
    if (isAbort(e)) return
    moreFailed.value = true
  }
  loadingMore.value = false
}

watch(() => store.lang, load, { immediate: true })
onBeforeUnmount(() => controller?.abort())

const featured = computed(() => items.value[0])
const rest = computed(() => items.value.slice(1))
const hasMore = computed(() => items.value.length < total.value)
/** Сколько заглушек показать, пока грузится следующая порция */
const moreSkeletons = computed(() => (loadingMore.value ? Math.min(MORE_STEP, total.value - items.value.length) : 0))
</script>

<template>
  <section class="bg-white">
    <div class="mx-auto max-w-container px-5 pb-20 pt-16">
      <!-- Шапка раздела -->
      <div v-reveal class="reveal text-center">
        <nav class="mb-4 flex items-center justify-center gap-2 text-[13px] text-black/50" aria-label="breadcrumb">
          <RouterLink to="/" class="transition hover:text-primary">{{ store.t.blog.home }}</RouterLink>
          <span>/</span>
          <span>{{ store.t.blog.crumb }}</span>
        </nav>
        <h1 class="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          {{ store.t.blog.title }}<span class="text-primary">qMed AI</span>{{ store.t.blog.titleEnd }}
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-[17px] text-black/50">{{ store.t.blog.subtitle }}</p>
      </div>

      <!-- Загрузка -->
      <template v-if="status === 'loading'">
        <div class="mt-12">
          <NewsCardSkeleton featured />
        </div>
        <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <NewsCardSkeleton v-for="n in FIRST_PAGE - 1" :key="n" />
        </div>
      </template>

      <!-- Ошибка -->
      <div v-else-if="status === 'error'" class="mt-16 text-center">
        <p class="text-black/50">{{ store.t.blog.loadError }}</p>
        <button
          type="button"
          class="mt-5 inline-flex items-center rounded-btn border-2 border-black px-7 py-3 text-sm font-medium transition hover:bg-black hover:text-white"
          @click="load"
        >
          {{ store.t.blog.retry }}
        </button>
      </div>

      <template v-else>
        <!-- Главная новость: самая свежая -->
        <div v-if="featured" :key="featured.slug" v-reveal class="reveal mt-12">
          <NewsCard :item="featured" featured />
        </div>

        <!-- Остальные -->
        <div v-if="rest.length || moreSkeletons" class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="(item, i) in rest" :key="item.slug" v-reveal="(i % 3) * 70" class="reveal">
            <NewsCard :item="item" />
          </div>
          <NewsCardSkeleton v-for="n in moreSkeletons" :key="`more-${n}`" />
        </div>

        <!-- Показать ещё -->
        <div v-if="hasMore" class="mt-10 text-center">
          <p v-if="moreFailed" class="mb-4 text-sm text-black/50">{{ store.t.blog.loadError }}</p>
          <button
            type="button"
            class="inline-flex items-center rounded-btn border-2 border-black px-7 py-3 text-sm font-medium transition hover:bg-black hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-black"
            :disabled="loadingMore"
            @click="loadMore"
          >
            {{ moreFailed ? store.t.blog.retry : store.t.blog.showMore }}
          </button>
        </div>

        <p v-if="!items.length" class="mt-16 text-center text-black/50">{{ store.t.blog.empty }}</p>
      </template>
    </div>
  </section>

  <!-- Публикации СМИ -->
  <section id="press" class="bg-[#f7f7f7]">
    <div class="mx-auto max-w-container px-5 py-20">
      <div v-reveal class="reveal text-center">
        <h2 class="mb-4 text-3xl font-bold md:text-5xl">
          {{ store.t.news.title }}<span class="text-primary">qMed AI</span>
        </h2>
        <p class="text-black/50">{{ store.t.news.subtitle }}</p>
      </div>
      <div class="mt-12">
        <PressCards />
      </div>
    </div>
  </section>

  <ContactBanner />
</template>
