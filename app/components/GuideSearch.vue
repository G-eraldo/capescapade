<script setup>
import { Search, X, ArrowUpRight } from '@lucide/vue'
import { guides, ports } from '#shared/guides.js'
import { matchGuides } from '~/utils/catalog'

const catalog = [...ports, ...guides.filter(guide => guide.category !== 'escales-croisiere')]
const modal = ref()
const input = ref()
const query = ref('')
const visible = ref(false)
const results = computed(() => visible.value ? matchGuides(catalog, query.value) : [])

function open() {
  query.value = ''
  visible.value = true
  modal.value.showModal()
  input.value.focus()
}
function choose(item) {
  if (!item) return
  modal.value.close()
  navigateTo(item.path)
}
defineExpose({ open })
</script>

<template>
  <dialog ref="modal" aria-labelledby="search-title" class="w-[min(94%,610px)] max-h-[86dvh] mx-auto mt-[7dvh] text-ink rounded-3xl shadow-2xl backdrop:bg-[#112d3f]/55" @close="visible = false" @click.self="modal.close()">
    <div class="p-5 sm:p-8">
      <div class="flex justify-between items-center mb-5">
        <h2 id="search-title" class="text-2xl sm:text-3xl">Trouver un guide</h2>
        <button aria-label="Fermer" class="icon-btn" @click="modal.close()"><X /></button>
      </div>
      <form class="flex items-center border border-ink/30 px-4 rounded-2xl gap-3 focus-within:ring-2 ring-ink" @submit.prevent="choose(results[0])">
        <Search :size="20" />
        <input ref="input" v-model="query" type="search" class="w-full py-3.5 focus-visible:outline-none" autocomplete="off" placeholder="Un port, une ville, une activité…" aria-label="Rechercher dans les guides">
      </form>
      <p class="eyebrow mt-6 mb-3" aria-live="polite">{{ query ? results.length + (results.length > 1 ? ' résultats' : ' résultat') : 'Tous les guides' }}</p>
      <button v-for="item in results" :key="item.slug" class="w-full flex items-center gap-4 py-3 border-t border-rule text-left hover:text-rust" @click="choose(item)">
        <img :src="'/images/' + item.image + '-800.webp'" width="64" height="48" alt="" class="rounded-lg w-16 h-12 object-cover">
        <span><span class="block text-xs text-stoneblue">{{ item.place }}, {{ item.country }}</span>{{ item.title }}</span>
        <ArrowUpRight class="ml-auto" :size="17" />
      </button>
      <p v-if="visible && !results.length" class="pb-4">Aucun guide pour cette recherche. Essayez « Naples », « Pise » ou « Loire ».</p>
    </div>
  </dialog>
</template>
