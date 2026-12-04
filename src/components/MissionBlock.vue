<script setup lang="ts">
import { useAppStore } from '../stores/appStore'

const store = useAppStore()
</script>

<template>
  <section class="wrap section">
    <div class="grid-12 gap-y-12">
      <div v-reveal class="col-span-4 md:col-span-5">
        <h2 class="t-h2">{{ store.t.mission.solutionTitle }}</h2>
        <p class="t-lead t-muted mt-5">{{ store.t.mission.solutionText }}</p>
      </div>
      <div v-reveal="80" class="col-span-4 md:col-span-6 md:col-start-7 md:pt-[clamp(0px,6vw,96px)]">
        <h2 class="t-h2">{{ store.t.mission.goalTitle }}</h2>
        <p class="t-lead t-muted mt-5">{{ store.t.mission.goalText }}</p>
      </div>
    </div>
  </section>
</template>
