<script setup>
const { bannerOpen, accept, refuse } = useAnalyticsConsent()
</script>

<template>
  <section v-if="bannerOpen" class="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper shadow-[0_-8px_30px_rgba(23,47,66,.12)]" role="region" aria-labelledby="consentement-titre">
    <div class="wrap flex flex-col gap-5 py-5 md:flex-row md:items-center md:justify-between">
      <div class="max-w-3xl text-sm leading-relaxed">
        <h2 id="consentement-titre" class="mb-1 font-sans text-base font-semibold tracking-normal">Mesure d’audience</h2>
        <p>Avec votre accord, Cap Escapade utilise Google Analytics pour mesurer les visites et les clics vers les sites partenaires. Sans accord, aucun outil de mesure n’est chargé. Vous pouvez changer d’avis à tout moment. <NuxtLink class="subtle-link" to="/confidentialite#cookies">En savoir plus</NuxtLink></p>
      </div>
      <div class="grid shrink-0 grid-cols-2 gap-3">
        <button type="button" class="consent-btn" @click="refuse">Refuser</button>
        <button type="button" class="consent-btn" @click="accept">Accepter</button>
      </div>
    </div>
  </section>
</template>
