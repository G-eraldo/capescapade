<script setup>
definePageMeta({ layout: 'default', key: route => route.path })
import { guides, categories } from '#shared/guides.js'
const slug = useRoute().params.category
if (!Object.hasOwn(categories, slug)) throw createError({ statusCode: 404 })
const category = categories[slug]
const items = guides.filter(g => g.category === slug)
const title = category.title + ' – Cap Escapade'
useSeoMeta({ title, description: category.text, ogTitle: title, ogDescription: category.text, ogImage: 'https://capescapade.fr/images/' + items[0].image + '.webp' })
</script>

<template>
  <section class="wrap py-12 md:py-18">
    <p class="eyebrow mb-4">{{ items[0].country }}</p>
    <h1 class="headline">{{ category.title }}</h1>
    <p class="mt-5 max-w-2xl text-lg leading-relaxed text-stoneblue">{{ category.text }}</p>
    <GuideList class="mt-10" :items="items" />
  </section>
</template>
