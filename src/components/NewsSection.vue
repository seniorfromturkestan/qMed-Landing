<script setup lang="ts">
import { useAppStore } from '../stores/appStore'
import PressCards from './PressCards.vue'

const store = useAppStore()
</script>

<template>
  <!-- «СМИ о qMed AI»: заголовок над блоком, публикации сеткой на всю ширину -->
  <section id="press" class="section">
    <div class="wrap">
      <h2 class="t-h2">{{ store.t.news.title }}qMed AI</h2>
      <p class="t-lead t-muted mt-3">{{ store.t.news.subtitle }}</p>
      <PressCards class="mt-10 lg:mt-14" />
    </div>
  </section>
</template>
