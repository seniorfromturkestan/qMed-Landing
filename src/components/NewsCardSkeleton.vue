<script setup lang="ts">
defineProps<{
  /** Заглушка крупной карточки */
  featured?: boolean
}>()
</script>

<template>
  <!-- Заглушка карточки новости на время загрузки -->
  <div aria-hidden="true" class="animate-pulse rounded-[20px] bg-white p-3" :class="featured ? 'md:grid md:grid-cols-12 md:items-center md:gap-x-6' : ''">
    <div class="aspect-[3/2] rounded-[14px] bg-ink/[0.06]" :class="featured ? 'md:col-span-7' : ''" />
    <div :class="featured ? 'px-2 pb-3 pt-5 md:col-span-5 md:py-4' : 'px-2 pb-3 pt-4'">
      <div class="h-3.5 w-28 rounded-full bg-ink/[0.06]" />
      <div class="mt-3 w-full rounded-full bg-ink/[0.06]" :class="featured ? 'h-8' : 'h-5'" />
      <div class="mt-2 w-2/3 rounded-full bg-ink/[0.06]" :class="featured ? 'h-8' : 'h-5'" />
      <div class="mt-4 h-3.5 w-full rounded-full bg-ink/[0.06]" />
      <div class="mt-2 h-3.5 w-5/6 rounded-full bg-ink/[0.06]" />
    </div>
  </div>
</template>
