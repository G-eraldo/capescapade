<script setup>
definePageMeta({ layout: 'default' })
import { guides } from '#shared/guides.js'
import { Heart } from '@lucide/vue'
import { useFavoritesStore } from '~/stores/favorites'
useSeoMeta({ title: 'Mes favoris – Cap Escapade', robots: 'noindex, follow' })
const store = useFavoritesStore()
const items = computed(() => guides.filter(g => store.ids.includes(g.slug)))
</script>

<template>
  <section class="wrap py-14">
    <h1 class="headline mb-4">Mes favoris</h1>
    <p v-if="!store.loaded" role="status">Chargement des favoris…</p>
    <template v-else>
      <p class="text-stoneblue">{{ store.temporary ? 'Le stockage est désactivé. Vos choix seront oubliés à la fermeture de cette page.' : 'Vos escapades sont enregistrées dans ce navigateur.' }}</p>
      <GuideList v-if="items.length" :items="items" class="mt-10" />
      <div v-else class="flex flex-col items-center text-center my-16">
        <Heart class="text-coral mb-5 size-10" />
        <h2 class="text-3xl mb-3">Votre liste est encore vide</h2>
        <p class="mb-6 text-stoneblue">Touchez le cœur d’une escapade pour la retrouver ici.</p>
        <NuxtLink to="/#escapades" class="action">Explorer les escapades</NuxtLink>
      </div>
    </template>
  </section>
</template>
