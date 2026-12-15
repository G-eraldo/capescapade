<script setup>
import { compareTrainCard, fareCents } from '~/utils/trainCard'
import { euros } from '~/utils/catalog'

const rides = ref(3)
const adults = ref(2)
const ticket = ref('8')
const card = ref('29,50')
const result = computed(() => compareTrainCard(rides.value, adults.value, ticket.value, card.value))
</script>

<template>
  <section id="train-card" aria-labelledby="titre-train-card" class="mt-8 scroll-mt-6">
    <h2 id="titre-train-card" class="text-[1.7rem] leading-tight">À partir de combien de trajets la carte coûte-t-elle moins cher ?</h2>
    <p class="mt-3 leading-relaxed text-stoneblue">L’exemple reprend la tranche B de 2026 pour deux adultes. Remplacez les prix par ceux de votre journée. Avec un retour à La Spezia, deux villages demandent trois trajets et trois villages en demandent quatre.</p>
    <fieldset class="mt-5 rounded-2xl bg-white border border-rule p-5 sm:p-6">
      <legend class="sr-only">Comparer les billets de train et la carte à la journée</legend>
      <div class="grid sm:grid-cols-2 gap-4 text-sm font-medium">
        <label>Trajets par personne
          <select v-model="rides">
            <option v-for="n in 5" :key="n" :value="n + 1">{{ n + 1 }} trajets</option>
          </select>
        </label>
        <label>Adultes au même tarif
          <select v-model="adults">
            <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <label>Un trajet (€)
          <input v-model="ticket" inputmode="decimal" :aria-invalid="!fareCents(ticket)" required>
        </label>
        <label>Train Card 1 jour (€)
          <input v-model="card" inputmode="decimal" :aria-invalid="!fareCents(card)" required>
        </label>
      </div>
      <div class="mt-5 border-t border-rule pt-4" aria-live="polite" aria-atomic="true">
        <template v-if="result">
          <dl class="flex flex-wrap gap-y-3 gap-x-8 text-sm">
            <div><dt>Billets séparés</dt><dd class="font-serif font-semibold text-2xl">{{ euros(result.tickets) }}</dd></div>
            <div><dt>Avec la carte</dt><dd class="font-serif font-semibold text-2xl">{{ euros(result.cards) }}</dd></div>
          </dl>
          <p class="mt-3 font-semibold" v-if="result.saving">Vous économisez {{ euros(result.saving) }} avec {{ result.cards < result.tickets ? 'la carte' : 'les billets séparés' }}.</p>
          <p class="mt-3 font-semibold" v-else>Les deux options coûtent le même prix.</p>
          <p class="mt-2 text-sm text-stoneblue">À ce tarif, la carte revient moins cher dès le {{ result.firstCheaperRide === 1 ? 'premier' : result.firstCheaperRide + 'ᵉ' }} trajet par adulte.</p>
        </template>
        <p v-else>Indiquez deux prix positifs avec au maximum deux décimales.</p>
      </div>
    </fieldset>
    <p class="mt-3 text-sm text-stoneblue">Calcul pour le train seul, à prix constant. Si les tarifs varient selon les gares, additionnez les billets de chaque trajet avant de comparer avec la carte.</p>
  </section>
</template>

<style scoped>
input, select { display: block; width: 100%; min-width: 0; min-height: 46px; margin-top: .4rem; border: 1px solid var(--color-stoneblue); border-radius: .6rem; padding: .5rem .75rem; background: var(--color-paper); font-size: 1rem; }
</style>
