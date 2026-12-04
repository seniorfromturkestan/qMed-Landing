<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import { team } from '../data/team'

const store = useAppStore()
const t = computed(() => store.t.team)

const people = computed(() =>
  team.map((m) => ({
    id: m.id,
    photo: m.photo,
    name: store.lang === 'EN' ? m.name.en : m.name.local,
    role: m.role[store.lang],
    bio: m.bio?.[store.lang],
  })),
)
// Первая группа: те, у кого есть биография. Она видна всегда, без наведения
const leads = computed(() => people.value.filter((p) => p.bio))
const others = computed(() => people.value.filter((p) => !p.bio))
</script>

<template>
  <section id="team" class="section overflow-x-clip">
    <div class="wrap">
      <div class="lg:grid lg:grid-cols-12 lg:gap-x-6">
        <h2 class="t-h2 lg:col-span-6">{{ t.title }}{{ t.titleSpan }}{{ t.titleEnd }}</h2>
        <p class="t-lead t-muted mt-3 lg:col-span-5 lg:col-start-8 lg:mt-2">{{ t.subtitle }}</p>
      </div>

      <!-- До 640 px: лента с привязкой, листается пальцем. Дальше сетка -->
      <ul class="leads scrollbar-none mt-10 lg:mt-14">
        <li v-for="p in leads" :key="p.id" class="lead">
          <div class="plane aspect-[4/5] overflow-hidden">
            <img :src="p.photo" :alt="p.name" width="480" height="600" loading="lazy" class="h-full w-full object-cover" />
          </div>
          <h3 class="t-h3 mt-4">{{ p.name }}</h3>
          <p class="t-small mt-1 font-semibold text-ink/64">{{ p.role }}</p>
          <p class="t-small t-muted mt-2 max-w-[36ch]">{{ p.bio }}</p>
        </li>
      </ul>

      <ul class="mt-12 grid grid-cols-1 gap-x-6 border-t border-ink/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:border-t-0">
        <li v-for="p in others" :key="p.id" class="flex items-center gap-3 border-b border-ink/10 py-3 lg:border-b-0 lg:border-t">
          <img :src="p.photo" :alt="p.name" width="480" height="600" loading="lazy" class="h-14 w-14 shrink-0 rounded-full bg-tint object-cover object-top" />
          <div class="min-w-0">
            <h3 class="text-[15px] font-semibold leading-snug">{{ p.name }}</h3>
            <p class="t-micro !font-normal text-ink/64">{{ p.role }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.leads {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  margin-inline: calc(-1 * clamp(20px, 5vw, 48px));
  padding-inline: clamp(20px, 5vw, 48px);
  scroll-padding-inline: clamp(20px, 5vw, 48px);
}
.lead {
  flex: 0 0 72%;
  max-width: 300px;
  scroll-snap-align: start;
}
@media (min-width: 640px) {
  .leads {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 40px 24px;
    overflow: visible;
    margin-inline: 0;
    padding-inline: 0;
  }
  .lead {
    max-width: none;
  }
}
@media (min-width: 1024px) {
  .leads {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  /* Асимметрия: первые двое крупнее, остальные четверо в ряд */
  .lead {
    grid-column: span 3;
  }
  .lead:nth-child(-n + 2) {
    grid-column: span 6;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 24px;
    align-items: end;
  }
  .lead:nth-child(-n + 2) > .plane {
    grid-row: span 4;
  }
}
</style>
