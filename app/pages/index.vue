<script setup>
import { ArrowRight, Clock3, TrainFront, Wallet } from '@lucide/vue'
import { ports } from '#shared/guides.js'

const title = 'Escales de croisière en Méditerranée – Cap Escapade'
const description = 'Préparez vos escales en Méditerranée. Comparez les trajets depuis le port, le budget pour deux et le temps de visite. Gardez une marge pour le retour à bord.'
useSiteGraph({ path: '/', name: title, description, items: ports })
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogImageAlt: ports[0].alt })

const tools = [
  { icon: Wallet, title: 'Quel budget pour deux ?', text: 'Comparez le coût du trajet et les visites comprises au départ de chaque port.', to: '/escales-croisiere#compare' },
  { icon: Clock3, title: 'À quelle heure repartir ?', text: 'Déduisez le trajet, le transfert au navire et votre marge de l’heure limite à bord.', to: '/escales-croisiere#heure-retour' },
  { icon: TrainFront, title: 'Billets ou Train Card ?', text: 'Pour les Cinque Terre, faites le calcul selon le nombre de villages et de voyageurs.', to: '/escales-croisiere/la-spezia#train-card' }
]
</script>

<template>
  <div>
    <TravelHero />
    <section id="escapades" class="wrap pt-11 lg:pt-14 pb-14">
      <div class="flex justify-between gap-4 md:items-center flex-col md:flex-row mb-7 lg:mb-8">
        <h2 class="section-title">Votre port d’escale</h2>
        <NuxtLink to="/escales-croisiere" class="inline-flex items-center gap-2 text-rust font-semibold hover:underline underline-offset-4">
          Comparer les escales <ArrowRight :size="18" />
        </NuxtLink>
      </div>
      <GuideList :items="ports" />
    </section>
    <section class="bg-[#f9efe6] py-12 md:py-14">
      <div class="wrap">
        <h2 class="section-title">Préparer votre journée à terre</h2>
        <div class="grid md:grid-cols-3 gap-8 lg:gap-14 mt-8">
          <NuxtLink v-for="tool in tools" :key="tool.to" :to="tool.to" class="group">
            <component :is="tool.icon" class="text-rust mb-3" :size="26" aria-hidden="true" />
            <h3 class="flex items-center gap-2 text-[1.4rem] leading-tight font-semibold group-hover:text-rust">
              {{ tool.title }} <ArrowRight :size="18" aria-hidden="true" />
            </h3>
            <p class="mt-2 text-stoneblue leading-relaxed">{{ tool.text }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>
    <aside class="wrap flex items-center gap-3 py-9">
      <ActivityIcon balloon class="size-6 text-rust shrink-0" />
      <NuxtLink to="/montgolfiere" class="subtle-link font-medium">Découvrir aussi les vols en montgolfière en Val de Loire</NuxtLink>
    </aside>
  </div>
</template>
