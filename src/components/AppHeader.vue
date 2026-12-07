<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useAppStore } from '../stores/appStore'
import type { Language } from '../locales/translations'
import SiteLink from './SiteLink.vue'
import { DOCTOR_PORTAL } from '../data/links'
import logoImg from '../assets/Logo.png'

const store = useAppStore()

const links = computed(() => [
  { label: store.t.header.nav.platform, href: '/#platform' },
  { label: store.t.header.nav.features, href: '/#features' },
  { label: store.t.team.crumb, href: '/#team' },
  { label: store.t.blog.crumb, href: '/news' },
  { label: store.t.header.nav.faq, href: '/#faq' },
])

const languages: { code: Language; label: string }[] = [
  { code: 'RU', label: 'Русский' },
  { code: 'KZ', label: 'Қазақша' },
  { code: 'EN', label: 'English' },
]
const isLangOpen = ref(false)
const langRef = ref<HTMLElement | null>(null)

function selectLang(code: Language) {
  store.setLang(code)
  isLangOpen.value = false
}
function onDocClick(e: MouseEvent) {
  if (langRef.value && !langRef.value.contains(e.target as Node)) isLangOpen.value = false
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') isLangOpen.value = false
}
onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})
onUnmounted(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-white">
    <!-- 1024–1279 px: отступы и шрифт компактнее, иначе с «Войти» и «Обсудить внедрение» строка не помещается -->
    <div class="wrap flex h-[var(--header-h)] items-center gap-6 lg:gap-2 xl:gap-6">
      <RouterLink to="/" class="-ml-1 flex h-11 shrink-0 items-center rounded-[8px] px-1">
        <img :src="logoImg" alt="qMed AI" width="126" height="40" class="h-9 w-auto lg:h-7 xl:h-10" />
      </RouterLink>

      <!-- Навигация: видна от 1024 px, ниже уходит в меню -->
      <nav class="hidden items-center lg:flex xl:ml-4" :aria-label="store.t.a11y.menu">
        <SiteLink v-for="l in links" :key="l.href" :to="l.href" class="nav-link">{{ l.label }}</SiteLink>
      </nav>

      <div class="ml-auto flex items-center gap-2 lg:gap-1.5 xl:gap-2">
        <div ref="langRef" class="relative">
          <button
            type="button"
            class="nav-link gap-1.5"
            :aria-expanded="isLangOpen"
            aria-haspopup="listbox"
            @click="isLangOpen = !isLangOpen"
          >
            {{ store.lang }}
            <svg class="h-3.5 w-3.5 transition-transform duration-150" :class="isLangOpen ? 'rotate-180' : ''" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
          </button>
          <div v-if="isLangOpen" role="listbox" class="absolute right-0 top-full mt-2 w-44 rounded-card border border-ink/10 bg-white p-1.5 shadow-layer">
            <button
              v-for="item in languages"
              :key="item.code"
              type="button"
              role="option"
              :aria-selected="store.lang === item.code"
              class="flex min-h-[44px] w-full items-center justify-between rounded-[10px] px-3 text-left text-[15px] transition-colors duration-150"
              :class="store.lang === item.code ? 'bg-tint font-semibold text-primary' : 'text-ink hover:bg-tint active:bg-ink/10'"
              @click="selectLang(item.code)"
            >
              {{ item.label }}<span class="t-micro text-ink/64">{{ item.code }}</span>
            </button>
          </div>
        </div>

        <!-- Вход в кабинет врача: второстепенная кнопка между языком и заявкой -->
        <a :href="DOCTOR_PORTAL" target="_blank" rel="noopener" class="btn btn-secondary hidden !min-h-[44px] !gap-1.5 !px-2.5 !text-[14px] lg:inline-flex xl:!px-4 xl:!text-[15px]">
          <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><path d="m10 17 5-5-5-5" /><path d="M15 12H3" /></svg>
          {{ store.t.header.login }}
        </a>
        <button type="button" class="btn btn-primary hidden !min-h-[44px] !px-3.5 !text-[14px] lg:inline-flex xl:!px-5 xl:!text-[15px]" @click="store.openDemoModal">
          {{ store.t.header.discuss }}
        </button>

        <button
          type="button"
          class="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-[10px] transition-colors duration-150 hover:bg-tint active:bg-ink/10 lg:hidden"
          :aria-label="store.t.a11y.menu"
          :aria-expanded="store.isMobileMenuOpen"
          @click="store.toggleMobileMenu"
        >
          <span class="block h-[2px] w-6 bg-ink" /><span class="block h-[2px] w-6 bg-ink" /><span class="block h-[2px] w-6 bg-ink" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav-link {
  @apply inline-flex min-h-[44px] items-center rounded-[10px] px-3 text-[15px] font-semibold text-ink lg:px-1.5 lg:text-[14px] lg:tracking-[-0.01em] xl:px-3 xl:text-[15px] xl:tracking-normal;
  transition: color 160ms ease, background-color 160ms ease;
}
.nav-link:hover {
  @apply text-primary;
}
.nav-link:active {
  @apply bg-tint text-deep;
}
</style>
