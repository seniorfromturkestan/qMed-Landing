<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useHead } from '@unhead/vue'
import { useAppStore } from '../stores/appStore'
import { fetchNews, isAbort, type NewsListItem } from '../api/news'
import NewsCard from '../components/NewsCard.vue'
import NewsCardSkeleton from '../components/NewsCardSkeleton.vue'
import ContactBanner from '../components/ContactBanner.vue'
import NewsSection from '../components/NewsSection.vue'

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
  <!-- Список новостей на светлой полосе, карточки белые; СМИ продолжают полосу -->
  <div class="bg-tint">
  <section class="wrap section !pt-[clamp(32px,5vw,64px)]">
    <nav class="t-small flex items-center gap-1 text-ink/64" aria-label="breadcrumb">
      <RouterLink to="/" class="crumb">{{ store.t.blog.home }}</RouterLink>
      <span aria-hidden="true">/</span>
      <span class="px-1">{{ store.t.blog.crumb }}</span>
    </nav>
    <div v-reveal class="mt-4 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
      <h1 class="list-title lg:col-span-7">{{ store.t.blog.title }}qMed AI{{ store.t.blog.titleEnd }}</h1>
      <p class="t-lead t-muted mt-4 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:pb-2">{{ store.t.blog.subtitle }}</p>
    </div>

    <!-- Загрузка -->
    <template v-if="status === 'loading'">
      <NewsCardSkeleton featured class="mt-12 lg:mt-16" />
      <div class="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <NewsCardSkeleton v-for="n in FIRST_PAGE - 1" :key="n" />
      </div>
    </template>

    <!-- Ошибка -->
    <div v-else-if="status === 'error'" class="mt-16">
      <p class="t-lead">{{ store.t.blog.loadError }}</p>
      <button type="button" class="btn btn-secondary mt-5" @click="load">{{ store.t.blog.retry }}</button>
    </div>

    <template v-else>
      <!-- Главная новость: самая свежая -->
      <NewsCard v-if="featured" :key="featured.slug" v-reveal="80" :item="featured" featured class="mt-12 lg:mt-16" />

      <!-- Остальные -->
      <div v-if="rest.length || moreSkeletons" v-reveal.group class="mt-12 grid gap-x-6 gap-y-10 border-t border-ink/10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
        <NewsCard v-for="item in rest" :key="item.slug" :item="item" />
        <NewsCardSkeleton v-for="n in moreSkeletons" :key="`more-${n}`" />
      </div>

      <!-- Показать ещё -->
      <div v-if="hasMore" class="mt-12">
        <p v-if="moreFailed" class="t-small t-muted mb-3">{{ store.t.blog.loadError }}</p>
        <button type="button" class="btn btn-secondary" :disabled="loadingMore" @click="loadMore">
          {{ moreFailed ? store.t.blog.retry : store.t.blog.showMore }}
        </button>
      </div>

      <p v-if="!items.length" class="t-lead t-muted mt-16">{{ store.t.blog.empty }}</p>
    </template>
  </section>
  </div>

  <!-- Публикации СМИ -->
  <NewsSection />

  <ContactBanner />
</template>

<style scoped>
/* Заголовок страницы: полужирный, до 64 px (был 96 px, жирный) */
.list-title {
  font-size: clamp(2.25rem, 1.5rem + 3vw, 4rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.04;
  text-wrap: balance;
}
.crumb {
  @apply -ml-1 inline-flex min-h-[44px] items-center rounded-[6px] px-1;
  transition: color 160ms ease;
}
.crumb:hover {
  @apply text-primary;
}
</style>
