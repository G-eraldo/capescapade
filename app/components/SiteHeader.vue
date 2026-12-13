<script setup>
import { ChevronDown, Heart, Menu, Search, X, ArrowUpRight } from '@lucide/vue'
import { categories, guides } from '#shared/guides.js'
import { useFavoritesStore } from '~/stores/favorites'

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
      <nav aria-label="Navigation principale" class="hidden lg:flex items-center gap-7 xl:gap-10 text-[15px] font-medium">
        <NuxtLink to="/" class="primary-link" @click="close">Accueil</NuxtLink>
        <NuxtLink v-for="(category, slug) in categories" :key="slug" :to="'/' + slug"
          class="primary-link" :class="{ active: route.path.startsWith('/' + slug) }" @click="close">
          {{ category.label }}
        </NuxtLink>
        <div class="relative">
          <button ref="destinationsToggle" type="button" class="flex items-center gap-1.5 hover:text-rust py-3"
            aria-controls="places" :aria-expanded="destinations" @click="destinations = !destinations">
            Destinations <ChevronDown :size="16" :class="{ 'rotate-180': destinations }" />
          </button>
          <div :class="destinations ? 'grid' : 'hidden'" id="places" class="absolute top-full -right-10 bg-white rounded-2xl shadow-xl border border-rule grid-cols-2 gap-10 p-6 min-w-88">
            <div v-for="country in ['France','Italie']" :key="country" class="grid gap-1">
              <p class="eyebrow mb-2">{{ country }}</p>
              <NuxtLink v-for="item in guides.filter(g => g.country === country)" :key="item.slug" :to="item.path"
                class="hover:text-rust py-1.5 inline-flex justify-between gap-2 items-center" @click="close">
                {{ item.place }} <ArrowUpRight :size="14" aria-hidden="true" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </nav>
      <div class="flex items-center gap-0 sm:gap-2 -mr-2 lg:mr-0">
        <button class="icon-btn" aria-label="Rechercher une escapade" @click="close(); search.open()"><Search :size="22" /></button>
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
        <NuxtLink v-for="(category, key) in categories" :key="key" class="py-2" :to="'/' + key" @click="close">{{ category.label }}</NuxtLink>
        <NuxtLink to="/favoris" class="py-2" @click="close">Mes favoris</NuxtLink>
        <p class="eyebrow mt-4 mb-2">Destinations</p>
        <div class="grid grid-cols-2">
          <NuxtLink v-for="item in guides" :key="item.slug" :to="item.path" class="py-2.5 text-[15px]" @click="close">{{ item.place }}</NuxtLink>
        </div>
      </div>
    </nav>
    <GuideSearch ref="search" />
  </header>
</template>

<style scoped>
.primary-link { position:relative; padding: 10px 0; }
.primary-link:hover { color:var(--color-rust); }
.primary-link.active::after, .primary-link.router-link-exact-active::after {
  content: ''; position:absolute; bottom:1px; left:0; right:0; height:2px; background:var(--color-coral);
}
</style>
