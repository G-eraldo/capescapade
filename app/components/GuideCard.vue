<script setup>
import { ArrowUpRight, MapPin, Clock3 } from '@lucide/vue'
import { euros } from '~/utils/catalog'
defineProps({ item: { type: Object, required: true } })
</script>

<template>
  <article class="group relative">
    <NuxtLink :to="item.path" class="block rounded-2xl">
      <div class="overflow-hidden relative rounded-2xl aspect-[1.58] bg-ink/5">
        <img :src="'/images/' + item.image + '-800.webp'" width="800" height="510" :alt="item.alt"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.045]" loading="lazy">
        <span v-if="item.formula" class="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-ink shadow-sm">{{ item.formula }}</span>
        <span v-else-if="!item.destination" class="absolute left-4 top-4 flex gap-1.5 items-center bg-white/95 text-[13px] px-3 py-1.5 rounded-full font-semibold">
          <ActivityIcon balloon class="size-4" /> Montgolfière
        </span>
      </div>
      <p v-if="!item.destination" class="flex items-center gap-1.5 mt-5 mb-2 text-sm text-stoneblue">
        <MapPin :size="15" class="text-rust" /> {{ item.place }}, {{ item.country }}
      </p>
      <div class="flex items-start gap-4 justify-between" :class="{ 'mt-4': item.destination }">
        <h3 class="text-[1.45rem] leading-[1.25] font-semibold group-hover:text-rust">{{ item.destination ? item.place : item.title }}</h3>
        <ArrowUpRight class="mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :size="22" />
      </div>
      <p v-if="item.destination" class="mt-1 text-stoneblue">{{ item.destination }}</p>
      <p class="mt-3 flex flex-wrap gap-y-1 gap-x-3 items-center text-sm text-stoneblue">
        <span class="inline-flex items-center gap-1.5"><Clock3 :size="15" /> {{ item.duration }}</span>
        <span class="size-1 rounded-full bg-ink/35" />
        <span v-if="item.destination"><strong class="text-ink">{{ euros(item.price * 2) }}</strong> pour deux</span>
        <span v-else>{{ item.slug === 'blois' ? 'Tarif habituel' : 'Dès' }} <strong class="font-bold text-ink">{{ euros(item.price) }}</strong> / adulte</span>
      </p>
      <p v-if="item.destination" class="mt-1 text-sm text-stoneblue">{{ item.cardOffer || item.offer }}</p>
    </NuxtLink>
    <FavoriteButton :item="item" class="absolute top-3.5 right-3.5 bg-white size-10 justify-center hover:bg-orange-50 shadow-sm" />
  </article>
</template>
