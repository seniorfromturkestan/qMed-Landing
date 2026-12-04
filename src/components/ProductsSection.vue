<script setup lang="ts">
// Блоки продукта. Ролики играют сами, без звука и по кругу, но только пока блок на экране.
// До первого появления на экране файл не грузится, видна обложка; обложка тоже грузится по прокрутке.
import { nextTick, onBeforeUnmount, onMounted, reactive } from 'vue'
import { useAppStore } from '../stores/appStore'
import StoreBadges from './StoreBadges.vue'
import { DOCTOR_PORTAL } from '../data/links'
import platform1 from '../assets/my-platform-1.mp4'
import platformVideo from '../assets/desktop-video.mp4'
import myapp2 from '../assets/my-app-2.mp4'
import myapp1 from '../assets/my-app-1.mp4'
import doctorPoster from '../assets/my-platform-1-poster.webp'
import patientPoster from '../assets/my-app-2-poster.webp'

const store = useAppStore()

const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Плеер на два ролика подряд: после второго снова первый.
 * Играет, только пока виден; при prefers-reduced-motion ждёт нажатия «Смотреть».
 */
function useAutoVideo(list: string[]) {
  const s = reactive({
    index: 0,
    loaded: false,
    playing: false,
    visible: false,
    /** Блок близко к экрану: пора грузить обложку */
    near: false,
    /** Человек сам нажал паузу или ещё не нажал «Смотреть» при reduced motion */
    held: reduced,
  })
  let el: HTMLVideoElement | null = null

  function play() {
    if (!el || s.held || !s.visible) return
    s.loaded = true
    nextTick(() => el?.play().catch(() => {}))
  }
  function setEl(e: unknown) {
    el = e as HTMLVideoElement | null
  }
  function onVisible(v: boolean) {
    s.visible = v
    if (v) play()
    else el?.pause()
  }
  function onEnded() {
    s.index = (s.index + 1) % list.length
    play()
  }
  function toggle() {
    if (s.playing) {
      s.held = true
      el?.pause()
    } else {
      s.held = false
      play()
    }
  }
  return { s, list, setEl, onVisible, onEnded, toggle, el: () => el }
}

const doctor = useAutoVideo([platform1, platformVideo])
const patient = useAutoVideo([myapp2, myapp1])

let io: IntersectionObserver | undefined
let nearIo: IntersectionObserver | undefined
onMounted(() => {
  const players = [doctor, patient]
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) players.find((p) => p.el() === e.target)?.onVisible(e.isIntersecting)
    },
    { threshold: 0.25 },
  )
  // Обложки тоже по прокрутке: за 800 px до появления блока
  nearIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const p = players.find((x) => x.el() === e.target)
        if (p) p.s.near = true
        nearIo?.unobserve(e.target)
      }
    },
    { rootMargin: '800px 0px' },
  )
  for (const p of players) {
    const v = p.el()
    if (v) {
      io.observe(v)
      nearIo.observe(v)
    }
  }
})
onBeforeUnmount(() => {
  io?.disconnect()
  nearIo?.disconnect()
})
</script>

<template>
  <!-- Низ секции без отступа: голубой фон кончается по низу рамки телефона, пустой полосы над «Безопасностью» нет -->
  <section id="features" class="section bg-tint !pb-0">
    <div class="wrap flex flex-col gap-[clamp(64px,9vw,120px)]">
      <!-- Платформа для врача: текст узкой колонкой, экран широкий -->
      <div id="platform" class="grid-12 items-center gap-y-8">
        <div v-reveal class="col-span-4 md:col-span-4">
          <h2 class="t-h2">{{ store.t.products.doctorTitle }}{{ store.t.products.doctorSpan }}</h2>
          <p class="t-body t-muted mt-5">{{ store.t.products.doctorText }}</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" class="btn btn-primary" @click="store.openDemoModal">{{ store.t.header.discuss }}</button>
            <a :href="DOCTOR_PORTAL" target="_blank" rel="noopener" class="btn btn-secondary">{{ store.t.header.loginLong }}</a>
          </div>
        </div>
        <div class="col-span-4 md:col-span-8">
          <figure v-reveal="80" class="frame">
            <div class="screen aspect-video">
              <video
                :ref="doctor.setEl"
                class="h-full w-full object-cover"
                :src="doctor.s.loaded ? doctor.list[doctor.s.index] : undefined"
                :poster="doctor.s.near ? doctorPoster : undefined"
                :aria-label="store.t.products.doctorTitle + store.t.products.doctorSpan"
                muted
                playsinline
                disablepictureinpicture
                preload="none"
                @ended="doctor.onEnded"
                @play="doctor.s.playing = true"
                @pause="doctor.s.playing = false"
              />
              <button v-if="!doctor.s.playing && doctor.s.held" type="button" class="watch" @click="doctor.toggle">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11L12.5 7z" fill="currentColor" /></svg>
                {{ store.t.products.watch }}
              </button>
              <button v-else type="button" class="toggle" :aria-label="doctor.s.playing ? store.t.products.pause : store.t.products.watch" @click="doctor.toggle">
                <svg v-if="doctor.s.playing" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2h2.5v10H3.5zM8 2h2.5v10H8z" fill="currentColor" /></svg>
                <svg v-else width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11L12.5 7z" fill="currentColor" /></svg>
              </button>
            </div>
          </figure>
        </div>
      </div>

      <!-- Приложение для пациента: зеркально, экран слева -->
      <div id="patient-app" class="grid-12 items-center gap-y-8">
        <div class="order-2 col-span-4 flex justify-center md:order-1 md:col-span-5 md:justify-start md:pl-[8%]">
          <figure v-reveal="80" class="frame frame-phone w-full max-w-[320px]">
            <div class="screen aspect-[9/16]">
              <video
                :ref="patient.setEl"
                class="h-full w-full object-cover"
                :src="patient.s.loaded ? patient.list[patient.s.index] : undefined"
                :poster="patient.s.near ? patientPoster : undefined"
                :aria-label="store.t.products.patientTitle + store.t.products.patientSpan"
                muted
                playsinline
                disablepictureinpicture
                preload="none"
                @ended="patient.onEnded"
                @play="patient.s.playing = true"
                @pause="patient.s.playing = false"
              />
              <button v-if="!patient.s.playing && patient.s.held" type="button" class="watch" @click="patient.toggle">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11L12.5 7z" fill="currentColor" /></svg>
                {{ store.t.products.watch }}
              </button>
              <button v-else type="button" class="toggle" :aria-label="patient.s.playing ? store.t.products.pause : store.t.products.watch" @click="patient.toggle">
                <svg v-if="patient.s.playing" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2h2.5v10H3.5zM8 2h2.5v10H8z" fill="currentColor" /></svg>
                <svg v-else width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11L12.5 7z" fill="currentColor" /></svg>
              </button>
            </div>
          </figure>
        </div>
        <div v-reveal class="order-1 col-span-4 md:order-2 md:col-span-6 md:col-start-7">
          <h2 class="t-h2">{{ store.t.products.patientTitle }}{{ store.t.products.patientSpan }}</h2>
          <p class="t-body t-muted mt-5">{{ store.t.products.patientText }}</p>
          <StoreBadges class="mt-8" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/*
 * Ролики сняты на тёмно-сером студийном фоне. Чтобы они не проваливались в голубую секцию,
 * кладём их на белую подложку-паспарту с тонкой линией: тёмный кадр читается как экран в рамке.
 */
.frame {
  padding: 10px;
  border-radius: 28px;
  background: #fff;
  border: 1px solid rgba(5, 7, 15, 0.08);
}
.screen {
  position: relative;
  overflow: hidden;
  border-radius: 19px;
  /* Тон фона роликов: пока нет обложки, не чёрная дыра */
  background: #4a4744;
}
@media (min-width: 768px) {
  .frame {
    padding: 14px;
    border-radius: 32px;
  }
  .screen {
    border-radius: 19px;
  }
  .frame-phone {
    padding: 12px;
    border-radius: 36px;
  }
  .frame-phone .screen {
    border-radius: 25px;
  }
}

/* «Смотреть» на обложке: только когда видео не запускается само */
.watch {
  position: absolute;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 999px;
  background: #fff;
  color: #05070f;
  font-weight: 600;
  transition: background-color 160ms ease, color 160ms ease, transform 160ms ease;
}
.watch:hover {
  color: #1b59f8;
}
.watch:active {
  background: #f4f7ff;
  transform: scale(0.97);
}
/* Пауза и продолжение: свой маленький переключатель вместо панели браузера */
.toggle {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  color: #05070f;
  transition: background-color 160ms ease, color 160ms ease, transform 160ms ease;
}
.toggle:hover {
  background: #fff;
  color: #1b59f8;
}
.toggle:active {
  transform: scale(0.94);
}
</style>
