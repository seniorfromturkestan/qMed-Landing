<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '../stores/appStore'
import BaseDialog from './BaseDialog.vue'
import cover from '../assets/promo-cover.webp'

const store = useAppStore()
const open = ref(false)
</script>

<template>
  <section class="wrap pb-[clamp(56px,8vw,96px)]">
    <div class="grid-12 items-end gap-y-6">
      <h2 class="t-h2 col-span-4 md:col-span-3">{{ store.t.promo.title }}</h2>
      <!-- Обложка-кнопка. Плеер YouTube подключается только после нажатия -->
      <button
        type="button"
        class="promo plane group relative col-span-4 block aspect-video overflow-hidden md:col-span-9"
        :aria-label="store.t.promo.watchButton"
        @click="open = true"
      >
        <img :src="cover" alt="" width="1280" height="720" loading="lazy" class="h-full w-full object-cover" />
        <span class="promo-play absolute bottom-5 left-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white md:bottom-8 md:left-8 md:h-20 md:w-20">
          <svg class="ml-1 h-6 w-6 md:h-7 md:w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </button>
    </div>

    <BaseDialog :open="open" :label="store.t.promo.title" @close="open = false">
      <div class="relative w-[min(100vw,1100px)] bg-ink sm:overflow-hidden sm:rounded-card">
        <iframe
          class="aspect-video w-full"
          src="https://www.youtube-nocookie.com/embed/54FANsK6Lww?autoplay=1&rel=0"
          :title="store.t.promo.title"
          allow="autoplay; encrypted-media; picture-in-picture; web-share"
          allowfullscreen
        />
        <button type="button" class="btn btn-inverse absolute right-3 top-3 !min-h-[44px] !px-4" :aria-label="store.t.a11y.close" @click="open = false">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>
        </button>
      </div>
    </BaseDialog>
  </section>
</template>

<style scoped>
.promo-play {
  transition: background-color 160ms ease, transform 160ms ease;
}
.promo:hover .promo-play {
  background-color: #0b2d8a;
}
.promo:active .promo-play {
  background-color: #05070f;
  transform: scale(0.96);
}
</style>
