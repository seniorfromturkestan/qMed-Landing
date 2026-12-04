<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'

const store = useAppStore()
// Тезисы из прежней бегущей строки: каждый на своей плашке с иконкой (порядок иконок = порядок тезисов)
const items = computed(() => store.t.marquee.split('•').map((s) => s.trim()).filter(Boolean))
</script>

<template>
  <section class="wrap pt-[clamp(40px,6vw,72px)]">
    <ul v-reveal.group class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      <li v-for="(item, i) in items" :key="item" class="thesis">
        <span class="ico" aria-hidden="true">
          <!-- самоконтроль: телефон с галочкой -->
          <svg v-if="i % 4 === 0" viewBox="0 0 24 24"><rect x="6.5" y="2.75" width="11" height="18.5" rx="2.5" /><path d="m9.25 12 2 2 3.5-3.75" /></svg>
          <!-- сигналы риска и очередь: список -->
          <svg v-else-if="i % 4 === 1" viewBox="0 0 24 24"><path d="M9 6.5h11M9 12h11M9 17.5h11" /><circle cx="4.5" cy="6.5" r="1.25" /><circle cx="4.5" cy="12" r="1.25" /><circle cx="4.5" cy="17.5" r="1.25" /></svg>
          <!-- ЗОЖ-кабинеты: сердце -->
          <svg v-else-if="i % 4 === 2" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.25 4.25 0 0 1 12 7.4 4.25 4.25 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /></svg>
          <!-- аналитика: столбцы -->
          <svg v-else viewBox="0 0 24 24"><path d="M4 20h16M7 16.5V11M12 16.5V6.5M17 16.5v-8" /></svg>
        </span>
        <span class="text-[1.0625rem] font-semibold leading-snug">{{ item }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.thesis {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border-radius: 16px;
  background: #eef3ff;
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
  background: #1466f5;
  color: #fff;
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
</style>
