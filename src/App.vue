<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { useAppStore } from './stores/appStore'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import DemoModal from './components/DemoModal.vue'
import FullScreenMenu from './components/FullScreenMenu.vue'

const route = useRoute()
const store = useAppStore()

const htmlLang = { RU: 'ru', KZ: 'kk', EN: 'en' } as const
useHead(() => ({ htmlAttrs: { lang: htmlLang[store.lang] } }))

const hideLayout = computed(() => route.meta.hideLayout === true)
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-ink">
    <AppHeader v-if="!hideLayout" />

    <main id="main" tabindex="-1" class="flex-1 outline-none" :class="{ 'pt-[var(--header-h)]': !hideLayout }">
      <!-- Контент страницы подставляется маршрутизатором -->
      <RouterView />
    </main>

    <AppFooter v-if="!hideLayout" />

    <!-- Глобальные оверлеи (живут вне маршрутов) -->
    <FullScreenMenu v-if="!hideLayout" />
    <DemoModal v-if="!hideLayout" />
  </div>
</template>
