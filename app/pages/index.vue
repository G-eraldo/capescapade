<script setup>
definePageMeta({ layout: 'default' })
import { guides } from '#shared/guides.js'
const title = 'Cap Escapade – Montgolfière et escales de croisière en Europe'
const description = 'Préparez un vol en montgolfière dans le Val de Loire ou une excursion en Italie depuis votre bateau. Comparez les prix, les durées et les points de départ.'
useSiteGraph({ path: '/', name: title, description, items: guides })
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const selected = ref('')
const filters = [
  { key: '', name: 'Toutes' },
  { key: 'montgolfiere', name: 'Montgolfière' },
  { key: 'escales-croisiere', name: 'Escales' }
]
const items = computed(() => guides.filter(item => !selected.value || item.category === selected.value))
</script>

<template>
  <div>
    <TravelHero />
    <section id="escapades" class="wrap pt-11 lg:pt-14 pb-20">
      <div class="flex justify-between gap-5 md:items-center flex-col md:flex-row mb-7 lg:mb-8">
        <h2 class="section-title">Nos escapades du moment</h2>
        <div role="group" aria-label="Filtrer les escapades" class="flex flex-wrap gap-2 sm:gap-2.5 max-[361px]:gap-1">
          <button v-for="filter in filters" :key="filter.key" class="pill max-sm:px-3 max-sm:text-[13px] max-[361px]:px-2 max-[361px]:gap-1" type="button"
            :aria-pressed="selected === filter.key" @click="selected = filter.key">
            <ActivityIcon v-if="filter.key" :balloon="filter.key === 'montgolfiere'" class="size-[17px]" />{{ filter.name }}
          </button>
        </div>
      </div>
      <p class="sr-only" aria-live="polite">{{ items.length }} escapades</p>
      <GuideList :items="items" />
    </section>
  </div>
</template>
