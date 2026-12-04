<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import SiteLink from './SiteLink.vue'
import ScreenPlaceholder from './ScreenPlaceholder.vue'
import minzdrav from '../assets/partners/minzdrav.webp'
import cardio from '../assets/partners/cardio-ass.webp'
import rphc from '../assets/partners/rphc.webp'
import kaznmu from '../assets/partners/kaznmu.webp'
import astanaHub from '../assets/partners/astana-hub.webp'

const store = useAppStore()

const partners = computed(() => [
  { name: store.t.hero.grants.healthMinistry, href: 'https://www.gov.kz/memleket/entities/dsm', img: minzdrav },
  { name: store.t.hero.grants.cardioAssoc, href: 'https://cardio-assoc.kz/', img: cardio },
  { name: store.t.hero.grants.rphc, href: 'https://pmsp-almaly.kz/', img: rphc },
  { name: store.t.hero.grants.asfendiyarov, href: 'https://kaznmu.edu.kz', img: kaznmu },
  { name: 'Astana Hub', href: 'https://astanahub.com', img: astanaHub, wide: true },
])

function scrollToApp() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('patient-app')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <section class="overflow-x-clip bg-white">
    <div class="wrap pb-[clamp(72px,9vw,120px)] pt-[clamp(36px,5vw,72px)]">
      <h1 class="t-display max-w-[16ch] lg:max-w-[18ch]">{{ store.t.hero.subtitle }}</h1>

      <div class="mt-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-6">
        <div class="lg:col-span-4 lg:pt-4">
          <p class="t-lead">{{ store.t.hero.description }}</p>
          <div class="mt-8 flex flex-col items-stretch gap-3 sm:flex-row lg:flex-col lg:items-start">
            <button type="button" class="btn btn-primary" @click="scrollToApp">{{ store.t.hero.downloadApp }}</button>
            <button type="button" class="btn btn-secondary" @click="store.openDemoModal">{{ store.t.hero.requestDemo }}</button>
          </div>
          <dl class="mt-10 border-t border-ink/10 pt-5">
            <dt class="nums text-[2rem] font-bold leading-none tracking-tight">{{ (10000).toLocaleString(store.lang === 'KZ' ? 'kk-KZ' : store.lang === 'EN' ? 'en-US' : 'ru-RU') }}+</dt>
            <dd class="t-small t-muted mt-1">{{ store.t.hero.patientsCount }}</dd>
          </dl>
          <SiteLink to="/#recommendations" class="link t-small mt-3 inline-flex min-h-[44px] items-center">{{ store.t.recommendations.heroLink }}</SiteLink>
        </div>

        <!-- Единственный смелый момент: два экрана на плоскости, связь проигрывается один раз -->
        <div class="mt-12 lg:col-span-8 lg:mt-0">
          <div class="plane hero-plane">
            <ScreenPlaceholder class="hero-phone" kind="phone" label="Экран пациента: ответ на ежедневный опрос" size="390 × 844, 2x" />
            <span class="hero-link" aria-hidden="true" />
            <ScreenPlaceholder class="hero-desktop" kind="desktop" label="Экран врача: очередь внимания" size="1440 × 900, 2x">
              <span class="hero-row t-micro">Строка пациента в очереди</span>
            </ScreenPlaceholder>
          </div>
        </div>
      </div>
    </div>

    <!-- Партнёры -->
    <div class="bg-tint">
      <ul class="wrap grid grid-cols-2 gap-x-4 gap-y-1 py-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6 lg:py-8">
        <li v-for="p in partners" :key="p.href" :class="p.wide ? 'col-span-2 sm:col-span-1' : ''">
          <a :href="p.href" target="_blank" rel="noopener noreferrer" class="flex min-h-[56px] items-center gap-3 rounded-[10px] transition-opacity duration-150 hover:opacity-70 active:opacity-50">
            <img :src="p.img" :alt="p.wide ? p.name : ''" loading="lazy" class="w-auto shrink-0 object-contain" :class="p.wide ? 'h-12' : 'h-10'" />
            <span v-if="!p.wide" class="t-micro max-w-[18ch] !font-semibold text-ink/64">{{ p.name }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* До 1024 px: сначала экран пациента, под ним экран врача */
.hero-plane {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28px 20px 0;
  margin-bottom: 44px;
}
.hero-phone {
  width: 54%;
  max-width: 230px;
  z-index: 2;
}
.hero-desktop {
  width: 100%;
  max-width: 560px;
  margin-top: 36px;
  margin-bottom: -44px;
}
.hero-link {
  position: absolute;
  left: 50%;
  top: calc(28px + min(54%, 230px) * 844 / 390);
  width: 2px;
  height: 36px;
  background: #1b59f8;
  transform-origin: top;
  animation: link-grow 500ms 200ms ease-out both;
}
.hero-row {
  position: absolute;
  left: 8%;
  right: 8%;
  top: 14%;
  display: flex;
  align-items: center;
  height: 15%;
  min-height: 34px;
  padding-inline: 14px;
  border-radius: 8px;
  background: #1b59f8;
  color: #fff;
  animation: row-in 500ms 700ms ease-out both;
}
@media (min-width: 1024px) {
  .hero-plane {
    display: block;
    padding: 0 48px 64px 132px;
    margin: 40px 0 0;
  }
  .hero-desktop {
    max-width: none;
    margin: 0;
    top: -40px;
  }
  .hero-phone {
    position: absolute;
    left: -36px;
    bottom: -40px;
    width: 190px;
  }
  .hero-link {
    left: 154px;
    top: 80px;
    width: 30px;
    height: 2px;
    transform-origin: left;
  }
}
@keyframes link-grow {
  from {
    transform: scale(0);
  }
}
@keyframes row-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
</style>
