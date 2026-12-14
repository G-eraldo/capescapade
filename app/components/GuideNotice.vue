<script setup>
import { Info } from '@lucide/vue'

const props = defineProps({ notice: { type: Object, required: true } })
// Reprendre l’heure du rendu serveur pendant l’hydratation, même à la limite d’une période.
const now = useState('guide-notice-time', () => Date.now())
const periods = computed(() => props.notice.periods.filter(period => Date.parse(period.until) > now.value))
let timer

function refresh() {
  clearTimeout(timer)
  now.value = Date.now()
  if (!periods.value.length) return
  const next = Math.min(...periods.value.map(period => Date.parse(period.until)))
  timer = setTimeout(refresh, Math.min(next - now.value, 86_400_000))
}

onMounted(() => {
  refresh()
  document.addEventListener('visibilitychange', refresh)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('visibilitychange', refresh)
})
</script>

<template>
  <section v-if="periods.length" aria-labelledby="guide-notice" class="mt-6 rounded-xl bg-[#f9efe6] p-5 sm:p-6 leading-relaxed">
    <h2 id="guide-notice" class="flex items-center gap-2 text-xl font-semibold leading-tight">
      <Info class="text-rust" :size="20" aria-hidden="true" /> {{ notice.title }}
    </h2>
    <p class="mt-3">{{ notice.detail }}</p>
    <ul class="my-3 list-disc pl-5 font-semibold marker:text-rust">
      <li v-for="period in periods" :key="period.until">{{ period.label }}</li>
    </ul>
    <p>{{ notice.advice }}</p>
    <div class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      <a v-for="[label, href] in notice.links" :key="href" :href="href" class="subtle-link">{{ label }}</a>
    </div>
  </section>
</template>
