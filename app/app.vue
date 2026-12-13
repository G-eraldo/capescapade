<script setup>
import { useFavoritesStore } from '~/stores/favorites'

const favorites = useFavoritesStore()
onMounted(() => favorites.load())

const route = useRoute()
useHead(() => ({
  link: [{ rel: 'canonical', href: 'https://capescapade.fr' + (route.path.replace(/\/$/, '') || '/') }]
}))
useSeoMeta({
  ogSiteName: 'Cap Escapade',
  ogLocale: 'fr_FR',
  ogType: 'website',
  ogUrl: () => 'https://capescapade.fr' + route.path,
  ogImage: 'https://capescapade.fr/images/val-de-loire.webp',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout><NuxtPage /></NuxtLayout>
</template>
