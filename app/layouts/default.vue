<script setup>
const { enabled: analytics, reopen } = useAnalyticsConsent()
</script>

<template>
  <div class="min-h-dvh flex flex-col">
    <a class="sr-only focus:not-sr-only focus:absolute focus:z-50 bg-white p-3" href="#contenu">Aller au contenu</a>
    <SiteHeader />
    <main id="contenu" class="grow"><slot /></main>
    <footer class="border-t border-rule">
      <div class="wrap flex flex-col xl:flex-row xl:items-center justify-between gap-5 py-9">
        <SiteBrand />
        <nav class="flex flex-wrap gap-x-4 gap-y-3 text-sm text-stoneblue items-center" aria-label="Informations">
          <NuxtLink to="/escales-croisiere" class="hover:text-rust">Escales</NuxtLink>
          <NuxtLink to="/escales-croisiere#heure-retour" class="hover:text-rust">Heure de retour</NuxtLink>
          <NuxtLink to="/montgolfiere" class="hover:text-rust">Montgolfière</NuxtLink>
          <NuxtLink to="/a-propos" class="hover:text-rust">À propos</NuxtLink>
          <NuxtLink to="/mentions-legales" class="hover:text-rust">Mentions légales</NuxtLink>
          <NuxtLink to="/confidentialite" class="hover:text-rust">Confidentialité</NuxtLink>
          <button v-if="analytics" type="button" class="hover:text-rust" @click="reopen">Gérer les cookies</button>
        </nav>
      </div>
    </footer>
    <ClientOnly v-if="analytics"><ConsentBanner /></ClientOnly>
  </div>
</template>
