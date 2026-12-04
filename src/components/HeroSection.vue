<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import SiteLink from './SiteLink.vue'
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

// В русском и казахском разряды через неразрывный пробел, в английском через запятую
const patients = computed(() => (store.lang === 'EN' ? '10,000' : '10\u00a0000'))

function scrollToApp() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('patient-app')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <!-- Первый экран по центру; вместе с партнёрами помещается в окно 1280 × 800 -->
  <section class="hero flex flex-col bg-white">
    <div class="relative isolate flex flex-1 flex-col overflow-hidden">
      <!-- Крупные плоскости из синего логотипа по краям, под текст не заходят. Ничего не движется -->
      <span class="shape shape-blue" aria-hidden="true" />
      <span class="shape shape-pale" aria-hidden="true" />
    <div class="wrap flex flex-1 flex-col items-center justify-center py-[clamp(40px,6vh,72px)] text-center">
      <h1 class="hero-title">{{ store.t.hero.subtitle }}</h1>
      <p class="t-lead t-muted mx-auto mt-5 max-w-[54ch] [text-wrap:pretty] lg:mt-6">{{ store.t.hero.description }}</p>

      <div class="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
        <button type="button" class="btn btn-primary" @click="scrollToApp">{{ store.t.hero.downloadApp }}</button>
        <button type="button" class="btn btn-secondary" @click="store.openDemoModal">{{ store.t.hero.requestDemo }}</button>
      </div>

      <!-- Строка доверия -->
      <ul class="trust mt-8 flex flex-col items-center gap-y-1 sm:flex-row sm:gap-x-0 lg:mt-10">
        <li class="t-small flex min-h-[44px] items-center gap-1.5 text-ink/64">
          <strong class="nums font-bold text-ink">{{ patients }}+</strong>
          <span>{{ store.t.hero.patientsCount }}</span>
        </li>
        <li class="trust-sep hidden sm:block" aria-hidden="true" />
        <li>
          <SiteLink to="/#recommendations" class="link t-small inline-flex min-h-[44px] items-center">{{ store.t.recommendations.heroLink }}</SiteLink>
        </li>
      </ul>
    </div>
    </div>

    <!-- Партнёры: сразу под строкой доверия -->
    <div class="border-y border-ink/10 bg-white">
      <ul class="wrap grid grid-cols-2 gap-x-4 py-4 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:gap-x-8 lg:py-5">
        <li v-for="p in partners" :key="p.href" :class="p.wide ? 'col-span-2 sm:col-span-1' : ''">
          <a :href="p.href" target="_blank" rel="noopener noreferrer" class="partner flex min-h-[56px] items-center gap-3 rounded-[10px]">
            <img :src="p.img" :alt="p.wide ? p.name : ''" loading="lazy" class="w-auto shrink-0 object-contain" :class="p.wide ? 'h-12 lg:h-14' : 'h-10'" />
            <span v-if="!p.wide" class="t-micro max-w-[18ch] text-left !font-semibold text-ink/64">{{ p.name }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Синий круг заходит из правого верхнего угла, бледный - из левого нижнего */
.shape {
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  pointer-events: none;
}
.shape-blue {
  --d: clamp(200px, 30vw, 440px);
  width: var(--d);
  height: var(--d);
  right: calc(-0.5 * var(--d));
  top: -8%;
  background: #1466f5;
}
.shape-pale {
  --d: clamp(160px, 22vw, 320px);
  width: var(--d);
  height: var(--d);
  left: calc(-0.45 * var(--d));
  bottom: -14%;
  background: #eef3ff;
}
/* На телефоне только уголки, чтобы не попасть под заголовок */
@media (max-width: 767px) {
  .shape-blue {
    --d: 140px;
    right: -80px;
    top: -60px;
  }
  .shape-pale {
    --d: 120px;
    left: -70px;
    bottom: -50px;
  }
}
/* От 1024 px: окно минус шапка. Уже - по содержимому, иначе на планшете пустота */
@media (min-width: 1024px) {
  .hero {
    min-height: calc(100svh - var(--header-h));
  }
}
/*
 * 28 px на телефоне, 56 px от 1280. На десктопе русский в три строки.
 * На телефоне три строки выходят только при 24–26 px, поэтому здесь четыре (см. отчёт)
 */
.hero-title {
  max-width: 22ch;
  font-size: clamp(1.75rem, 0.983rem + 3.146vw, 3.5rem);
  font-weight: var(--h-weight);
  letter-spacing: -0.035em;
  line-height: 1.06;
  text-wrap: balance;
}
.trust-sep {
  width: 1px;
  height: 20px;
  margin-inline: 20px;
  background: rgba(5, 7, 15, 0.16);
}
.partner {
  transition: opacity 160ms ease;
}
.partner:hover {
  opacity: 0.7;
}
.partner:active {
  opacity: 0.5;
}
</style>
