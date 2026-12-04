<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useAppStore } from '../stores/appStore'

const store = useAppStore()

useHead(() => ({
  title: `${store.t.notFound.title} - qMed AI`,
  meta: [{ name: 'robots', content: 'noindex' }],
}))
</script>

<template>
  <section class="wrap section">
    <div class="grid-12 items-end">
      <p class="nums col-span-4 text-[clamp(6rem,2rem+20vw,17rem)] font-bold leading-[0.8] tracking-[-0.06em] text-tint md:col-span-7" aria-hidden="true">404</p>
      <div class="col-span-4 mt-8 md:col-span-5 md:mt-0">
        <h1 class="t-h2">{{ store.t.notFound.title }}</h1>
        <p class="t-lead t-muted mt-4">{{ store.t.notFound.text }}</p>
        <RouterLink to="/" class="btn btn-primary mt-8">{{ store.t.notFound.home }}</RouterLink>
      </div>
    </div>
  </section>
</template>
