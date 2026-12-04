<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import BaseDialog from './BaseDialog.vue'
import SiteLink from './SiteLink.vue'
import StoreBadges from './StoreBadges.vue'
import logoImg from '../assets/Logo.png'

const store = useAppStore()
const route = useRoute()

const links = computed(() => [
  { label: store.t.header.nav.platform, href: '/#platform' },
  { label: store.t.header.nav.features, href: '/#features' },
  { label: store.t.team.crumb, href: '/#team' },
  { label: store.t.blog.crumb, href: '/news' },
  { label: store.t.header.nav.faq, href: '/#faq' },
])

// Переход по ссылке закрывает меню
watch(() => route.fullPath, store.closeMobileMenu)

function requestDemo() {
  store.closeMobileMenu()
  store.openDemoModal()
}
</script>

<template>
  <!-- Меню для ширины до 1024 px: лист на весь экран, работает как диалог -->
  <BaseDialog :open="store.isMobileMenuOpen" :label="store.t.a11y.menu" sheet @close="store.closeMobileMenu">
    <div class="flex min-h-full flex-col">
      <div class="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-ink/10">
        <img :src="logoImg" alt="qMed AI" width="126" height="40" class="h-9 w-auto" />
        <button
          type="button"
          class="-mr-2 flex h-11 w-11 items-center justify-center rounded-[10px] transition-colors duration-150 hover:bg-tint active:bg-ink/10"
          :aria-label="store.t.a11y.close"
          @click="store.closeMobileMenu"
        >
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>
        </button>
      </div>

      <nav class="wrap pt-2">
        <SiteLink
          v-for="l in links"
          :key="l.href"
          :to="l.href"
          class="flex min-h-[60px] items-center border-b border-ink/10 text-[1.625rem] font-bold tracking-[-0.03em] transition-colors duration-150 hover:text-primary active:text-deep"
          @click="store.closeMobileMenu"
        >
          {{ l.label }}
        </SiteLink>
      </nav>

      <div class="wrap mt-8">
        <p class="font-semibold">
          {{ store.lang === 'KZ' ? 'Қосымшаны орнатыңыз' : store.lang === 'EN' ? 'Install the app' : 'Установите приложение' }}
        </p>
        <StoreBadges class="mt-3" />
        <div class="mt-8 flex flex-col items-start">
          <a href="tel:+77784882131" class="link nums flex min-h-[44px] items-center">+7 (778) 488-21-31</a>
          <a href="mailto:support@qmed.kz" class="link flex min-h-[44px] items-center">support@qmed.kz</a>
          <p class="t-small t-muted mt-2">{{ store.t.footer.address }}</p>
        </div>
      </div>

      <div class="wrap mt-auto pb-6 pt-8">
        <button type="button" class="btn btn-primary w-full" @click="requestDemo">{{ store.t.header.requestDemo }}</button>
      </div>
    </div>
  </BaseDialog>
</template>
