<script setup lang="ts">
// Блоки продукта. Ролики временно возвращены до экранов от дизайнера:
// без автозапуска, с обложкой, файл грузится только после нажатия.
import { nextTick, ref } from 'vue'
import { useAppStore } from '../stores/appStore'
import StoreBadges from './StoreBadges.vue'
import platform1 from '../assets/my-platform-1.mp4'
import platformVideo from '../assets/desktop-video.mp4'
import myapp2 from '../assets/my-app-2.mp4'
import myapp1 from '../assets/my-app-1.mp4'
import doctorPoster from '../assets/my-platform-1-poster.webp'
import patientPoster from '../assets/my-app-2-poster.webp'

const store = useAppStore()

/** Два ролика подряд в одном плеере: после первого включается второй */
function usePlaylist(list: string[]) {
  const index = ref(0)
  const el = ref<HTMLVideoElement | null>(null)
  function onEnded() {
    index.value = (index.value + 1) % list.length
    // Второй ролик запускаем сами, после него останавливаемся на обложке первого
    if (index.value !== 0) nextTick(() => el.value?.play().catch(() => {}))
  }
  const setEl = (e: unknown) => (el.value = e as HTMLVideoElement | null)
  return { index, setEl, onEnded, list }
}
const doctor = usePlaylist([platform1, platformVideo])
const patient = usePlaylist([myapp2, myapp1])
</script>

<template>
  <section id="features" class="section bg-tint">
    <div class="wrap flex flex-col gap-[clamp(64px,9vw,120px)]">
      <!-- Платформа для врача: текст узкой колонкой, экран широкий -->
      <div id="platform" class="grid-12 items-center gap-y-8">
        <div class="col-span-4 md:col-span-4">
          <h2 class="t-h2">{{ store.t.products.doctorTitle }}{{ store.t.products.doctorSpan }}</h2>
          <p class="t-body t-muted mt-5">{{ store.t.products.doctorText }}</p>
          <button type="button" class="btn btn-primary mt-8" @click="store.openDemoModal">{{ store.t.products.doctorBtn }}</button>
        </div>
        <div class="col-span-4 md:col-span-8">
          <video
            :ref="doctor.setEl"
            class="aspect-video w-full rounded-card bg-ink object-cover"
            :src="doctor.list[doctor.index.value]"
            :poster="doctorPoster"
            :aria-label="store.t.products.doctorTitle + store.t.products.doctorSpan"
            controls
            muted
            playsinline
            preload="none"
            @ended="doctor.onEnded"
          />
        </div>
      </div>

      <!-- Приложение для пациента: зеркально, экран слева -->
      <div id="patient-app" class="grid-12 items-center gap-y-8">
        <div class="order-2 col-span-4 flex justify-center md:order-1 md:col-span-5 md:justify-start md:pl-[8%]">
          <video
            :ref="patient.setEl"
            class="aspect-[9/16] w-full max-w-[300px] rounded-plane bg-ink object-cover"
            :src="patient.list[patient.index.value]"
            :poster="patientPoster"
            :aria-label="store.t.products.patientTitle + store.t.products.patientSpan"
            controls
            muted
            playsinline
            preload="none"
            @ended="patient.onEnded"
          />
        </div>
        <div class="order-1 col-span-4 md:order-2 md:col-span-6 md:col-start-7">
          <h2 class="t-h2">{{ store.t.products.patientTitle }}{{ store.t.products.patientSpan }}</h2>
          <p class="t-body t-muted mt-5">{{ store.t.products.patientText }}</p>
          <StoreBadges class="mt-8" />
        </div>
      </div>
    </div>
  </section>
</template>
