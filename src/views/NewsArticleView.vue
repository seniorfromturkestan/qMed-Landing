<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { useAppStore } from '../stores/appStore'
import { ApiError, fetchNews, fetchNewsArticle, isAbort, type NewsArticle, type NewsListItem } from '../api/news'
import { formatNewsDate } from '../utils/newsDate'
import NewsCard from '../components/NewsCard.vue'
import MarkdownContent from '../components/MarkdownContent.vue'
import ContactBanner from '../components/ContactBanner.vue'

const store = useAppStore()
const route = useRoute()
const router = useRouter()

const slug = computed(() => String(route.params.slug ?? ''))

const article = ref<NewsArticle | null>(null)
const status = ref<'loading' | 'ready' | 'error'>('loading')
const others = ref<NewsListItem[]>([])
let controller: AbortController | undefined

async function loadArticle(signal: AbortSignal) {
  try {
    article.value = await fetchNewsArticle(slug.value, store.lang, signal)
    status.value = 'ready'
  } catch (e) {
    if (isAbort(e)) return
    // Нет такой новости - уводим в список
    if (e instanceof ApiError && e.status === 404) {
      router.replace({ name: 'news' })
      return
    }
    article.value = null
    status.value = 'error'
  }
}

/** Блок «Другие новости»: не критичен, при ошибке просто не показываем */
async function loadOthers(signal: AbortSignal) {
  try {
    const page = await fetchNews(store.lang, 4, 0, signal)
    others.value = page.data.filter((n) => n.slug !== slug.value).slice(0, 3)
  } catch (e) {
    if (!isAbort(e)) others.value = []
  }
}

/** Первая загрузка, «Повторить», переход к другой новости и смена языка */
function load() {
  // Уходим со страницы новости - параметр slug уже пуст, запрашивать нечего
  if (route.name !== 'news-article') return
  controller?.abort()
  controller = new AbortController()
  // Другая новость - показываем загрузку. Смена языка - текст остаётся, пока не придёт новый
  if (article.value?.slug !== slug.value) {
    article.value = null
    others.value = []
  }
  if (!article.value) status.value = 'loading'
  loadArticle(controller.signal)
  loadOthers(controller.signal)
}

watch([slug, () => store.lang], load, { immediate: true })
onBeforeUnmount(() => controller?.abort())

const date = computed(() => (article.value ? formatNewsDate(article.value.published_at, store.lang) : ''))
const pageUrl = computed(() => `https://qmedai.kz/news/${slug.value}`)

useHead(() => ({
  title: article.value ? `${article.value.title} - qMed AI` : store.t.meta.newsTitle,
  link: [{ rel: 'canonical', href: pageUrl.value }],
  meta: [
    { name: 'description', content: article.value?.excerpt ?? '' },
    { property: 'og:title', content: article.value?.title ?? '' },
    { property: 'og:description', content: article.value?.excerpt ?? '' },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: pageUrl.value },
    { property: 'article:published_time', content: article.value?.published_at ?? '' },
  ],
}))

const shareLinks = computed(() => {
  const u = encodeURIComponent(pageUrl.value)
  const t = encodeURIComponent(article.value?.title ?? '')
  return [
    { label: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
    { label: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  ]
})

const copied = ref(false)
watch(pageUrl, () => (copied.value = false))

async function copyLink() {
  try {
    await navigator.clipboard.writeText(pageUrl.value)
    copied.value = true
  } catch {
    /* clipboard недоступен - оставляем подпись */
  }
}
</script>

<template>
  <!-- Шапка статьи -->
  <section class="border-b border-black/10 bg-[#f7f7f7]">
    <div class="mx-auto max-w-container px-5 pt-10 pb-16 md:pt-14 md:pb-20">
      <div class="mx-auto max-w-[720px]">
        <nav class="flex flex-wrap items-center gap-2 text-[13px] text-black/50" aria-label="breadcrumb">
          <RouterLink to="/" class="transition hover:text-primary">{{ store.t.blog.home }}</RouterLink>
          <span>/</span>
          <RouterLink to="/news" class="transition hover:text-primary">{{ store.t.blog.crumb }}</RouterLink>
        </nav>

        <template v-if="article">
          <h1 class="mt-5 text-[28px] font-bold leading-tight tracking-tight md:text-[40px]">
            {{ article.title }}
          </h1>
          <time :datetime="article.published_at" class="mt-6 block text-sm text-black/50">{{ date }}</time>
        </template>

        <!-- Загрузка: заглушка заголовка и даты -->
        <div v-else-if="status === 'loading'" aria-hidden="true" class="mt-5 animate-pulse">
          <div class="h-8 w-full rounded-full bg-black/10 md:h-10" />
          <div class="mt-3 h-8 w-2/3 rounded-full bg-black/10 md:h-10" />
          <div class="mt-6 h-4 w-32 rounded-full bg-black/10" />
        </div>
      </div>
    </div>
  </section>

  <!-- Тело статьи -->
  <section class="bg-white">
    <div class="mx-auto max-w-container px-5">
      <template v-if="article">
        <!-- Обложка -->
        <figure v-if="article.cover_image_url" class="mx-auto -mt-8 max-w-[960px] md:-mt-10">
          <img
            :src="article.cover_image_url"
            :alt="article.title"
            class="aspect-[16/9] w-full rounded-[16px] object-cover shadow-[0_15px_40px_rgba(0,0,0,0.12)]"
          />
        </figure>

        <MarkdownContent class="mx-auto max-w-[720px] py-12" :source="article.content" />

        <div class="mx-auto max-w-[720px]">
          <!-- Назад к списку -->
          <RouterLink
            to="/news"
            class="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:opacity-70"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
            {{ store.t.blog.all }}
          </RouterLink>

          <!-- Поделиться -->
          <div class="mb-16 mt-8 flex flex-wrap items-center gap-3 border-t border-black/10 pt-5 text-sm text-black/50">
            <span>{{ store.t.blog.share }}</span>
            <a
              v-for="s in shareLinks"
              :key="s.label"
              :href="s.href"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-btn border border-black/10 px-3.5 py-2 font-medium text-black/75 transition hover:border-primary hover:text-primary"
            >{{ s.label }}</a>
            <button
              type="button"
              class="rounded-btn border border-black/10 px-3.5 py-2 font-medium text-black/75 transition hover:border-primary hover:text-primary"
              @click="copyLink"
            >{{ copied ? store.t.blog.copied : store.t.blog.copy }}</button>
          </div>
        </div>
      </template>

      <!-- Загрузка: заглушка обложки и текста -->
      <div v-else-if="status === 'loading'" aria-hidden="true" class="animate-pulse pb-16">
        <div class="mx-auto -mt-8 aspect-[16/9] max-w-[960px] rounded-[16px] bg-[#e5e5e5] md:-mt-10" />
        <div class="mx-auto max-w-[720px] space-y-4 py-12">
          <div class="h-4 w-full rounded-full bg-black/10" />
          <div class="h-4 w-full rounded-full bg-black/10" />
          <div class="h-4 w-5/6 rounded-full bg-black/10" />
          <div class="h-4 w-full rounded-full bg-black/10" />
          <div class="h-4 w-2/3 rounded-full bg-black/10" />
        </div>
      </div>

      <!-- Ошибка -->
      <div v-else class="py-20 text-center">
        <p class="text-black/50">{{ store.t.blog.articleError }}</p>
        <button
          type="button"
          class="mt-5 inline-flex items-center rounded-btn border-2 border-black px-7 py-3 text-sm font-medium transition hover:bg-black hover:text-white"
          @click="load"
        >
          {{ store.t.blog.retry }}
        </button>
      </div>
    </div>
  </section>

  <!-- Другие новости -->
  <section v-if="article && others.length" class="bg-[#f7f7f7]">
    <div class="mx-auto max-w-container px-5 py-16">
      <h2 class="text-center text-3xl font-bold">
        {{ store.t.blog.other }}<span class="text-primary">{{ store.t.blog.otherSpan }}</span>
      </h2>
      <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(item, i) in others" :key="item.slug" v-reveal="i * 70" class="reveal">
          <NewsCard :item="item" />
        </div>
      </div>
    </div>
  </section>

  <ContactBanner />
</template>
