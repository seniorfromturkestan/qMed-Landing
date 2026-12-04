<script setup lang="ts">
// ВРЕМЕННАЯ страница: образец цвета, несколько вариантов из одних блоков. Удалить после выбора.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import { team } from '../data/team'
import { getRecommendations } from '../data/recommendations'
import minzdrav from '../assets/partners/minzdrav.webp'
import cardio from '../assets/partners/cardio-ass.webp'
import rphc from '../assets/partners/rphc.webp'
import kaznmu from '../assets/partners/kaznmu.webp'
import astanaHub from '../assets/partners/astana-hub.webp'

const store = useAppStore()
const route = useRoute()

const variants = [
  { key: 'c', label: 'В «Синие акценты»' },
  { key: 'd', label: 'Г «Синие секции»' },
  { key: 'e', label: 'Д «Синий и циан»' },
  { key: 'a', label: 'А «Мягкий»' },
  { key: 'b', label: 'Б «Яркий»' },
]
const v = computed(() => {
  const q = String(route.query.v ?? 'c')
  return variants.some((x) => x.key === q) ? q : 'c'
})

const partners = computed(() => [
  { name: store.t.hero.grants.healthMinistry, img: minzdrav },
  { name: store.t.hero.grants.cardioAssoc, img: cardio },
  { name: store.t.hero.grants.rphc, img: rphc },
  { name: store.t.hero.grants.asfendiyarov, img: kaznmu },
  { name: 'Astana Hub', img: astanaHub, wide: true },
])

// Тезисы: у каждого своя подложка и иконка
const tones = ['blue', 'cyan', 'lav', 'mint'] as const
const theses = computed(() =>
  store.t.marquee
    .split('•')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((text, i) => ({ text, tone: tones[i % 4], icon: i % 4 })),
)

const stats = computed(() => [
  { n: '92%', t: store.t.stats.item1, tone: 'blue' },
  { n: '3.4x', t: store.t.stats.item2, tone: 'cyan' },
  { n: '48%', t: store.t.stats.item3, tone: 'cyan' },
  { n: '24/7', t: store.t.stats.item4, tone: 'blue' },
])
const parts = computed(() => store.t.stats.description.split(':'))
const chain = computed(() => (parts.value[1] ?? '').replace(/\.\s*$/, '').split('→').map((s) => s.trim()).filter(Boolean))

const letters = computed(() => getRecommendations(store.lang))
const lead = computed(() => letters.value.find((l) => l.fact) ?? letters.value[0])
const rest = computed(() => letters.value.filter((l) => l !== lead.value))

const people = computed(() =>
  team.slice(0, 4).map((m, i) => ({
    id: m.id,
    photo: m.photo,
    name: store.lang === 'EN' ? m.name.en : m.name.local,
    role: m.role[store.lang],
    bio: m.bio?.[store.lang],
    tone: tones[i % 4],
  })),
)
const patients = computed(() => (store.lang === 'EN' ? '10,000' : '10 000'))
</script>

<template>
  <div class="cs" :class="`v-${v}`">
    <!-- Переключатель вариантов -->
    <div class="wrap flex flex-wrap items-center gap-2 border-b border-ink/10 py-3">
      <span class="t-small mr-1 font-semibold">Образец цвета:</span>
      <RouterLink
        v-for="x in variants"
        :key="x.key"
        :to="{ query: { v: x.key } }"
        class="btn !min-h-[40px] !px-4 !text-sm"
        :class="v === x.key ? 'btn-primary' : 'btn-secondary'"
      >{{ x.label }}</RouterLink>
    </div>

    <!-- 1. Первый экран -->
    <section class="hero">
      <div class="hero-top relative isolate overflow-hidden">
        <div class="shapes" aria-hidden="true">
          <span class="shape s1" />
          <span class="shape s2" />
          <span class="shape s3" />
        </div>
        <div class="wrap flex flex-col items-center py-[clamp(56px,9vw,112px)] text-center">
          <h1 class="hero-title">{{ store.t.hero.subtitle }}</h1>
          <p class="t-lead soft mx-auto mt-5 max-w-[54ch]">{{ store.t.hero.description }}</p>
          <div class="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <button type="button" class="btn btn-primary">{{ store.t.hero.downloadApp }}</button>
            <button type="button" class="btn btn-secondary">{{ store.t.hero.requestDemo }}</button>
          </div>
          <p class="t-small soft mt-8">
            <strong class="nums strong font-bold">{{ patients }}+</strong> {{ store.t.hero.patientsCount }}
            <span class="mx-3 opacity-40" aria-hidden="true">|</span>
            <span class="link">{{ store.t.recommendations.heroLink }}</span>
          </p>
        </div>
      </div>
      <div class="partners">
        <ul class="wrap grid grid-cols-2 gap-x-4 py-4 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between">
          <li v-for="p in partners" :key="p.name" class="flex min-h-[56px] items-center gap-3" :class="p.wide ? 'col-span-2 sm:col-span-1' : ''">
            <img :src="p.img" :alt="p.wide ? p.name : ''" class="w-auto object-contain" :class="p.wide ? 'h-12' : 'h-10'" />
            <span v-if="!p.wide" class="t-micro max-w-[18ch] text-left text-ink/70">{{ p.name }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- 2. Тезисы: каждый на своей плашке с иконкой -->
    <section class="wrap pt-[clamp(40px,6vw,72px)]">
      <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        <li v-for="(th, i) in theses" :key="th.text" class="thesis" :class="[`tone-${th.tone}`, `n-${i}`]">
          <span class="ico" aria-hidden="true">
            <svg v-if="th.icon === 0" viewBox="0 0 24 24"><rect x="6.5" y="2.75" width="11" height="18.5" rx="2.5" /><path d="m9.25 12 2 2 3.5-3.75" /></svg>
            <svg v-else-if="th.icon === 1" viewBox="0 0 24 24"><path d="M9 6.5h11M9 12h11M9 17.5h11" /><circle cx="4.5" cy="6.5" r="1.25" /><circle cx="4.5" cy="12" r="1.25" /><circle cx="4.5" cy="17.5" r="1.25" /></svg>
            <svg v-else-if="th.icon === 2" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.25 4.25 0 0 1 12 7.4 4.25 4.25 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /></svg>
            <svg v-else viewBox="0 0 24 24"><path d="M4 20h16M7 16.5V11M12 16.5V6.5M17 16.5v-8" /></svg>
          </span>
          <span class="text-[1.0625rem] font-semibold leading-snug">{{ th.text }}</span>
        </li>
      </ul>
    </section>

    <!-- 3. Числа и шаги -->
    <div class="stats-band mt-[clamp(56px,8vw,96px)]">
      <section class="wrap py-[clamp(56px,8vw,96px)]">
        <div class="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <div class="lg:col-span-5">
            <h2 class="t-h2">{{ store.t.stats.title }}</h2>
            <p class="t-body soft mt-4">{{ parts[0] }}</p>
            <!-- Шаги: цветные кружки с номерами, линия между ними -->
            <ol class="steps mt-8">
              <li v-for="(c, i) in chain" :key="c" class="step">
                <span class="dot nums" :class="i % 2 ? 'dot-cyan' : 'dot-blue'">{{ i + 1 }}</span>
                <span class="text-[1.0625rem] font-semibold">{{ c }}</span>
              </li>
            </ol>
          </div>
          <dl class="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7 lg:mt-0">
            <div v-for="(s, i) in stats" :key="s.n" class="tile" :class="[`tone-${s.tone}`, `n-${i}`]">
              <dt class="num nums">{{ s.n }}</dt>
              <dd class="t-body mt-3">{{ s.t }}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>

    <!-- 4. Рекомендации: главное письмо выделено, остальные на белом -->
    <section class="wrap section">
      <h2 class="t-h2">{{ store.t.recommendations.title }}{{ store.t.recommendations.titleSpan }}</h2>
      <div class="mt-10 lg:grid lg:grid-cols-12 lg:gap-x-6">
        <article v-if="lead" class="letter-lead p-6 sm:p-10 lg:order-2 lg:col-span-7">
          <p v-if="lead.fact" class="t-h3 nums">{{ lead.fact }}</p>
          <blockquote class="quote mt-4">{{ lead.quote }}</blockquote>
          <div class="mt-8 flex items-end gap-5">
            <img :src="lead.versions[0].thumb" alt="" width="480" height="660" class="w-[96px] shrink-0 rounded-[4px] border border-ink/10 bg-white" />
            <div class="min-w-0">
              <h3 class="font-semibold leading-snug">{{ lead.org }}</h3>
              <p class="t-small soft nums mt-1">{{ lead.position }} {{ lead.signer }}, {{ lead.date }}</p>
              <span class="link t-small mt-2 inline-block">{{ store.t.recommendations.read }}</span>
            </div>
          </div>
        </article>
        <ul class="mt-4 flex flex-col gap-3 lg:order-1 lg:col-span-5 lg:mt-0 lg:pr-2">
          <li v-for="r in rest" :key="r.id" class="flex gap-4 rounded-card border border-ink/10 bg-white p-4">
            <img :src="r.versions[0].thumb" alt="" width="480" height="660" class="h-[76px] w-[55px] shrink-0 rounded-[3px] border border-ink/10 object-cover object-top" />
            <div class="min-w-0">
              <h3 class="font-semibold leading-snug">{{ r.org }}</h3>
              <p class="t-small nums mt-1 text-ink/70">{{ r.position }} {{ r.signer }}, {{ r.date }}</p>
              <span class="link t-small mt-1 inline-block">{{ store.t.recommendations.read }}</span>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 5. Карточки команды -->
    <section class="wrap section !pt-0">
      <h2 class="t-h2">{{ store.t.team.title }}{{ store.t.team.titleSpan }}{{ store.t.team.titleEnd }}</h2>
      <ul class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(p, i) in people" :key="p.id" class="person" :class="[`tone-${p.tone}`, `n-${i}`]">
          <div class="aspect-[4/5] overflow-hidden rounded-[14px]">
            <img :src="p.photo" :alt="p.name" width="480" height="600" class="h-full w-full object-cover" />
          </div>
          <div class="px-2 pb-2 pt-4">
            <h3 class="text-[1.125rem] font-bold leading-tight tracking-[-0.015em]">{{ p.name }}</h3>
            <p class="t-small mt-1 font-semibold text-ink/70">{{ p.role }}</p>
            <p v-if="p.bio" class="t-small mt-2 text-ink/70">{{ p.bio }}</p>
          </div>
        </li>
      </ul>
    </section>

    <!-- 6. Призыв -->
    <section class="wrap section !pt-0">
      <div class="cta relative isolate overflow-hidden px-6 py-10 sm:px-10 md:px-14 md:py-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <span class="cta-shape" aria-hidden="true" />
        <h2 class="t-h2 lg:col-span-8">{{ store.t.contactBanner.title }}</h2>
        <div class="mt-8 lg:col-span-4 lg:mt-0 lg:text-right">
          <button type="button" class="btn cta-btn">{{ store.t.header.requestDemo }}</button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/*
 * Цвета логотипа: синий #1472FF и циан #06DFF2 (сняты с logo-qMed.png).
 * Для сплошных синих плоскостей - #1466F5: тот же синий логотипа, чуть глубже,
 * чтобы мелкий белый текст на нём проходил AA (4,9 : 1; на #1472FF было бы 4,3).
 * Кнопки и ссылки на белом - прежний #1B59F8. Циан как цвет текста - #076A96.
 */
.cs {
  --blue: #1466f5;
  --logo-blue: #1472ff;
  --logo-cyan: #06dff2;
  --cyan-ink: #076a96;
  --deep: #0b2d8a;
  --s-blue: #eef3ff;
  --s-cyan: #e7f9fc;
  --s-lav: #f2f0fe;
  --s-mint: #e9f8f3;
}
.soft {
  color: rgba(5, 7, 15, 0.7);
}
.strong {
  color: #05070f;
}
.tone-blue {
  background: var(--s-blue);
}
.tone-cyan {
  background: var(--s-cyan);
}
.tone-lav {
  background: var(--s-lav);
}
.tone-mint {
  background: var(--s-mint);
}

/* ── Общая раскладка ── */
.hero-title {
  max-width: 22ch;
  font-size: clamp(1.75rem, 0.983rem + 3.146vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.06;
  text-wrap: balance;
}
.shapes {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.shape {
  position: absolute;
  border-radius: 50%;
  display: none;
}
.partners {
  border-top: 1px solid rgba(5, 7, 15, 0.08);
  border-bottom: 1px solid rgba(5, 7, 15, 0.08);
  background: #fff;
}
.thesis {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border-radius: 16px;
}
@media (min-width: 1024px) {
  .thesis {
    flex-direction: column;
    align-items: flex-start;
    padding: 22px;
    min-height: 168px;
  }
}
.ico {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #fff;
  color: var(--blue);
}
.ico svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.step {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 0;
}
.step:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 17px;
  top: 44px;
  bottom: -8px;
  width: 2px;
  background: var(--s-cyan);
}
.dot {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 0.9375rem;
  font-weight: 700;
}
.dot-blue {
  background: var(--s-blue);
  color: #1b59f8;
}
.dot-cyan {
  background: var(--s-cyan);
  color: var(--cyan-ink);
}
.tile {
  padding: 24px;
  border-radius: 20px;
}
@media (min-width: 1024px) {
  .tile {
    padding: 28px;
  }
}
.tile dd {
  color: rgba(5, 7, 15, 0.7);
}
.num {
  font-size: clamp(3.5rem, 2.9rem + 1.6vw, 4.75rem);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 0.95;
  color: #1b59f8;
}
.tone-cyan .num {
  color: var(--cyan-ink);
}
.letter-lead {
  border-radius: 28px;
  background: var(--s-blue);
}
.quote {
  font-size: clamp(1.25rem, 1.05rem + 0.8vw, 1.625rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}
.person {
  padding: 8px;
  border-radius: 20px;
}
.cta {
  border-radius: 28px;
  color: #fff;
  background: var(--blue);
}
.cta-shape {
  display: none;
}
.cta-btn {
  background: #fff;
  color: #1b59f8;
}
.cta-btn:hover {
  background: #f4f7ff;
  color: #0b2d8a;
}

/* Синие плоскости с белым текстом: ссылки, вторичный текст и кнопки белые */
.on-blue,
.v-c .letter-lead,
.v-e .letter-lead,
.v-d .hero-top,
.v-d .stats-band {
  color: #fff;
}
.v-c .letter-lead .soft,
.v-e .letter-lead .soft,
.v-d .hero-top .soft,
.v-d .hero-top .strong,
.v-d .stats-band .soft {
  color: #fff;
}
.v-c .letter-lead .link,
.v-e .letter-lead .link,
.v-d .hero-top .link {
  color: #fff;
  text-decoration-color: rgba(255, 255, 255, 0.6);
}

/* ── В «Синие акценты»: белая страница, синий сплошными элементами ── */
.v-c .shape {
  display: block;
}
.v-c .s1 {
  width: clamp(200px, 30vw, 440px);
  height: clamp(200px, 30vw, 440px);
  right: calc(-0.5 * clamp(200px, 30vw, 440px));
  top: -8%;
  background: var(--blue);
}
.v-c .s2 {
  width: clamp(160px, 22vw, 320px);
  height: clamp(160px, 22vw, 320px);
  left: calc(-0.45 * clamp(160px, 22vw, 320px));
  bottom: -14%;
  background: var(--s-blue);
}
.v-c .s3 {
  display: none;
}
.v-c .thesis {
  background: var(--s-blue);
}
.v-c .ico {
  background: var(--blue);
  color: #fff;
}
.v-c .dot-blue,
.v-c .dot-cyan {
  background: var(--blue);
  color: #fff;
}
.v-c .step:not(:last-child)::after {
  background: #c9d9ff;
}
.v-c .tile {
  background: var(--s-blue);
}
.v-c .tile .num {
  color: #1b59f8;
}
.v-c .tile.n-0 {
  background: var(--blue);
}
.v-c .tile.n-0 .num,
.v-c .tile.n-0 dd {
  color: #fff;
}
.v-c .letter-lead {
  background: var(--blue);
}
.v-c .person {
  background: var(--s-blue);
}

/* ── Г «Синие секции»: синий первый экран и синяя полоса с числами ── */
.v-d .hero-top {
  background: var(--blue);
}
.v-d .shape {
  display: block;
}
.v-d .s1 {
  width: clamp(200px, 30vw, 440px);
  height: clamp(200px, 30vw, 440px);
  right: calc(-0.5 * clamp(200px, 30vw, 440px));
  top: -10%;
  background: #3a80ff;
}
.v-d .s2 {
  width: clamp(120px, 14vw, 200px);
  height: clamp(120px, 14vw, 200px);
  left: calc(-0.4 * clamp(120px, 14vw, 200px));
  bottom: 10%;
  background: var(--logo-cyan);
}
.v-d .s3 {
  display: none;
}
.v-d .hero-top .btn-primary {
  background: #fff;
  color: #1b59f8;
}
.v-d .hero-top .btn-secondary {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.7);
  color: #fff;
}
.v-d .hero-top :focus-visible,
.v-d .stats-band :focus-visible {
  outline-color: #fff;
  box-shadow: 0 0 0 4px var(--blue);
}
.v-d .thesis {
  background: var(--s-blue);
}
.v-d .ico {
  color: var(--blue);
}
.v-d .stats-band {
  background: var(--blue);
}
.v-d .dot-blue,
.v-d .dot-cyan {
  background: #fff;
  color: #1b59f8;
}
.v-d .step:not(:last-child)::after {
  background: rgba(255, 255, 255, 0.4);
}
.v-d .tile {
  background: #fff;
}
.v-d .letter-lead {
  background: var(--s-blue);
}
.v-d .person {
  background: var(--s-blue);
}

/* ── Д «Синий и циан»: два сплошных цвета логотипа, без градиентов ── */
.v-e .shape {
  display: block;
}
.v-e .s1 {
  width: clamp(200px, 30vw, 440px);
  height: clamp(200px, 30vw, 440px);
  right: calc(-0.5 * clamp(200px, 30vw, 440px));
  top: -8%;
  background: var(--blue);
}
.v-e .s2 {
  width: clamp(140px, 18vw, 260px);
  height: clamp(140px, 18vw, 260px);
  left: calc(-0.45 * clamp(140px, 18vw, 260px));
  bottom: -6%;
  background: var(--logo-cyan);
}
.v-e .s3 {
  display: block;
  width: 18px;
  height: 18px;
  left: 14%;
  top: 22%;
  background: var(--logo-cyan);
}
.v-e .n-0.thesis,
.v-e .n-2.thesis {
  background: var(--s-blue);
}
.v-e .n-1.thesis,
.v-e .n-3.thesis {
  background: var(--s-cyan);
}
.v-e .n-0 .ico,
.v-e .n-2 .ico {
  background: var(--blue);
  color: #fff;
}
.v-e .n-1 .ico,
.v-e .n-3 .ico {
  background: var(--logo-cyan);
  color: var(--deep);
}
.v-e .dot-blue {
  background: var(--blue);
  color: #fff;
}
.v-e .dot-cyan {
  background: var(--logo-cyan);
  color: var(--deep);
}
.v-e .tile.n-0 {
  background: var(--blue);
}
.v-e .tile.n-0 .num,
.v-e .tile.n-0 dd {
  color: #fff;
}
.v-e .tile.n-1 {
  background: var(--logo-cyan);
}
.v-e .tile.n-1 .num {
  color: var(--deep);
}
.v-e .tile.n-1 dd {
  color: #05070f;
}
.v-e .tile.n-2 {
  background: var(--s-cyan);
}
.v-e .tile.n-3 {
  background: var(--s-blue);
}
.v-e .letter-lead {
  background: var(--blue);
}
.v-e .n-0.person,
.v-e .n-2.person {
  background: var(--s-blue);
}
.v-e .n-1.person,
.v-e .n-3.person {
  background: var(--s-cyan);
}
.v-e .cta-shape {
  display: block;
  position: absolute;
  z-index: -1;
  right: -70px;
  top: -120px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: var(--logo-cyan);
}
@media (max-width: 1023px) {
  .v-e .cta-shape {
    width: 160px;
    height: 160px;
    right: -60px;
    top: -90px;
  }
}

/* На телефоне формы только по краям и не заходят под текст */
@media (max-width: 767px) {
  .v-c .s1,
  .v-d .s1,
  .v-e .s1 {
    width: 140px;
    height: 140px;
    right: -80px;
    top: -60px;
  }
  .v-c .s2,
  .v-d .s2,
  .v-e .s2 {
    width: 120px;
    height: 120px;
    left: -70px;
    bottom: -50px;
  }
  .v-e .s3 {
    display: none;
  }
}

/* ── А «Мягкий» и Б «Яркий» (прежние, с градиентами) ── */
.v-a .shape,
.v-b .shape {
  display: block;
  filter: blur(72px);
}
.v-a .s1,
.v-b .s1 {
  width: 46vw;
  height: 46vw;
  max-width: 620px;
  max-height: 620px;
  left: -12%;
  top: -18%;
  background: var(--logo-cyan);
  opacity: 0.16;
}
.v-a .s2,
.v-b .s2 {
  width: 42vw;
  height: 42vw;
  max-width: 560px;
  max-height: 560px;
  right: -10%;
  top: 6%;
  background: var(--logo-blue);
  opacity: 0.16;
}
.v-a .s3,
.v-b .s3 {
  width: 30vw;
  height: 30vw;
  max-width: 400px;
  max-height: 400px;
  left: 34%;
  bottom: -22%;
  background: #8f7bff;
  opacity: 0.1;
}
.v-b .s1,
.v-b .s2 {
  opacity: 0.34;
}
.v-b .s3 {
  opacity: 0.2;
}
.v-a .partners,
.v-b .partners {
  background: transparent;
}
.v-b {
  --s-blue: #dce7ff;
  --s-cyan: #cff4f9;
  --s-lav: #e5e0fd;
  --s-mint: #d4f2e8;
}
.v-a .letter-lead {
  background: linear-gradient(135deg, #e9f0ff 0%, #e1f8fb 100%);
}
.v-b .letter-lead {
  background: linear-gradient(135deg, #c7dbff 0%, #b8f0f7 100%);
}
.v-b .ico {
  background: #1b59f8;
  color: #fff;
}
.v-b .tone-cyan .ico,
.v-b .tone-mint .ico {
  background: #fff;
  color: var(--cyan-ink);
}
.v-b .dot-blue {
  background: #1b59f8;
  color: #fff;
}
.v-b .dot-cyan {
  background: var(--logo-cyan);
  color: #05070f;
}
.v-a .tile.tone-blue {
  background: var(--s-blue);
}
.v-b .cta {
  background: linear-gradient(120deg, #1b59f8 0%, #1472ff 55%, #06dff2 100%);
}
</style>
