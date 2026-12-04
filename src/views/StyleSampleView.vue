<script setup lang="ts">
// ВРЕМЕННО: образец стиля, два варианта из одних и тех же блоков. Удаляется на этапе 8.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import { getRecommendations } from '../data/recommendations'
import { getNews } from '../data/news'
import ScreenPlaceholder from '../components/ScreenPlaceholder.vue'

const store = useAppStore()
const route = useRoute()
const only = computed(() => String(route.query.v ?? ''))
const variants = computed(() => (['a', 'b'] as const).filter((v) => !only.value || only.value === v))

const letters = computed(() => getRecommendations(store.lang))
const lead = computed(() => letters.value.find((l) => l.fact) ?? letters.value[0])
const rest = computed(() => letters.value.filter((l) => l.id !== lead.value.id))
const news = computed(() => getNews(store.lang)[0])

const stats = computed(() => [
  { n: '92%', t: store.t.stats.item1 },
  { n: '3.4x', t: store.t.stats.item2 },
  { n: '48%', t: store.t.stats.item3 },
  { n: '24/7', t: store.t.stats.item4 },
])
// «…: данные → риск → очередь внимания → действие → результат.» - это настоящая последовательность
const chainIntro = computed(() => store.t.stats.description.split(':')[0])
const chain = computed(() =>
  (store.t.stats.description.split(':')[1] ?? '').replace(/\.$/, '').split('→').map((s) => s.trim()).filter(Boolean),
)
const states = ['', 'is-hover', 'is-active', 'is-focus', 'is-disabled']
const stateNames = ['обычная', 'наведение', 'нажатие', 'фокус', 'выключена']
</script>

<template>
  <main class="overflow-x-clip bg-white">
    <div v-for="v in variants" :key="v" :class="`style-${v}`">
      <!-- ───────── Первый экран ───────── -->
      <section class="wrap pb-[clamp(72px,10vw,128px)] pt-[clamp(40px,6vw,88px)]">
        <!-- Вариант А: текст слева, плоскость уходит за правый край экрана -->
        <div v-if="v === 'a'" class="items-center lg:grid lg:grid-cols-12 lg:gap-x-6">
          <div class="lg:col-span-5">
            <h1 class="t-display">{{ store.t.hero.subtitle }}</h1>
            <p class="t-lead t-muted mt-6">{{ store.t.hero.description }}</p>
            <div class="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button class="btn btn-primary">{{ store.t.hero.downloadApp }}</button>
              <button class="btn btn-secondary">{{ store.t.hero.requestDemo }}</button>
            </div>
            <p class="t-small t-muted mt-9">
              <span class="nums font-semibold text-ink">10 000+</span> {{ store.t.hero.patientsCount }}<br />
              <a href="#" class="link mt-2 inline-block">{{ store.t.recommendations.heroLink }}</a>
            </p>
          </div>
          <div class="mt-12 lg:col-span-7 lg:mt-0">
            <div class="plane hero-plane hero-plane-a">
              <ScreenPlaceholder class="hero-phone" kind="phone" label="Экран пациента: ответ на ежедневный опрос" size="390 × 844, 2x" />
              <span class="hero-link" aria-hidden="true" />
              <ScreenPlaceholder class="hero-desktop" kind="desktop" label="Экран врача: очередь внимания" size="1440 × 900, 2x">
                <span class="hero-row t-micro">Строка пациента в очереди</span>
              </ScreenPlaceholder>
            </div>
          </div>
        </div>

        <!-- Вариант Б: заголовок во всю ширину, плоскость внутри сетки, экраны выходят за её края -->
        <div v-else>
          <h1 class="t-display max-w-[16ch] lg:max-w-[18ch]">{{ store.t.hero.subtitle }}</h1>
          <div class="mt-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-6">
            <div class="lg:col-span-4 lg:pt-4">
              <p class="t-lead">{{ store.t.hero.description }}</p>
              <div class="mt-8 flex flex-col items-stretch gap-3 sm:flex-row lg:flex-col lg:items-start">
                <button class="btn btn-primary">{{ store.t.hero.downloadApp }}</button>
                <button class="btn btn-secondary">{{ store.t.hero.requestDemo }}</button>
              </div>
              <dl class="mt-10 border-t hairline pt-5">
                <dt class="nums text-[2rem] font-bold leading-none tracking-tight">10 000+</dt>
                <dd class="t-small t-muted mt-1">{{ store.t.hero.patientsCount }}</dd>
              </dl>
              <a href="#" class="link t-small mt-4 inline-block">{{ store.t.recommendations.heroLink }}</a>
            </div>
            <div class="mt-12 lg:col-span-8 lg:mt-0">
              <div class="plane hero-plane hero-plane-b">
                <ScreenPlaceholder class="hero-phone" kind="phone" label="Экран пациента: ответ на ежедневный опрос" size="390 × 844, 2x" />
                <span class="hero-link" aria-hidden="true" />
                <ScreenPlaceholder class="hero-desktop" kind="desktop" label="Экран врача: очередь внимания" size="1440 × 900, 2x">
                  <span class="hero-row t-micro">Строка пациента в очереди</span>
                </ScreenPlaceholder>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ───────── Эффект для программы: числа и цепочка ───────── -->
      <section class="wrap section">
        <!-- А: один ряд, число над подписью, цепочка строкой под числами -->
        <template v-if="v === 'a'">
          <div class="lg:grid lg:grid-cols-12 lg:gap-x-6">
            <h2 class="t-h2 lg:col-span-5">{{ store.t.stats.title }}</h2>
            <p class="t-lead t-muted mt-4 lg:col-span-6 lg:col-start-7 lg:mt-1">{{ chainIntro }}</p>
          </div>
          <!-- Одно число ведёт, три стоят колонкой справа: как главный показатель и сопутствующие -->
          <dl class="mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
            <div class="lg:col-span-6">
              <dt class="num-a num-a-lead nums">{{ stats[0].n }}</dt>
              <dd class="t-lead t-muted mt-4 max-w-[26ch]">{{ stats[0].t }}</dd>
            </div>
            <div class="mt-10 lg:col-span-6 lg:mt-0">
              <div v-for="s in stats.slice(1)" :key="s.n" class="grid grid-cols-[minmax(0,4fr)_minmax(0,6fr)] items-baseline gap-x-6 border-t hairline py-5 last:border-b">
                <dt class="num-a nums">{{ s.n }}</dt>
                <dd class="t-small t-muted">{{ s.t }}</dd>
              </div>
            </div>
          </dl>
          <ol class="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 lg:mt-20">
            <li v-for="(c, i) in chain" :key="c" class="flex items-center gap-3">
              <span class="t-h3">{{ c }}</span>
              <span v-if="i < chain.length - 1" class="h-px w-8 bg-ink/20 lg:w-16" aria-hidden="true" />
            </li>
          </ol>
        </template>

        <!-- Б: заголовок слева колонкой, числа 2×2 с подписью сбоку, цепочка пронумерована -->
        <div v-else class="lg:grid lg:grid-cols-12 lg:gap-x-6">
          <div class="lg:col-span-4">
            <h2 class="t-h2">{{ store.t.stats.title }}</h2>
            <p class="t-body t-muted mt-4">{{ chainIntro }}</p>
            <ol class="mt-8 border-t hairline">
              <li v-for="(c, i) in chain" :key="c" class="flex items-baseline gap-4 border-b hairline py-3">
                <span class="nums t-small w-5 text-ink/40">{{ i + 1 }}</span>
                <span class="text-[1.0625rem] font-semibold">{{ c }}</span>
              </li>
            </ol>
          </div>
          <dl class="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <div v-for="s in stats" :key="s.n" class="grid grid-cols-1 items-baseline gap-x-8 border-t hairline py-6 last:border-b sm:grid-cols-[minmax(0,5.5fr)_minmax(0,4.5fr)] lg:py-8">
              <dt class="num-b nums">{{ s.n }}</dt>
              <dd class="t-body t-muted mt-2 sm:mt-0">{{ s.t }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- ───────── Рекомендации «1 + 3» ───────── -->
      <section class="section" :class="v === 'a' ? 'bg-tint' : ''">
        <div class="wrap">
          <div class="lg:grid lg:grid-cols-12 lg:gap-x-6">
            <h2 class="t-h2 lg:col-span-6">{{ store.t.recommendations.title }}{{ store.t.recommendations.titleSpan }}</h2>
            <p class="t-lead t-muted mt-3 lg:col-span-5 lg:col-start-8 lg:mt-2">{{ store.t.recommendations.subtitle }}</p>
          </div>

          <div class="mt-10 lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-x-6">
            <!-- Главное письмо -->
            <article
              class="lg:col-span-7"
              :class="v === 'a' ? 'card flex flex-col gap-6 p-6 sm:flex-row sm:p-8' : 'plane p-6 sm:p-10 lg:order-2'"
            >
              <img
                v-if="v === 'a'"
                :src="lead.versions[0].thumb"
                :alt="`${store.t.recommendations.letter}: ${lead.org}`"
                width="480"
                height="660"
                class="w-[44%] max-w-[220px] shrink-0 self-start rounded-[6px] border hairline sm:w-[200px]"
              />
              <div class="flex min-w-0 flex-col">
                <p class="nums font-semibold" :class="v === 'a' ? 't-small text-primary' : 't-h3'">{{ lead.fact }}</p>
                <blockquote class="mt-4" :class="v === 'a' ? 't-body' : 'quote-b'">{{ lead.quote }}</blockquote>
                <div class="mt-auto flex items-end gap-5 pt-8">
                  <img
                    v-if="v === 'b'"
                    :src="lead.versions[0].thumb"
                    :alt="`${store.t.recommendations.letter}: ${lead.org}`"
                    width="480"
                    height="660"
                    class="w-[96px] shrink-0 rounded-[4px] border hairline"
                  />
                  <div>
                    <h3 class="font-semibold leading-snug">{{ lead.org }}</h3>
                    <p class="t-small t-muted nums mt-1">{{ lead.position }} {{ lead.signer }}, {{ lead.date }}</p>
                    <a href="#" class="link t-small mt-3 inline-block">{{ store.t.recommendations.read }}</a>
                  </div>
                </div>
              </div>
            </article>

            <!-- Три письма строками -->
            <ul class="mt-6 lg:col-span-5 lg:mt-0" :class="v === 'b' ? 'lg:order-1 lg:pr-6' : 'lg:pl-4'">
              <li v-for="l in rest" :key="l.id" class="border-t hairline py-5 last:border-b" :class="v === 'b' ? 'flex gap-4' : ''">
                <img v-if="v === 'b'" :src="l.versions[0].thumb" alt="" width="480" height="660" class="h-[76px] w-[55px] shrink-0 rounded-[3px] border hairline object-cover object-top" />
                <div>
                  <h3 class="font-semibold leading-snug">{{ l.org }}</h3>
                  <p class="t-small t-muted nums mt-1">{{ l.position }} {{ l.signer }}, {{ l.date }}</p>
                  <a href="#" class="link t-small mt-2 inline-block">{{ store.t.recommendations.read }}</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- ───────── Карточка новости и кнопки ───────── -->
      <section class="wrap section lg:grid lg:grid-cols-12 lg:gap-x-6">
        <div :class="v === 'a' ? 'lg:col-span-4' : 'lg:col-span-7'">
          <a href="#" class="group block" :class="v === 'a' ? '' : 'sm:grid sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:items-center sm:gap-6'">
            <span class="plane block overflow-hidden" :class="v === 'a' ? 'aspect-[16/10]' : 'aspect-[4/3] !rounded-card'">
              <img :src="news.image" :alt="news.title" class="h-full w-full object-cover" />
            </span>
            <span class="block" :class="v === 'a' ? 'mt-5' : 'mt-5 sm:mt-0'">
              <time class="t-small t-muted nums">{{ news.date }}</time>
              <span class="news-title mt-2 block">{{ news.title }}</span>
              <span v-if="v === 'a'" class="t-small t-muted mt-2 line-clamp-3 block">{{ news.excerpt }}</span>
            </span>
          </a>
        </div>

        <div class="mt-14 lg:mt-0" :class="v === 'a' ? 'lg:col-span-7 lg:col-start-6' : 'lg:col-span-4 lg:col-start-9'">
          <div v-for="kind in ['btn btn-primary', 'btn btn-secondary', 'link']" :key="kind" class="mb-6 flex flex-wrap items-end gap-x-4 gap-y-5">
            <div v-for="(st, i) in states" :key="st" class="flex flex-col items-start gap-2">
              <span class="t-micro text-ink/40">{{ stateNames[i] }}</span>
              <button v-if="kind !== 'link'" type="button" :class="[kind, st]" tabindex="-1">{{ store.t.blog.retry }}</button>
              <a v-else-if="st !== 'is-disabled'" href="#" :class="[kind, st]" tabindex="-1" class="rounded-[4px]">{{ store.t.recommendations.read }}</a>
            </div>
          </div>
        </div>
      </section>

      <hr v-if="variants.length > 1 && v === 'a'" class="border-t-8 border-ink" />
    </div>
  </main>
</template>

<style scoped>
/* Два характера типографики на одной шкале */
.style-a {
  --h-weight: 600;
  --h-track: -0.03em;
  --h-leading: 1.05;
  --display-size: clamp(2.125rem, 1.1rem + 3.6vw, 3.75rem);
  --btn-radius: 999px;
}
.style-b {
  --h-weight: 700;
  --h-track: -0.045em;
  --h-leading: 0.98;
  --display-size: clamp(2.5rem, 0.9rem + 6.2vw, 6rem);
  --btn-radius: 12px;
}
.num-a-lead {
  font-size: clamp(6rem, 2rem + 17vw, 15rem) !important;
  font-weight: 400 !important;
  letter-spacing: -0.06em !important;
  line-height: 0.8 !important;
}
.num-a {
  font-size: clamp(2.5rem, 1.6rem + 3vw, 4.5rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 0.95;
}
.num-b {
  font-size: clamp(4.25rem, 2rem + 9vw, 9.5rem);
  font-weight: 700;
  letter-spacing: -0.06em;
  line-height: 0.86;
}
.quote-b {
  font-size: clamp(1.25rem, 1rem + 1vw, 1.75rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}
.style-a .news-title {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
}
.style-b .news-title {
  font-size: clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.18;
}
.news-title {
  transition: color 160ms ease;
}
.group:hover .news-title {
  color: #1b59f8;
}

/* ── Плоскость первого экрана: сначала телефон, под ним экран врача ── */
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
  margin-top: 36px;
  margin-bottom: -44px; /* выходит за нижний край плоскости */
}
.hero-link {
  position: absolute;
  left: 50%;
  top: calc(28px + min(54%, 230px) * 844 / 390);
  width: 2px;
  height: 36px;
  background: #1b59f8;
  transform-origin: top;
  animation: link-grow 500ms 150ms ease-out both;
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
  animation: row-in 500ms 650ms ease-out both;
}

@media (min-width: 1024px) {
  .hero-plane {
    display: block;
    margin-bottom: 0;
  }
  /* А: плоскость уходит за правый край экрана, телефон свисает снизу слева */
  .hero-plane-a {
    padding: 56px 0 56px 236px;
    border-radius: 28px 0 0 28px;
    margin-right: calc(-1 * max(clamp(20px, 5vw, 48px), (100vw - 1200px - 2 * clamp(20px, 5vw, 48px)) / 2 + clamp(20px, 5vw, 48px)));
  }
  .hero-plane-a .hero-desktop {
    width: 600px;
    max-width: none;
    margin: 0;
  }
  .hero-plane-a .hero-phone {
    position: absolute;
    left: 32px;
    bottom: -48px;
    width: 176px;
  }
  .hero-plane-a .hero-link {
    left: 208px;
    top: 150px;
    width: 28px;
    height: 2px;
    transform-origin: left;
  }
  /* Б: плоскость в сетке, экран врача выступает сверху, телефон слева и снизу */
  .hero-plane-b {
    padding: 0 48px 64px 132px;
    margin-top: 40px;
  }
  .hero-plane-b .hero-desktop {
    width: 100%;
    margin: -40px 0 0;
    top: -40px;
  }
  .hero-plane-b .hero-phone {
    position: absolute;
    left: -36px;
    bottom: -40px;
    width: 190px;
  }
  .hero-plane-b .hero-link {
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
  to {
    transform: scale(1);
  }
}
@keyframes row-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
