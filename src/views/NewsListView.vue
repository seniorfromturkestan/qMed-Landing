<script setup lang="ts">
import { computed, ref } from 'vue'
import { useHead } from '@unhead/vue'
import { useAppStore } from '../stores/appStore'
import { news, type NewsCategory } from '../data/news'
import NewsCard from '../components/NewsCard.vue'
import ContactBanner from '../components/ContactBanner.vue'
import PressCards from '../components/PressCards.vue'

const store = useAppStore()

useHead({
  title: 'Новости qMed AI - гранты, акселерация, публикации',
  link: [{ rel: 'canonical', href: 'https://qmedai.kz/news' }],
  meta: [
    {
      name: 'description',
      content:
        'Новости и публикации о развитии платформы qMed AI: грант акимата Алматы, SGP Life Sciences 2026, резидентство в Astana Hub и КазНМУ.',
    },
    { property: 'og:title', content: 'Новости qMed AI' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://qmedai.kz/news' },
  ],
})

type Filter = 'all' | NewsCategory
const filter = ref<Filter>('all')

const filters = computed<{ key: Filter; label: string }[]>(() => [
  { key: 'all', label: store.t.blog.filters.all },
  { key: 'grant', label: store.t.blog.filters.grant },
  { key: 'accel', label: store.t.blog.filters.accel },
  { key: 'expert', label: store.t.blog.filters.expert },
])

const visible = computed(() =>
  filter.value === 'all' ? news : news.filter((n) => n.category === filter.value),
)
const featured = computed(() => visible.value[0])
const rest = computed(() => visible.value.slice(1))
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
          {{ store.t.blog.title }}<span class="text-primary">qMed AI</span>
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-[17px] text-black/50">{{ store.t.blog.subtitle }}</p>

        <!-- Фильтры -->
        <div class="mt-8 flex flex-wrap justify-center gap-2.5">
          <button
            v-for="f in filters"
            :key="f.key"
            type="button"
            class="rounded-btn border px-[18px] py-2 text-sm font-medium transition"
            :class="
              filter === f.key
                ? 'border-primary bg-primary text-white'
                : 'border-black/10 bg-white text-black/70 hover:border-primary hover:text-primary'
            "
            @click="filter = f.key"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <!-- Главная новость -->
      <div v-if="featured" :key="featured.slug" v-reveal class="reveal mt-12">
        <NewsCard :item="featured" featured />
      </div>

      <!-- Остальные -->
      <div v-if="rest.length" class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(item, i) in rest" :key="item.slug" v-reveal="i * 70" class="reveal">
          <NewsCard :item="item" />
        </div>
      </div>

      <p v-if="!visible.length" class="mt-16 text-center text-black/50">{{ store.t.blog.empty }}</p>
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
