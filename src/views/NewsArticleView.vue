<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { useAppStore } from '../stores/appStore'
import { findNews, getNews } from '../data/news'
import NewsCard from '../components/NewsCard.vue'
import ContactBanner from '../components/ContactBanner.vue'

const store = useAppStore()
const route = useRoute()
const router = useRouter()

const article = computed(() => findNews(String(route.params.slug), store.lang))

// Нет такой статьи - уводим в список
watch(
  article,
  (a) => {
    if (!a) router.replace({ name: 'news' })
  },
  { immediate: true },
)

const pageUrl = computed(() => `https://qmedai.kz/news/${article.value?.slug ?? ''}`)

useHead(() => ({
  title: article.value ? `${article.value.title} - qMed AI` : store.t.meta.newsTitle,
  link: [{ rel: 'canonical', href: pageUrl.value }],
  meta: [
    { name: 'description', content: article.value?.excerpt ?? '' },
    { property: 'og:title', content: article.value?.title ?? '' },
    { property: 'og:description', content: article.value?.excerpt ?? '' },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: pageUrl.value },
    { property: 'article:published_time', content: article.value?.dateISO ?? '' },
  ],
}))

const others = computed(() => getNews(store.lang).filter((n) => n.slug !== article.value?.slug).slice(0, 3))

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
  <template v-if="article">
    <!-- Шапка статьи -->
    <section class="border-b border-black/10 bg-[#f7f7f7]">
      <div class="mx-auto max-w-container px-5 pt-10 pb-16 md:pt-14 md:pb-20">
        <div class="mx-auto max-w-[720px]">
          <nav class="flex flex-wrap items-center gap-2 text-[13px] text-black/50" aria-label="breadcrumb">
            <RouterLink to="/" class="transition hover:text-primary">{{ store.t.blog.home }}</RouterLink>
            <span>/</span>
            <RouterLink to="/news" class="transition hover:text-primary">{{ store.t.blog.crumb }}</RouterLink>
            <span>/</span>
            <span>{{ article.categoryLabel }}</span>
          </nav>
          <h1 class="mt-5 text-[28px] font-bold leading-tight tracking-tight md:text-[40px]">
            {{ article.title }}
          </h1>
          <p class="mt-4 text-[17px] font-medium text-black/70 md:text-[19px]">{{ article.lead }}</p>
          <div class="mt-6 flex flex-wrap items-center gap-3 text-sm text-black/50">
            <span class="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{{ article.categoryLabel }}</span>
            <time :datetime="article.dateISO">{{ article.date }}</time>
            <span class="h-1 w-1 rounded-full bg-black/30" />
            <span>{{ article.readMinutes }} {{ store.t.blog.minRead }}</span>
            <span class="h-1 w-1 rounded-full bg-black/30" />
            <span>{{ article.source }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Тело статьи -->
    <section class="bg-white">
      <div class="mx-auto max-w-container px-5">
        <!-- Обложка -->
        <figure v-if="article.image" class="mx-auto -mt-8 max-w-[960px] md:-mt-10">
          <img
            :src="article.image"
            :alt="article.title"
            class="aspect-[16/9] w-full rounded-[16px] object-cover shadow-[0_15px_40px_rgba(0,0,0,0.12)]"
          />
          <figcaption v-if="article.imageCaption" class="mt-3 text-center text-[13px] text-black/40">
            {{ article.imageCaption }}
          </figcaption>
        </figure>

        <article class="article mx-auto max-w-[720px] py-12" v-html="article.body" />

        <div class="mx-auto max-w-[720px]">
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in article.hashtags"
              :key="tag"
              class="rounded-full bg-primary/[0.08] px-3 py-1.5 text-[13px] font-medium text-primary"
            >#{{ tag }}</span>
          </div>

          <p v-if="article.sourceUrl" class="mt-8 border-t border-black/10 pt-5 text-sm text-black/50">
            {{ store.t.blog.alsoOn }}
            <a :href="article.sourceUrl" target="_blank" rel="noopener noreferrer" class="font-medium text-primary hover:underline">Astana Hub</a>.
          </p>

          <!-- Поделиться -->
          <div class="mb-16 mt-8 flex flex-wrap items-center gap-3 text-sm text-black/50">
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
      </div>
    </section>

    <!-- Другие новости -->
    <section class="bg-[#f7f7f7]">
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
</template>

<style scoped>
/* Типографика тела статьи (контент приходит через v-html, поэтому :deep) */
.article {
  font-size: 17px;
  line-height: 1.75;
}
.article :deep(p) {
  margin: 0 0 20px;
}
.article :deep(h2) {
  font-size: 26px;
  line-height: 1.25;
  font-weight: 700;
  margin: 44px 0 16px;
  letter-spacing: -0.01em;
}
.article :deep(h2)::before {
  content: '';
  display: block;
  width: 40px;
  height: 4px;
  border-radius: 2px;
  background: #1b59f8;
  margin-bottom: 14px;
}
.article :deep(ul) {
  margin: 0 0 22px;
}
.article :deep(li) {
  position: relative;
  padding-left: 28px;
  margin: 0 0 10px;
}
.article :deep(li)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #1b59f8;
}
.article :deep(.highlight) {
  background: rgba(27, 89, 248, 0.06);
  border-left: 4px solid #1b59f8;
  border-radius: 0 12px 12px 0;
  padding: 20px 24px;
  margin: 28px 0;
}
.article :deep(.highlight p:last-child) {
  margin: 0;
}
.article :deep(.facts) {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 30px 0;
}
.article :deep(.fact) {
  background: #05070f;
  color: #fff;
  border-radius: 14px;
  padding: 20px 18px;
}
.article :deep(.fact b) {
  display: block;
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 6px;
}
.article :deep(.fact span) {
  display: block;
  font-size: 13px;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.65);
}
@media (max-width: 640px) {
  .article {
    font-size: 16px;
  }
  .article :deep(.facts) {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
