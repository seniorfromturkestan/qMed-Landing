<script setup lang="ts">
// Блоки продукта. Ролики убраны: в них были настоящие фамилии, поликлиника и имя медсестры.
import { useAppStore } from '../stores/appStore'
import ScreenPlaceholder from './ScreenPlaceholder.vue'
import StoreBadges from './StoreBadges.vue'

const store = useAppStore()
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
          <ScreenPlaceholder kind="desktop" label="Экран врача: зоны риска и очередь внимания" size="1440 × 900, 2x" />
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
          <ScreenPlaceholder class="w-full max-w-[280px]" kind="phone" label="Экран пациента: статус на сегодня и показатели за неделю" size="390 × 844, 2x" />
        </div>
      </div>
    </div>
  </section>
</template>
