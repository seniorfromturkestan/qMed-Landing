<script setup lang="ts">
import { useAppStore } from '../stores/appStore'

const store = useAppStore()
</script>

<template>
  <!-- Призыв: сплошной синий логотипа -->
  <section class="cta wrap section">
    <div v-reveal class="banner rounded-plane px-6 py-10 text-white sm:px-10 md:px-14 md:py-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
      <h2 class="t-h2 lg:col-span-8">{{ store.t.contactBanner.title }}</h2>
      <div class="mt-8 lg:col-span-4 lg:mt-0 lg:text-right">
        <button type="button" class="btn btn-inverse" @click="store.openDemoModal">{{ store.t.header.requestDemo }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Сплошной синий логотипа: задан здесь, а не классом, чтобы не зависеть от перезапуска Tailwind */
.banner {
  background: #1466f5;
}
/* После белой секции её нижнего отступа хватает: не складываем два отступа */
.section:not(.bg-tint) + .cta {
  padding-top: 0;
}
/* На синем фоне кольцо фокуса белое */
.banner :focus-visible {
  outline-color: #ffffff;
  box-shadow: 0 0 0 4px #1466f5;
}
</style>
