<script setup>
import { ArrowUpRight, Minus, Plus } from '@lucide/vue'
import { euros } from '~/utils/catalog'
const props = defineProps({ item: { type: Object, required: true } })
const count = ref(2)
const choice = ref(0)
const formulas = computed(() => [props.item, ...(props.item.alternatives || [])])
const selected = computed(() => formulas.value[choice.value])
const total = computed(() => count.value * selected.value.price)
const viator = computed(() => props.item.viator)
</script>

<template>
  <aside class="rounded-2xl bg-white border border-rule shadow-[0_6px_30px_rgba(23,47,66,.05)]">
    <section class="p-5 lg:p-6">
      <h2 class="text-2xl leading-tight font-semibold">{{ viator.title }}</h2>
      <p class="mt-2 text-sm leading-relaxed text-stoneblue">{{ viator.note }}</p>
      <a :id="(viator.affiliateUrl ? 'affiliate' : 'offer') + '-viator-' + item.slug"
        :href="viator.affiliateUrl || viator.url" :rel="viator.affiliateUrl ? 'sponsored noopener' : 'noopener'"
        target="_blank" class="action mt-4 w-full text-center px-3">
        Voir l’offre sur Viator <ArrowUpRight :size="18" aria-hidden="true" />
      </a>
      <template v-if="item.getYourGuide">
        <p class="mt-4 text-sm text-stoneblue">{{ item.getYourGuide.note }}</p>
        <a :id="'affiliate-getyourguide-' + item.slug" :href="item.getYourGuide.url"
          rel="sponsored noopener" target="_blank"
          class="pill mt-2 w-full justify-center text-center py-3 px-2 text-sm font-semibold hover:bg-paper">
          Comparer sur GetYourGuide <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
      </template>
      <p v-if="viator.affiliateUrl || item.getYourGuide" class="mt-3 text-[13px] leading-relaxed text-stoneblue">
        <strong>{{ viator.affiliateUrl && item.getYourGuide ? "Liens affiliés" : "Lien affilié" }}.</strong> Cap Escapade peut recevoir une commission si vous réservez.
      </p>
    </section>
    <section class="border-t border-rule bg-paper rounded-b-2xl p-5 lg:p-6">
      <h2 class="text-xl font-semibold">{{ item.partner === 'Viator' ? 'Estimer mon budget' : 'Comparer le budget' }}</h2>
      <label v-if="formulas.length > 1" class="block text-sm mt-3 font-medium">
        Formule par adulte
        <select v-model="choice" class="block w-full mt-2 rounded-lg border border-rule bg-white p-2 text-base">
          <option v-for="(formula, i) in formulas" :key="formula.offer" :value="i">{{ formula.label || formula.offer }}</option>
        </select>
      </label>
      <p class="text-sm mt-2"><strong>{{ selected.partner }}</strong> · {{ selected.offer }}</p>
      <p class="text-sm text-stoneblue mt-1">{{ euros(selected.price) }} par adulte, hors suppléments</p>
      <div class="my-3 border-y border-rule py-2 flex flex-wrap gap-y-2 justify-between items-center">
        <span>Adultes</span>
        <div class="flex items-center gap-3">
          <button type="button" class="icon-btn border border-ink/20" :disabled="count <= 1" aria-label="Retirer un adulte" @click="count--"><Minus :size="17" /></button>
          <span class="tabular-nums">{{ count }}</span>
          <button type="button" class="icon-btn border border-ink/20" :disabled="count >= 10" aria-label="Ajouter un adulte" @click="count++"><Plus :size="17" /></button>
        </div>
      </div>
      <p aria-live="polite" class="flex items-center justify-between flex-wrap gap-1">
        <span>Pour {{ count }} {{ count > 1 ? 'adultes' : 'adulte' }}</span>
        <strong class="tabular-nums font-serif font-semibold text-2xl">{{ euros(total) }}</strong>
      </p>
      <p class="text-[13px] mt-2 text-stoneblue">Le tarif Viator dépend de la date et des options choisies.</p>
      <template v-if="item.partner !== 'Viator'">
        <p v-if="item.affiliateUrl" class="text-sm text-stoneblue mt-3">Lien affilié. Cap Escapade peut recevoir une commission si vous réservez.</p>
        <a :id="(item.affiliateUrl ? 'affiliate' : 'offer') + '-reference-' + item.slug"
          :href="item.affiliateUrl || selected.url || item.url" :rel="item.affiliateUrl ? 'sponsored noopener' : 'noopener'"
          class="subtle-link inline-flex items-center gap-1 text-sm font-semibold mt-3" target="_blank">
          {{ selected.referenceLabel || item.referenceLabel || 'Comparer sur ' + item.partner }} <ArrowUpRight :size="15" aria-hidden="true" />
        </a>
      </template>
    </section>
  </aside>
</template>
