<script setup>
import { Ship } from '@lucide/vue'
defineProps({ balloon: Boolean })
</script>

<template>
  <svg v-if="balloon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <path d="M9 17c-2-2.4-5-5.3-5-9a8 7 0 0 1 16 0c0 3.7-3 6.6-5 9zM10 19.5h4V22h-4z" />
    <path d="M11 17c-4-7-3-13 1-16 4 3 5 9 1 16" />
  </svg>
  <Ship v-else aria-hidden="true" />
</template>
