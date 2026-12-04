<script setup lang="ts">
defineProps<{
  /** phone: экран приложения 9:19,5; desktop: экран врача 16:10 */
  kind: 'phone' | 'desktop'
  /** Что это за экран (подпись для дизайнера, временная) */
  label: string
  /** Размер макета, который нужен от дизайнера */
  size: string
}>()
</script>

<template>
  <!-- Временная рамка точного размера: сюда встанет настоящий экран продукта от дизайнера -->
  <div
    class="relative flex items-center justify-center border border-ink/15 bg-white text-center"
    :class="kind === 'phone' ? 'aspect-[390/844] rounded-[28px]' : 'aspect-[16/10] rounded-[14px]'"
  >
    <slot />
    <p class="px-4 text-[13px] font-semibold leading-snug text-ink/64">
      {{ label }}<br /><span class="nums font-normal">{{ size }}</span>
    </p>
  </div>
</template>
