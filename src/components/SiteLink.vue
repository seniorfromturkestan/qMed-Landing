<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

/** Внутренняя ссылка: переход без перезагрузки; повторный клик по якорю снова прокручивает к нему */
const props = defineProps<{ to: string }>()
const route = useRoute()
const router = useRouter()

function onClick() {
  const target = router.resolve(props.to)
  if (target.hash && target.fullPath === route.fullPath) {
    document.querySelector(target.hash)?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <RouterLink :to="to" @click="onClick"><slot /></RouterLink>
</template>
