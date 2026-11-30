<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import { team } from '../data/team'

const store = useAppStore()
const t = computed(() => store.t.team)

const people = computed(() =>
  team.map((m) => ({
    id: m.id,
    lead: m.lead,
    photo: m.photo,
    name: store.lang === 'EN' ? m.name.en : m.name.local,
    role: m.role[store.lang],
    bio: m.bio?.[store.lang],
  })),
)
const leads = computed(() => people.value.filter((p) => p.lead))
const crew = computed(() => people.value.filter((p) => !p.lead))
</script>

<template>
  <section id="team" class="relative overflow-hidden bg-[#05070f] text-white scroll-mt-[70px]">
    <!-- Фоновое свечение -->
    <div aria-hidden="true" class="pointer-events-none absolute -right-40 -top-52 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(27,89,248,0.5),transparent_65%)]" />
    <div aria-hidden="true" class="pointer-events-none absolute -bottom-60 -left-52 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(27,89,248,0.3),transparent_65%)]" />

    <div class="relative z-10 mx-auto max-w-container px-5 py-20 md:py-24">
      <div v-reveal class="reveal text-center">
        <h2 class="mb-4 text-3xl font-bold md:text-5xl">
          {{ t.title }}<span class="bg-gradient-to-r from-[#5c8bff] to-[#4fd1ff] bg-clip-text text-transparent">{{ t.titleSpan }}</span>
        </h2>
        <p class="mx-auto max-w-2xl text-white/60">{{ t.subtitle }}</p>
      </div>

      <!-- Руководители -->
      <div class="mt-12 flex flex-wrap justify-center gap-5">
        <div v-for="(p, i) in leads" :key="p.id" v-reveal="(i % 3) * 70" class="reveal w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
          <article class="group flex h-full min-h-[212px] overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.04] backdrop-blur transition duration-500 ease-out hover:-translate-y-1.5 hover:border-primary/70 hover:bg-white/[0.07] hover:shadow-[0_30px_60px_rgba(27,89,248,0.3)]">
            <div class="relative w-[42%] shrink-0 overflow-hidden">
              <img
                :src="p.photo"
                :alt="p.name"
                width="480"
                height="600"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div class="flex min-w-0 flex-1 flex-col justify-center p-5">
              <h3 class="text-lg font-bold leading-tight">{{ p.name }}</h3>
              <p class="mt-1.5 text-sm font-semibold text-[#7ea2ff]">{{ p.role }}</p>
              <p v-if="p.bio" class="mt-3 text-[13px] leading-relaxed text-white/60">{{ p.bio }}</p>
            </div>
          </article>
        </div>
      </div>

      <!-- Команда -->
      <ul class="mt-14 flex flex-wrap justify-center gap-x-4 gap-y-9">
        <li
          v-for="(p, i) in crew"
          :key="p.id"
          v-reveal="(i % 5) * 60"
          class="reveal group w-[calc(50%-8px)] text-center sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)]"
        >
          <div class="mx-auto h-[124px] w-[124px] rounded-full bg-gradient-to-br from-primary to-[#4fd1ff] p-[2px] transition duration-500 group-hover:shadow-[0_0_36px_rgba(27,89,248,0.75)]">
            <div class="h-full w-full overflow-hidden rounded-full border-[3px] border-[#05070f] bg-[#05070f]">
              <img
                :src="p.photo"
                :alt="p.name"
                width="480"
                height="600"
                loading="lazy"
                class="h-full w-full object-cover object-[center_15%] transition duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>
          <p class="mt-4 px-1 text-[15px] font-semibold leading-snug">{{ p.name }}</p>
          <p class="mt-1 px-1 text-[13px] text-white/55">{{ p.role }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
