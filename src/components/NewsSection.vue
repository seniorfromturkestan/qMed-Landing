<script setup lang="ts">
import { useAppStore } from '../stores/appStore'
import PressCards from './PressCards.vue'

const store = useAppStore()
</script>

<template>
  <!-- «СМИ о qMed AI»: светлая секция, белые карточки сеткой на всю ширину -->
  <section id="press" class="press section bg-tint">
    <div class="wrap">
      <div v-reveal>
        <h2 class="t-h2">{{ store.t.news.title }}qMed AI</h2>
        <p class="t-lead t-muted mt-3">{{ store.t.news.subtitle }}</p>
      </div>
      <PressCards class="mt-10 lg:mt-14" />
    </div>
  </section>
</template>

<style scoped>
/* Сразу после новостей на той же светлой полосе: второй верхний отступ не нужен */
.bg-tint + .press {
  padding-top: 0;
}
</style>
