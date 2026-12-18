<script setup>
import { useFavoritesStore } from '~/stores/favorites'

const favorites = useFavoritesStore()
onMounted(() => favorites.load())

const route = useRoute()
const canonical = computed(() => 'https://capescapade.fr' + (route.path.replace(/\/$/, '') || '/'))
useHead(() => ({
  link: [{ rel: 'canonical', href: canonical.value }]
}))
useSeoMeta({
  ogSiteName: 'Cap Escapade',
  ogLocale: 'fr_FR',
  ogType: 'website',
  ogUrl: canonical,
  ogImage: 'https://capescapade.fr/images/manarola.webp',
  ogImageAlt: 'Maisons colorées de Manarola au-dessus de la Méditerranée',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout><NuxtPage /></NuxtLayout>
</template>
