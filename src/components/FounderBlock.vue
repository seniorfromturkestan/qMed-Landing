<script setup lang="ts">
import { useAppStore } from '../stores/appStore'
import photo from '../assets/founder.webp'

const store = useAppStore()
</script>

<template>
  <section class="wrap section">
    <figure class="grid-12 items-end gap-y-8">
      <div class="plane col-span-3 aspect-[4/5] overflow-hidden md:col-span-4">
        <img :src="photo" :alt="store.t.founder.name" width="675" height="1200" loading="lazy" class="h-full w-full object-cover object-[center_30%]" />
      </div>
      <div class="col-span-4 md:col-span-7 md:col-start-6 md:pb-6">
        <blockquote class="quote">{{ store.t.founder.quote }}</blockquote>
        <figcaption class="mt-8 border-t border-ink/10 pt-5">
          <p class="t-h3">{{ store.t.founder.name }}</p>
          <p class="t-small t-muted mt-1">{{ store.t.founder.title }}</p>
        </figcaption>
      </div>
    </figure>
  </section>
</template>

<style scoped>
.quote {
  font-size: clamp(1.375rem, 1rem + 1.6vw, 2.25rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.25;
  max-width: 30ch;
}
</style>
