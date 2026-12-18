<script setup>
import { ArrowDown, ArrowLeft, ArrowRight, Clock3, MapPin } from '@lucide/vue'
import { ports } from '#shared/guides.js'

const index = ref(0)
const slide = computed(() => ports[index.value])
function move(step) {
  index.value = (index.value + step + ports.length) % ports.length
}
</script>

<template>
  <section class="hero relative overflow-hidden isolate flex flex-col text-white bg-ink" aria-label="Destinations à découvrir">
    <Transition name="photo">
      <img :key="slide.image" :src="'/images/' + slide.image + '.webp'" :alt="slide.alt" fetchpriority="high"
        class="absolute inset-0 w-full h-full -z-20 object-cover" sizes="100vw" :srcset="'/images/' + slide.image + '-800.webp 800w, /images/' + slide.image + '.webp 1536w'">
    </Transition>
    <div class="shade absolute inset-0 -z-10" />
    <div class="wrap flex-1 flex flex-col items-start justify-center hero-inner">
      <h1>Vos escales de croisière<br> <em class="font-normal">en Méditerranée</em></h1>
      <p class="mt-5 max-w-[32rem] text-[1.05rem] sm:text-[1.19rem] leading-[1.55] text-white/95">
        Que visiter en une journée depuis le port ? Comparez les trajets et le budget pour deux, puis calculez quand repartir pour le navire.
      </p>
      <div class="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
        <a href="#escapades" class="action">Choisir mon port <ArrowDown :size="19" /></a>
        <NuxtLink to="/escales-croisiere#heure-retour" class="inline-flex items-center gap-2 font-semibold py-2 underline-offset-4 hover:underline">
          <Clock3 :size="19" /> Calculer mon retour
        </NuxtLink>
      </div>
    </div>
    <div class="absolute inset-x-0 bottom-5 sm:bottom-8">
      <div class="wrap flex items-center justify-between">
        <div class="flex items-center gap-2" role="group" aria-label="Choisir le paysage">
          <button v-for="(item, idx) in ports" :key="item.image" class="slide-button py-4" :aria-pressed="index === idx"
            :aria-label="'Afficher ' + item.photoPlace" @click="index = idx"><span /></button>
        </div>
        <div class="flex items-center gap-2.5">
          <span aria-live="polite">
            <NuxtLink :to="slide.path" class="flex gap-2 items-center mr-1 sm:mr-3 font-medium text-sm hover:underline underline-offset-4">
              <MapPin :size="17" /> {{ slide.photoPlace }}, {{ slide.country }}
            </NuxtLink>
          </span>
          <button class="hero-arrow" aria-label="Paysage précédent" @click="move(-1)"><ArrowLeft :size="20" /></button>
          <button class="hero-arrow" aria-label="Paysage suivant" @click="move(1)"><ArrowRight :size="20" /></button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { min-height:clamp(500px, 38.6vw, 650px); }
.hero-inner { padding-block: 4.25rem 6.5rem; }
.hero h1 { font-size:clamp(2.7rem, 4.85vw, 5rem); line-height:1.07; letter-spacing:-.05em; }
.hero h1 em { letter-spacing:-.06em; }

.shade { background: linear-gradient(90deg, rgba(7,26,40,.82),rgba(7,26,40,.53) 41%,rgba(8,27,42,.05) 80%), linear-gradient(0deg,rgba(8,26,38,.66),transparent 30%); }
.hero-arrow { border:1px solid #ffffffb3; width:42px; height:42px; border-radius:50%; display:grid; place-items:center; background:#0f273622; }
.hero-arrow:hover { background:white; color:var(--color-ink); }
.slide-button span { display:block; width:24px; height:3px; border-radius:3px; background:#ffffff75; transition:width .25s,background .25s; }
.slide-button[aria-pressed=true] span { background:white; width:42px; }
.photo-enter-active, .photo-leave-active { transition:opacity .45s; }
.photo-leave-active { z-index:-15; }
.photo-enter-from, .photo-leave-to { opacity:0; }
@media(max-width: 1000px){
  .hero {min-height:475px}
}
@media(max-width: 740px){
  .hero {min-height:535px}
  .hero-inner { justify-content:end; padding: 8rem 0 5.8rem; }
  .hero h1 {font-size:clamp(1.7rem, 7.7vw, 3.5rem)}
  .hero p {font-size:1rem; margin-top:1rem; max-width:24rem}
  .hero .action { font-size:.94rem; padding:.86rem 1.15rem; }
  .shade {background:linear-gradient(0deg,rgba(12,33,48,.85),rgba(12,33,48,.62) 64%,transparent 93%)}
  .slide-button span {width:12px}
  .slide-button[aria-pressed=true] span {width:23px}
  .hero-arrow {width:36px;height:36px}
}
@media(max-width:435px) { .slide-button {display:none} }
</style>
