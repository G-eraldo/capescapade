<script setup>
defineProps({ error: { type: Object, required: true } })
useSeoMeta({ title: 'Page indisponible – Cap Escapade', robots: 'noindex' })
</script>

<template>
  <main class="wrap min-h-dvh grid place-content-center text-center">
    <img src="/embleme.svg" alt="" width="58" height="62" class="mx-auto mb-6">
    <p class="eyebrow mb-3">Erreur {{ error.statusCode }}</p>
    <h1 class="headline">{{ error.statusCode === 404 ? 'Cette page est introuvable' : 'Cette page est indisponible' }}</h1>
    <a class="action mt-8 mx-auto" href="/">Retour à l’accueil</a>
  </main>
</template>
