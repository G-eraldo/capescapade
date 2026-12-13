<script setup>
import { Heart } from '@lucide/vue'
import { useFavoritesStore } from '~/stores/favorites'

const props = defineProps({ item: { type: Object, required: true } })
const favorites = useFavoritesStore()
const liked = computed(() => favorites.ids.includes(props.item.slug))
</script>

<template>
  <button type="button" class="save inline-flex items-center gap-2 rounded-full font-medium"
    :aria-pressed="liked" :aria-label="(liked ? 'Retirer des favoris' : 'Ajouter aux favoris') + ' – ' + item.place"
    @click="favorites.toggle(item.slug)">
    <Heart :size="20" :class="liked ? 'text-coral fill-coral' : 'text-ink'" />
    <slot :liked="liked" />
  </button>
</template>
