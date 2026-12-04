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
  <section id="features" class="relative overflow-hidden bg-white scroll-mt-[70px]">
    <div class="relative z-10 max-w-container mx-auto px-[20px] py-[90px] flex flex-col gap-[90px]">
      <!-- Блок 1: Платформа для врача -->
      <div id="platform" class="flex flex-col md:flex-row items-center gap-[50px] scroll-mt-[90px]">
        <div class="w-full md:w-[45%] lg:w-[40%]">
          <h3 class="text-3xl md:text-4xl font-bold">
            {{ store.t.products.doctorTitle }}<span class="text-primary">{{ store.t.products.doctorSpan }}</span>
          </h3>
          <p class="mt-[20px] text-lg text-black/60 leading-relaxed">
            {{ store.t.products.doctorText }}
          </p>
          <button
            class="btn-glow mt-[30px] text-white rounded-btn px-[30px] py-[12px] font-medium"
            @click="store.openDemoModal"
          >
            {{ store.t.products.doctorBtn }}
          </button>
        </div>
        <div class="w-full md:w-[55%] lg:w-[60%]">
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

      <!-- Блок 2: Приложение для пациента -->
      <div id="patient-app" class="flex flex-col md:flex-row-reverse items-center gap-[50px] scroll-mt-[90px]">
        <div class="w-full md:w-[55%] lg:w-[60%]">
          <h3 class="text-3xl md:text-4xl font-bold">
            {{ store.t.products.patientTitle }}<span class="text-primary">{{ store.t.products.patientSpan }}</span>
          </h3>
          <p class="mt-[20px] text-lg text-black/60 leading-relaxed">
            {{ store.t.products.patientText }}
          </p>
          <StoreBadges class="mt-[30px]" />
        </div>
        <div class="w-full md:w-[45%] lg:w-[40%] flex justify-center">
          <video
            :ref="patient.setEl"
            class="aspect-[9/16] w-full max-w-[300px] rounded-card bg-ink object-cover"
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
      </div>
    </div>
  </section>
</template>
