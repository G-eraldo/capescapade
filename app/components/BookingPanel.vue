<script setup>
import { ArrowUpRight, Minus, Plus } from '@lucide/vue'
import { euros } from '~/utils/catalog'
const props = defineProps({ item: { type: Object, required: true } })
const count = ref(2)
const total = computed(() => count.value * props.item.price)
</script>

<template>
  <aside class="p-6 lg:p-7 rounded-2xl bg-white border border-rule shadow-[0_6px_30px_rgba(23,47,66,.05)]">
    <h2 class="text-2xl mb-2">Estimer mon budget</h2>
    <p class="text-stoneblue">{{ item.offer }}</p>
    <p class="text-sm text-stoneblue mt-1">Dès {{ euros(item.price) }} par adulte</p>
    <div class="my-5 border-y border-rule py-4 flex flex-wrap gap-y-3 justify-between items-center">
      <span>Adultes</span>
      <div class="flex items-center gap-4">
        <button class="icon-btn border border-ink/20" :disabled="count <= 1" aria-label="Retirer un adulte" @click="count--"><Minus :size="17" /></button>
        <span class="tabular-nums">{{ count }}</span>
        <button class="icon-btn border border-ink/20" :disabled="count >= 10" aria-label="Ajouter un adulte" @click="count++"><Plus :size="17" /></button>
      </div>
    </div>
    <p aria-live="polite" class="flex items-center justify-between flex-wrap gap-1">
      <span>Pour {{ count }} {{ count > 1 ? 'adultes' : 'adulte' }}</span>
      <strong class="tabular-nums font-serif font-semibold text-2xl">{{ euros(total) }}</strong>
    </p>
    <p v-if="item.affiliateUrl" class="text-sm text-stoneblue mt-4">Lien affilié. Cap Escapade peut recevoir une commission si vous réservez par ce lien.</p>
    <a :href="item.affiliateUrl || item.url" :rel="item.affiliateUrl ? 'sponsored noopener' : 'noopener'" target="_blank" class="action mt-6 w-full text-center px-3">
      Voir l’offre sur {{ item.partner }} <ArrowUpRight :size="19" />
    </a>
    <p class="text-[13px] leading-relaxed mt-4 text-stoneblue">Estimation hors suppléments. Vérifiez le prix et les disponibilités pour votre date sur le site du prestataire.</p>
  </aside>
</template>
