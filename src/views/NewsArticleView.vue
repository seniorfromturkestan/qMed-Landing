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
  <article class="wrap pb-[clamp(56px,8vw,96px)] pt-[clamp(32px,5vw,64px)]">
    <nav class="t-small flex flex-wrap items-center gap-1 text-ink/64" aria-label="breadcrumb">
      <RouterLink to="/" class="crumb">{{ store.t.blog.home }}</RouterLink>
      <span aria-hidden="true">/</span>
      <RouterLink to="/news" class="crumb !ml-0">{{ store.t.blog.crumb }}</RouterLink>
    </nav>

    <template v-if="article">
      <header v-reveal class="mt-4 lg:grid lg:grid-cols-12 lg:gap-x-6">
        <h1 class="article-title lg:col-span-9">{{ article.title }}</h1>
        <time :datetime="article.published_at" class="t-small t-muted nums mt-5 block lg:col-span-9">{{ date }}</time>
      </header>

      <!-- Обложка: та же пропорция 3:2, что на карточках -->
      <div v-if="article.cover_image_url" v-reveal="80" class="mt-8 aspect-[3/2] overflow-hidden rounded-plane bg-ink/[0.06] lg:mt-12 lg:w-[83.333%]">
        <img :src="article.cover_image_url" :alt="article.title" class="h-full w-full object-cover" />
      </div>

      <!-- Текст: колонка чтения 720 px со сдвигом от левого края -->
      <div class="lg:grid lg:grid-cols-12 lg:gap-x-6">
        <div v-reveal="160" class="lg:col-span-8 lg:col-start-3">
          <MarkdownContent class="max-w-read py-10 lg:py-14" :source="article.content" />

          <div class="max-w-read border-t border-ink/10 pt-6">
            <RouterLink to="/news" class="link inline-flex min-h-[44px] items-center">{{ store.t.blog.all }}</RouterLink>
            <div class="mt-4 flex flex-wrap items-center gap-2">
              <span class="t-small t-muted mr-2">{{ store.t.blog.share }}</span>
              <a v-for="s in shareLinks" :key="s.label" :href="s.href" target="_blank" rel="noopener noreferrer" class="btn btn-secondary !min-h-[44px] !px-4 !text-sm">{{ s.label }}</a>
              <button type="button" class="btn btn-secondary !min-h-[44px] !px-4 !text-sm" @click="copyLink">{{ copied ? store.t.blog.copied : store.t.blog.copy }}</button>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Загрузка -->
    <div v-else-if="status === 'loading'" aria-hidden="true" class="mt-6 animate-pulse">
      <div class="h-10 w-full max-w-[720px] rounded-full bg-ink/[0.06]" />
      <div class="mt-3 h-10 w-2/3 max-w-[480px] rounded-full bg-ink/[0.06]" />
      <div class="mt-6 h-4 w-32 rounded-full bg-ink/[0.06]" />
      <div class="mt-10 aspect-[3/2] rounded-plane bg-ink/[0.06] lg:w-[83.333%]" />
    </div>

    <!-- Ошибка -->
    <div v-else class="py-16">
      <p class="t-lead">{{ store.t.blog.articleError }}</p>
      <button type="button" class="btn btn-secondary mt-5" @click="load">{{ store.t.blog.retry }}</button>
    </div>
  </article>

  <!-- Другие новости -->
  <section v-if="article && others.length" class="section bg-tint">
    <div class="wrap">
      <h2 v-reveal class="t-h2">{{ store.t.blog.other }}{{ store.t.blog.otherSpan }}</h2>
      <div v-reveal.group class="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <NewsCard v-for="item in others" :key="item.slug" :item="item" />
      </div>
    </div>
  </section>

  <ContactBanner />
</template>

<style scoped>
.article-title {
  font-size: clamp(1.875rem, 1.2rem + 3vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.04em;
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
