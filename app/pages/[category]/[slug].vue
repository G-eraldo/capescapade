<script setup>
definePageMeta({ layout: 'default', key: route => route.path })
import { ChevronRight, MapPin, Clock3, ArrowUpRight, Compass } from '@lucide/vue'
import { guides, categories } from '#shared/guides.js'
const route = useRoute()
const item = guides.find(g => g.slug === route.params.slug && g.category === route.params.category)
if (!item) throw createError({ statusCode: 404 })
const category = categories[item.category]
const title = item.title + ' – Cap Escapade'
const related = guides.filter(g => g.category === item.category && g.slug !== item.slug)
const image = '/images/' + item.image + '.webp'
useSeoMeta({ title, description: item.summary, ogTitle: title, ogType: 'article', ogImage: 'https://capescapade.fr' + image, ogDescription: item.summary })
</script>

<template>
  <div class="wrap pb-16">
    <nav aria-label="Fil d’Ariane" class="flex flex-wrap gap-2.5 items-center text-sm text-stoneblue pt-7 sm:pt-10">
      <NuxtLink class="hover:text-rust" to="/">Accueil</NuxtLink>
      <ChevronRight :size="14" />
      <NuxtLink class="hover:text-rust" :to="'/' + item.category">{{ category.label }}</NuxtLink>
      <ChevronRight :size="14" />
      <span class="text-ink">{{ item.place }}</span>
    </nav>
    <article>
      <h1 class="headline max-w-5xl mt-7">{{ item.title }}</h1>
      <div class="flex flex-wrap justify-between items-center mt-5 mb-7 gap-3">
        <div class="flex flex-wrap gap-x-6 gap-y-2 items-center text-stoneblue">
          <span class="flex gap-2 items-center"><MapPin :size="17" /> {{ item.place }}, {{ item.country }}</span>
          <span class="flex gap-2 items-center"><Clock3 :size="17" /> {{ item.duration }}</span>
        </div>
        <FavoriteButton :item="item" class="border border-ink/20 px-4 py-2.5 text-sm hover:bg-white" v-slot="{ liked }">
          {{ liked ? 'Dans mes favoris' : 'Ajouter aux favoris' }}
        </FavoriteButton>
      </div>
      <img :src="image" :srcset="'/images/' + item.image + '-800.webp 800w, ' + image + ' 1536w'"
        sizes="(max-width: 700px) 100vw, 88vw" fetchpriority="high" :alt="item.alt"
        class="w-full aspect-[1.4] sm:aspect-[2.3] lg:aspect-[2.55] object-cover object-[center_18%] rounded-2xl">
      <div class="grid md:grid-cols-[minmax(0,1fr)_minmax(300px,34%)] mt-9 lg:mt-12 gap-x-10 xl:gap-x-20 items-start">
        <p class="font-serif text-[1.32rem] leading-relaxed">{{ item.summary }}</p>
        <BookingPanel :item="item" class="my-8 md:my-0 md:col-start-2 md:row-start-1 md:row-span-2 md:sticky md:top-6" />
        <div class="max-w-3xl">
          <div class="bg-[#f9efe6] p-6 rounded-xl md:mt-8">
            <h2 class="flex gap-2 items-center text-xl mb-2 font-semibold"><Compass :size="19" class="text-rust" /> Notre conseil</h2>
            <p class="leading-relaxed">{{ item.tip }}</p>
          </div>
          <section v-for="[heading, body] in item.sections" :key="heading" class="mt-9">
            <h2 class="text-[1.7rem] leading-tight mb-3">{{ heading }}</h2>
            <p class="text-[1.07rem] text-stoneblue leading-[1.8]">{{ body }}</p>
          </section>
          <div class="border-t border-rule mt-8 pt-5 flex flex-col gap-2 items-start text-sm">
            <p class="text-stoneblue">Tarifs et conditions consultés le 13 décembre 2026.</p>
            <a class="subtle-link flex items-center gap-1" :href="item.url" target="_blank" rel="noopener">{{ item.partner }} <ArrowUpRight :size="15" /></a>
            <a v-if="item.source" class="subtle-link flex items-center gap-1" :href="item.source[1]" target="_blank" rel="noopener">{{ item.source[0] }} <ArrowUpRight :size="15" /></a>
          </div>
        </div>
      </div>
    </article>
    <section class="mt-15 pt-10 border-t border-rule">
      <h2 class="section-title mb-7">À découvrir aussi</h2>
      <GuideList :items="related" />
    </section>
  </div>
</template>
