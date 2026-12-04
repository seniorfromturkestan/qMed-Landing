<script setup lang="ts">
import { useAppStore } from '../stores/appStore'
import appStore from '../assets/badges/app-store.svg'
import googlePlay from '../assets/badges/google-play.svg'
import appGallery from '../assets/badges/app-gallery.png'

const store = useAppStore()

const stores = [
  { name: 'App Store', href: 'https://apps.apple.com/kz/app/qmed-ai/id6760441163', img: appStore },
  { name: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.qmed.patient', img: googlePlay },
  { name: 'AppGallery', href: 'https://appgallery.huawei.com/app/C117401695', img: appGallery },
]
</script>

<template>
  <!-- Значки магазинов приложений: высота 48 px, зона нажатия не меньше 44 px -->
  <div class="flex flex-wrap items-center gap-3">
    <a
      v-for="s in stores"
      :key="s.name"
      :href="s.href"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="store.t.a11y.download + s.name"
      class="inline-flex rounded-[10px] transition-opacity duration-150 hover:opacity-80 active:opacity-70"
    >
      <img :src="s.img" :alt="s.name" width="160" height="48" class="h-12 w-auto" />
    </a>
  </div>
</template>
