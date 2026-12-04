<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  /** Текст новости в markdown */
  source: string
}>()

const html = ref('')

// marked и DOMPurify грузятся отдельным чанком, только когда нужен текст новости
watch(
  () => props.source,
  async (source) => {
    const { renderMarkdown } = await import('../utils/markdown')
    // Пока грузился модуль, текст мог смениться (другой язык или другая новость)
    if (source === props.source) html.value = renderMarkdown(source)
  },
  { immediate: true },
)
</script>

<template>
  <!-- html прошёл санитизацию в renderMarkdown -->
  <article class="article" v-html="html" />
</template>

<style scoped>
/* Типографика тела статьи (контент приходит через v-html, поэтому :deep) */
/* 18 px на телефоне, 19 px от 768 px */
.article {
  font-size: 18px;
  line-height: 1.7;
  overflow-wrap: break-word;
}
@media (min-width: 768px) {
  .article {
    font-size: 19px;
  }
}
.article :deep(p) {
  margin: 0 0 22px;
}
.article :deep(h2) {
  font-size: clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem);
  line-height: 1.2;
  font-weight: 600;
  margin: 48px 0 16px;
  letter-spacing: -0.02em;
}
.article :deep(h3) {
  font-size: 21px;
  line-height: 1.3;
  font-weight: 600;
  margin: 34px 0 12px;
}
.article :deep(h4) {
  font-size: 18px;
  line-height: 1.35;
  font-weight: 700;
  margin: 28px 0 10px;
}
.article :deep(> :first-child) {
  margin-top: 0;
}
.article :deep(strong) {
  font-weight: 700;
}
.article :deep(a[href]) {
  color: #1b59f8;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.article :deep(a[href]:hover) {
  text-decoration: none;
}

/* Списки */
.article :deep(ul),
.article :deep(ol) {
  margin: 0 0 22px;
  list-style: none;
}
.article :deep(li) {
  position: relative;
  padding-left: 28px;
  margin: 0 0 10px;
}
.article :deep(li > ul),
.article :deep(li > ol) {
  margin: 10px 0 0;
}
.article :deep(li > p) {
  margin: 0 0 10px;
}
.article :deep(ul > li)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.6em;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #1b59f8;
}
.article :deep(ol) {
  counter-reset: item;
}
.article :deep(ol > li) {
  counter-increment: item;
}
.article :deep(ol > li)::before {
  content: counter(item) '.';
  position: absolute;
  left: 0;
  top: 0;
  font-weight: 700;
  color: #1b59f8;
}
/* Чек-лист: вместо маркера - неактивный флажок */
.article :deep(li:has(> input[type='checkbox']))::before,
.article :deep(li:has(> p:first-child > input[type='checkbox']))::before {
  content: none;
}
.article :deep(li input[type='checkbox']) {
  position: absolute;
  left: 0;
  top: 7px;
  width: 16px;
  height: 16px;
  accent-color: #1b59f8;
}

/* Цитата - выделенный блок на голубом фоне */
.article :deep(blockquote) {
  background: #f4f7ff;
  border-radius: 16px;
  padding: 24px 28px;
  font-weight: 600;
  margin: 28px 0;
}
.article :deep(blockquote > :last-child) {
  margin-bottom: 0;
}

/* Код */
.article :deep(code) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.88em;
  background: rgba(5, 7, 15, 0.06);
  border-radius: 5px;
  padding: 2px 6px;
}
.article :deep(pre) {
  background: #05070f;
  color: #fff;
  border-radius: 16px;
  padding: 18px 20px;
  margin: 28px 0;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.6;
}
.article :deep(pre code) {
  background: none;
  padding: 0;
  font-size: inherit;
  color: inherit;
}

/* Картинка не шире колонки текста */
.article :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 28px auto;
  border-radius: 16px;
}

/* Таблица: на узком экране прокручивается по горизонтали */
.article :deep(table) {
  display: block;
  width: max-content;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 15px;
  line-height: 1.5;
}
.article :deep(th),
.article :deep(td) {
  border: 1px solid rgba(5, 7, 15, 0.1);
  padding: 10px 14px;
  text-align: left;
  vertical-align: top;
}
.article :deep(th) {
  background: #f4f7ff;
  font-weight: 700;
}

.article :deep(hr) {
  border: 0;
  border-top: 1px solid rgba(5, 7, 15, 0.1);
  margin: 36px 0;
}

</style>
