<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useAppStore } from '../stores/appStore'
import HeroSection from '../components/HeroSection.vue'
import MarqueeBanner from '../components/MarqueeBanner.vue'
import FounderBlock from '../components/FounderBlock.vue'
import TeamSection from '../components/TeamSection.vue'
import StatsGrid from '../components/StatsGrid.vue'
import RecommendationsSection from '../components/RecommendationsSection.vue'
import ProductsSection from '../components/ProductsSection.vue'
// import ProductPlatform from '../components/ProductPlatform.vue'
// import ProductApp from '../components/ProductApp.vue'
import AccordionSection from '../components/AccordionSection.vue'
import TrustSection from '../components/TrustSection.vue'
import PromoVideoBlock from '../components/PromoVideoBlock.vue'
import MissionBlock from '../components/MissionBlock.vue'
import BlogSection from '../components/BlogSection.vue'
import NewsSection from '../components/NewsSection.vue'
import ContactBanner from '../components/ContactBanner.vue'

// SEO мета-теги для главной страницы
const store = useAppStore()

useHead(() => ({
  title: store.t.meta.landingTitle,
  link: [
    { rel: 'canonical', href: 'https://qmedai.kz/' },
  ],
  meta: [
    {
      name: 'description',
      content: store.t.meta.landingDescription,
    },
    // Open Graph — для корректных превью в мессенджерах и соцсетях
    { property: 'og:title', content: store.t.meta.landingTitle },
    {
      property: 'og:description',
      content: store.t.meta.landingOg,
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'ru_RU' },
    { property: 'og:site_name', content: 'qMed AI' },
    { property: 'og:url', content: 'https://qmedai.kz/' },
    { property: 'og:image', content: 'https://qmedai.kz/logo-qMed.png' },
    { property: 'og:image:width', content: '427' },
    { property: 'og:image:height', content: '427' },
    { property: 'og:image:alt', content: store.t.meta.logoAlt },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: store.t.meta.landingTitle },
    {
      name: 'twitter:description',
      content: store.t.meta.landingOg,
    },
    { name: 'twitter:image', content: 'https://qmedai.kz/logo-qMed.png' },
    { name: 'twitter:image:alt', content: store.t.meta.logoAlt },
  ],
}))
</script>

<template>
  <HeroSection />
  <MarqueeBanner />
  <MissionBlock />
  <PromoVideoBlock />
  <StatsGrid />
  <RecommendationsSection />
  <FounderBlock />
  <TeamSection />
  <ProductsSection />
  <!-- <ProductPlatform /> -->
  <!-- <ProductApp /> -->
  <TrustSection />
  <AccordionSection />
  <BlogSection />
  <NewsSection />
  <ContactBanner />
</template>
