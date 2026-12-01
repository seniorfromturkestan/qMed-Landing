<script setup lang="ts">
import { useAppStore } from '../stores/appStore'
import PressCards from './PressCards.vue'

const store = useAppStore()
</script>

<template>
  <section class="relative overflow-hidden bg-white">


    <div class="relative z-10 max-w-[1200px] mx-auto px-5 py-20">
      <!-- Шапка -->
      <div v-reveal class="reveal text-center">
        <h2 class="text-3xl md:text-5xl font-bold mb-4">
          {{ store.t.news.title }}<span class="text-primary">qMed AI</span>
        </h2>
        <p class="text-black/50">
          {{ store.t.news.subtitle }}
        </p>
      </div>

      <!-- Слайдер на мобиле / Сетка на десктопе -->
      <div class="mt-12">
        <PressCards />
      </div>
    </div>
  </section>
</template>
