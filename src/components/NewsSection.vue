<script setup lang="ts">
import { useAppStore } from '../stores/appStore'
import PressCards from './PressCards.vue'

const store = useAppStore()
</script>

<template>
  <!-- «СМИ о qMed AI»: продолжает светлую полосу новостей -->
  <section id="press" class="bg-tint pb-[clamp(56px,8vw,96px)]">
    <div class="wrap lg:grid lg:grid-cols-12 lg:gap-x-6">
      <div class="lg:col-span-4">
        <h2 class="t-h2">{{ store.t.news.title }}qMed AI</h2>
        <p class="t-body t-muted mt-3">{{ store.t.news.subtitle }}</p>
      </div>
      <PressCards class="mt-8 lg:col-span-7 lg:col-start-6 lg:mt-0" />
    </div>
  </section>
</template>
