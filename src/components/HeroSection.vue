<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useAppStore } from '../stores/appStore'
import SiteLink from './SiteLink.vue'
import CountUp from './CountUp.vue'
import HeroFlow from './HeroFlow.vue'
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

// Пятна плывут, только пока первый экран виден и вкладка активна
const top = ref<HTMLElement | null>(null)
// Прямоугольник текста: под ним живой фон высветлен
const textBox = ref<HTMLElement | null>(null)
// Живой фон (WebGL) запустился: CSS-пятна не нужны
const flowOn = ref(false)
const onScreen = ref(true)
const tabVisible = ref(true)
let io: IntersectionObserver | undefined
const onVisibility = () => (tabVisible.value = !document.hidden)
onMounted(() => {
  io = new IntersectionObserver(([e]) => (onScreen.value = e.isIntersecting))
  if (top.value) io.observe(top.value)
  document.addEventListener('visibilitychange', onVisibility)
  onVisibility()
})
onBeforeUnmount(() => {
  io?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})

function scrollToApp() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('patient-app')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <!-- Первый экран по центру; вместе с партнёрами помещается в окно 1280 × 800 -->
  <section class="hero flex flex-col bg-white">
    <div ref="top" class="relative isolate flex flex-1 flex-col overflow-hidden" :class="{ 'blobs-paused': !onScreen || !tabVisible }">
      <!-- Мягкие пятна из цветов логотипа по углам; медленно плывут (только transform), центр с текстом свободен -->
      <HeroFlow :text-el="textBox" @ready="flowOn = $event" />
      <div v-if="!flowOn" class="blobs" aria-hidden="true">
        <span class="blob b1" />
        <span class="blob b2" />
        <span class="blob b3" />
        <span class="blob b4" />
      </div>
      <!-- Внизу фон плавно уходит в белый: нет прямой линии над полосой партнёров -->
      <div class="fade-bottom" aria-hidden="true" />
    <div class="wrap flex flex-1 flex-col items-center justify-center py-[clamp(40px,6vh,72px)] text-center">
      <div ref="textBox" class="flex w-full flex-col items-center">
      <!-- При загрузке: заголовок, затем описание, кнопки и строка доверия с шагом 100 мс -->
      <h1 v-reveal class="hero-title">{{ store.t.hero.subtitle }}</h1>
      <p v-reveal="100" class="t-lead hero-lead mx-auto mt-5 max-w-[54ch] [text-wrap:pretty] lg:mt-6">{{ store.t.hero.description }}</p>

      <div v-reveal="200" class="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
        <button type="button" class="btn btn-primary" @click="scrollToApp">{{ store.t.hero.downloadApp }}</button>
        <button type="button" class="btn btn-secondary" @click="store.openDemoModal">{{ store.t.header.discuss }}</button>
      </div>

      <!-- Строка доверия -->
      <ul v-reveal="300" class="trust mt-8 flex flex-col items-center gap-y-1 sm:flex-row sm:gap-x-0 lg:mt-10">
        <li class="t-small flex min-h-[44px] items-center gap-1.5 text-ink/70">
          <strong class="font-bold text-ink"><CountUp :value="`${patients}+`" :delay="300" /></strong>
          <span>{{ store.t.hero.patientsCount }}</span>
        </li>
        <li class="trust-sep hidden sm:block" aria-hidden="true" />
        <li>
          <SiteLink to="/#recommendations" class="link t-small inline-flex min-h-[44px] items-center">{{ store.t.recommendations.heroLink }}</SiteLink>
        </li>
      </ul>
      </div>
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
/*
 * Пятна: синий и циан логотипа, светло-голубой, бледно-лавандовый. Полупрозрачные, размыты один раз
 * (filter не анимируется), плывут только через transform, у каждого свой цикл 18–30 с.
 * Стоят по углам: заголовок и описание лежат на почти белом фоне (контраст проверен).
 */
.blobs {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(56px);
  will-change: transform;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}
.blobs-paused .blob {
  animation-play-state: paused;
}
.b1 {
  animation-name: drift-a;
  animation-duration: 22s;
  width: clamp(260px, 32vw, 500px);
  aspect-ratio: 1;
  right: -14%;
  top: -24%;
  background: #1472ff;
  opacity: 0.3;
}
.b2 {
  animation-name: drift-b;
  animation-duration: 26s;
  width: clamp(220px, 26vw, 400px);
  aspect-ratio: 1;
  left: -12%;
  top: -10%;
  background: #06dff2;
  opacity: 0.28;
}
.b3 {
  animation-name: drift-c;
  animation-duration: 18s;
  width: clamp(200px, 24vw, 360px);
  aspect-ratio: 1;
  right: -6%;
  bottom: -26%;
  background: #9cc3ff;
  opacity: 0.5;
}
.b4 {
  animation-name: drift-d;
  animation-duration: 30s;
  width: clamp(200px, 24vw, 360px);
  aspect-ratio: 1;
  left: -8%;
  bottom: -30%;
  background: #cfc6ff;
  opacity: 0.55;
}
@keyframes drift-a {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-48px, 36px) scale(1.06); }
  66% { transform: translate(-16px, 72px) scale(0.96); }
}
@keyframes drift-b {
  0%, 100% { transform: translate(0, 0) scale(1); }
  30% { transform: translate(40px, 28px) scale(0.95); }
  70% { transform: translate(64px, -12px) scale(1.05); }
}
@keyframes drift-c {
  0%, 100% { transform: translate(0, 0) scale(1); }
  40% { transform: translate(-36px, -40px) scale(1.07); }
  75% { transform: translate(-60px, -8px) scale(0.97); }
}
@keyframes drift-d {
  0%, 100% { transform: translate(0, 0) scale(1); }
  35% { transform: translate(44px, -32px) scale(1.04); }
  70% { transform: translate(12px, -56px) scale(0.95); }
}
/* Телефон: два пятна поменьше, только по верхним углам */
@media (max-width: 767px) {
  .b3,
  .b4 {
    display: none;
  }
  .b1 {
    width: 220px;
    right: -30%;
    top: -12%;
    opacity: 0.24;
  }
  .b2 {
    width: 180px;
    left: -28%;
    top: 30%;
    opacity: 0.22;
  }
}
/* Reduced motion: пятна стоят */
@media (prefers-reduced-motion: reduce) {
  .blob {
    animation: none;
  }
}
.fade-bottom {
  position: absolute;
  inset: auto 0 0;
  height: 140px;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(to bottom, rgb(255 255 255 / 0), #fff);
}
.hero-lead {
  color: rgba(5, 7, 15, 0.7);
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
