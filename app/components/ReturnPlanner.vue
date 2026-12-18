<script setup>
import { returnTime } from '~/utils/returnTime.js'

const props = defineProps({ example: Object })
const boarding = ref(props.example?.boarding ?? '18:00')
const travel = ref(props.example?.travel ?? 75)
const transfer = ref(props.example?.transfer ?? 30)
const margin = ref(props.example?.margin ?? 45)
const departure = computed(() => returnTime(boarding.value, travel.value, transfer.value, margin.value))
</script>

<template>
  <section id="heure-retour" class="scroll-mt-8" aria-labelledby="titre-retour">
    <h2 id="titre-retour" class="text-3xl">À quelle heure repartir pour le navire ?</h2>
    <p class="mt-4">Partez de l’heure limite de remontée à bord indiquée par la compagnie. Déduisez le trajet depuis votre dernière visite, le transfert du port au navire et une marge pour les imprévus. Utilisez la même heure de référence pour tous les trajets.</p>
    <fieldset class="mt-5 rounded-2xl bg-white border border-rule p-5 sm:p-6">
      <legend class="sr-only">Calculer l’heure de départ pour le retour au bateau</legend>
      <div class="grid gap-4 sm:grid-cols-2 text-sm font-medium">
        <label>Heure limite à bord
          <input v-model="boarding" type="time" required>
        </label>
        <label>Retour au port, marche incluse (min)
          <input v-model.number="travel" type="number" inputmode="numeric" min="0" max="1439" required>
        </label>
        <label>Du port au navire (min)
          <input v-model.number="transfer" type="number" inputmode="numeric" min="0" max="1439" required>
        </label>
        <label>Marge pour les imprévus (min)
          <input v-model.number="margin" type="number" inputmode="numeric" min="0" max="1439" required>
        </label>
      </div>
      <p class="mt-5 border-t border-rule pt-4" aria-live="polite" aria-atomic="true">
        <template v-if="departure">Pour une remontée à bord à {{ boarding.replace(':', ' h ') }}, avec {{ travel }} min de trajet, {{ transfer }} min de transfert et {{ margin }} min de marge, quittez votre lieu de visite au plus tard à <strong class="whitespace-nowrap text-xl">{{ departure }}</strong>.</template>
        <template v-else>Vérifiez l’heure et les durées en minutes entières. Le départ doit être possible le jour même.</template>
      </p>
    </fieldset>
    <p class="mt-3 text-sm text-stoneblue">Les durées proposées sont un exemple. Prévoyez l’attente entre deux transports et vérifiez les horaires du jour. En train, visez une liaison qui vous laisse encore une solution de repli.</p>
  </section>
</template>

<style scoped>
input { display: block; width: 100%; min-width: 0; min-height: 46px; margin-top: .4rem; border: 1px solid var(--color-stoneblue); border-radius: .6rem; padding: .5rem .75rem; background: var(--color-paper); font-size: 1rem; }
</style>
