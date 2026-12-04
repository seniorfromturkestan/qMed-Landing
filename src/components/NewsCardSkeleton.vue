<script setup lang="ts">
defineProps<{
  /** Заглушка крупной карточки */
  featured?: boolean
}>()
</script>

<template>
  <!-- Заглушка карточки новости на время загрузки -->
  <div
    aria-hidden="true"
    class="animate-pulse overflow-hidden rounded-[16px] bg-white shadow-[0_15px_40px_rgba(0,0,0,0.10)]"
    :class="featured ? 'md:grid md:grid-cols-[1.15fr_1fr]' : 'flex flex-col'"
  >
    <div class="bg-black/10" :class="featured ? 'min-h-[260px] md:min-h-[420px]' : 'aspect-[16/10]'" />
    <div class="flex flex-col gap-3" :class="featured ? 'justify-center p-7 md:p-11' : 'p-6'">
      <div v-if="featured" class="h-3.5 w-28 rounded-full bg-black/10" />
      <div class="rounded-full bg-black/10" :class="featured ? 'h-7 w-full' : 'h-5 w-full'" />
      <div class="rounded-full bg-black/10" :class="featured ? 'h-7 w-3/4' : 'h-5 w-2/3'" />
      <div class="mt-1 h-3.5 w-full rounded-full bg-black/10" />
      <div class="h-3.5 w-5/6 rounded-full bg-black/10" />
      <div v-if="!featured" class="mt-2 h-3 w-24 rounded-full bg-black/10" />
    </div>
  </div>
</template>
