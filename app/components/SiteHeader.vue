<script setup>
import { ChevronDown, Heart, Menu, Search, X, ArrowUpRight } from '@lucide/vue'
import { ports } from '#shared/guides.js'
import { useFavoritesStore } from '~/stores/favorites'

const portsByCountry = new Map()
for (const port of ports) {
  if (!portsByCountry.has(port.country)) portsByCountry.set(port.country, [])
  portsByCountry.get(port.country).push(port)
}
const links = [
  { to: '/escales-croisiere', label: 'Comparer les escales' },
  { to: '/escales-croisiere#heure-retour', label: 'Heure de retour' },
  { to: '/a-propos', label: 'À propos' }
]

const favorites = useFavoritesStore()
const route = useRoute()
const search = ref()
const destinations = ref(false)
const mobile = ref(false)
const header = ref()
const menuToggle = ref()
const destinationsToggle = ref()

function close() {
  mobile.value = false
  destinations.value = false
}
function escapeMenu() {
  if (mobile.value) menuToggle.value?.focus()
  else if (destinations.value) destinationsToggle.value?.focus()
  close()
}
function outside(event) {
  if (!header.value?.contains(event.target)) close()
}
onMounted(() => {
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
})
watch(() => route.fullPath, close)
</script>

<template>
  <header ref="header" class="bg-paper relative z-20 border-b border-black/5" @keydown.esc="escapeMenu">
    <div class="wrap flex items-center justify-between h-[70px] lg:h-[84px]">
      <SiteBrand @click="close" />
      <nav aria-label="Navigation principale" class="hidden lg:flex items-center gap-5 xl:gap-9 text-[15px] font-medium">
        <div class="relative">
          <button ref="destinationsToggle" type="button" class="flex items-center gap-1.5 hover:text-rust py-3"
            aria-controls="places" :aria-expanded="destinations" @click="destinations = !destinations">
            Ports d’escale <ChevronDown :size="16" :class="{ 'rotate-180': destinations }" />
          </button>
          <div :class="{ hidden: !destinations }" id="places" class="absolute top-full -left-6 bg-white rounded-2xl shadow-xl border border-rule p-5 min-w-72 max-h-[75dvh] overflow-auto">
            <div v-for="[country, group] in portsByCountry" :key="country" class="grid mb-3">
              <p class="eyebrow mb-2">{{ country }}</p>
              <NuxtLink v-for="port in group" :key="port.path" :to="port.path"
                class="hover:text-rust py-2.5 flex justify-between gap-2 items-center" @click="close">
                {{ port.place }} <ArrowUpRight :size="15" aria-hidden="true" />
              </NuxtLink>
            </div>
            <NuxtLink to="/montgolfiere" class="block border-t border-rule pt-4 hover:text-rust" @click="close">Montgolfière en Loire</NuxtLink>
          </div>
        </div>
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="primary-link" @click="close">
          {{ link.label }}
        </NuxtLink>
      </nav>
      <div class="flex items-center gap-0 sm:gap-2 -mr-2 lg:mr-0">
        <button class="icon-btn" aria-label="Rechercher un guide" @click="close(); search.open()"><Search :size="22" /></button>
        <span class="hidden sm:block h-6 w-px bg-ink/20 mx-2" />
        <NuxtLink to="/favoris" class="flex items-center justify-center gap-2.5 h-11 min-w-11 hover:text-rust text-[15px] font-medium"
          aria-label="Mes favoris" @click="close">
          <Heart :size="21" :class="{ 'text-coral fill-coral': favorites.ids.length }" />
          <span class="hidden sm:inline">Mes favoris</span>
          <span v-if="favorites.ids.length" class="text-rust text-sm hidden sm:inline">{{ favorites.ids.length }}</span>
        </NuxtLink>
        <button ref="menuToggle" class="icon-btn lg:hidden" :aria-expanded="mobile" aria-controls="mobile-menu" aria-label="Menu" @click="mobile = !mobile">
          <X v-if="mobile" /><Menu v-else />
        </button>
      </div>
    </div>
    <nav v-if="mobile" id="mobile-menu" aria-label="Menu mobile" class="absolute top-full inset-x-0 bg-paper shadow-xl lg:hidden max-h-[75dvh] overflow-auto">
      <div class="wrap py-5 flex flex-col gap-1 font-medium">
        <NuxtLink to="/" class="py-2" @click="close">Accueil</NuxtLink>
        <div v-for="[country, group] in portsByCountry" :key="country" class="border-y border-rule py-3 my-2">
          <p class="eyebrow mb-1">Ports d’escale · {{ country }}</p>
          <div class="grid grid-cols-2">
            <NuxtLink v-for="port in group" :key="port.path" :to="port.path"
              class="py-2.5 text-[15px]" @click="close">{{ port.place }}</NuxtLink>
          </div>
        </div>
        <NuxtLink v-for="link in links" :key="link.to" class="py-2" :to="link.to" @click="close">{{ link.label }}</NuxtLink>
        <NuxtLink to="/favoris" class="py-2" @click="close">Mes favoris</NuxtLink>
        <NuxtLink to="/montgolfiere" class="py-2 text-stoneblue" @click="close">Montgolfière en Loire</NuxtLink>
      </div>
    </nav>
    <GuideSearch ref="search" />
  </header>
</template>

<style scoped>
.primary-link { position:relative; padding: 10px 0; }
.primary-link:hover { color:var(--color-rust); }
.primary-link.router-link-exact-active:not([href*="#"])::after {
  content: ''; position:absolute; bottom:1px; left:0; right:0; height:2px; background:var(--color-coral);
}
</style>
