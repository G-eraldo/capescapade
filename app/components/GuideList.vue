<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <div class="grid gap-x-6 xl:gap-x-8 gap-y-10 sm:grid-cols-2"
    :class="items.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'">
    <GuideCard v-for="item in items" :key="item.slug" :item="item" />
  </div>
</template>
