<script setup>
import { ArrowDown, ArrowLeft, ArrowRight, MapPin } from '@lucide/vue'
const slides = [
  { image: 'val-de-loire', place: 'Val de Loire, France', to: '/montgolfiere', alt: 'Illustration d’une montgolfière au lever du soleil sur la Loire' },
  { image: 'manarola', place: 'Manarola, Italie', to: '/escales-croisiere/la-spezia', alt: 'Manarola à flanc de falaise dans les Cinque Terre' },
  { image: 'chenonceau', place: 'Chenonceau, France', to: '/montgolfiere/chenonceau', alt: 'Le château de Chenonceau au bord du Cher' }
]
const index = ref(0)
const slide = computed(() => slides[index.value])
function move(step) {
  index.value = (index.value + step + slides.length) % slides.length
}
</script>

<template>
  <section class="hero relative overflow-hidden isolate flex flex-col text-white bg-ink" aria-label="Destinations à découvrir">
    <Transition name="photo">
      <img :key="slide.image" :src="'/images/' + slide.image + '.webp'" :alt="slide.alt" fetchpriority="high"
        class="absolute inset-0 w-full h-full -z-20 object-cover" :class="{ 'loire': !index }">
    </Transition>
    <div class="shade absolute inset-0 -z-10" />
    <div class="wrap flex-1 flex flex-col items-start justify-center hero-inner">
      <h1 class="font-medium">Prenez le large,<br><em class="font-normal">prenez de la hauteur.</em></h1>
      <p class="mt-5 max-w-[32rem] text-[1.05rem] sm:text-[1.19rem] leading-[1.55] text-white/95">
        Nos guides pour préparer vos vols en montgolfière<br class="hidden sm:block"> et vos escales de croisière en Europe.
      </p>
      <a href="#escapades" class="action mt-7 sm:mt-8">Explorer les escapades <ArrowDown :size="19" /></a>
    </div>
    <div class="absolute inset-x-0 bottom-5 sm:bottom-8">
      <div class="wrap flex items-center justify-between">
        <div class="flex items-center gap-2" aria-label="Choisir le paysage">
          <button v-for="(item, idx) in slides" :key="item.image" class="slide-button py-4" :aria-pressed="index === idx"
            :aria-label="'Afficher ' + item.place" @click="index = idx"><span /></button>
        </div>
        <div class="flex items-center gap-2.5">
          <span aria-live="polite">
            <NuxtLink :to="slide.to" class="flex gap-2 items-center mr-1 sm:mr-3 font-medium text-sm hover:underline underline-offset-4">
              <MapPin :size="17" /> {{ slide.place }}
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
.hero h1 { font-size:clamp(3.2rem, 5.2vw, 5.6rem); line-height:1.07; letter-spacing:-.05em; }
.hero h1 em { letter-spacing:-.06em; }
.loire { object-position: 55% 0; }
.shade { background: linear-gradient(90deg, rgba(10,31,45,.68) 0%,rgba(13,36,51,.42) 35%,rgba(8,27,42,.02) 68%), linear-gradient(0deg,rgba(8,26,38,.44),transparent 30%); }
.hero-arrow { border:1px solid #ffffffb3; width:42px; height:42px; border-radius:50%; display:grid; place-items:center; background:#0f273622; }
.hero-arrow:hover { background:white; color:var(--color-ink); }
.slide-button span { display:block; width:24px; height:3px; border-radius:3px; background:#ffffff75; transition:width .25s,background .25s; }
.slide-button[aria-pressed=true] span { background:white; width:42px; }
.photo-enter-active, .photo-leave-active { transition:opacity .45s; }
.photo-leave-active { z-index:-15; }
.photo-enter-from, .photo-leave-to { opacity:0; }
@media(max-width: 1000px){
  .loire { object-position: 73% 0; }
  .hero {min-height:475px}
}
@media(max-width: 740px){
  .hero {min-height:535px}
  .hero-inner { justify-content:end; padding: 11rem 0 5.8rem; }
  .hero h1 {font-size:clamp(2rem, 9.5vw, 3.5rem)}
  .hero p {font-size:1rem; margin-top:1rem; max-width:24rem}
  .hero .action { font-size:.94rem; padding:.86rem 1.15rem; margin-top:1.4rem; }
  .loire { object-position:83% top; height:78%; mask-image:linear-gradient(black 68%,transparent) }
  .shade {background:linear-gradient(0deg,rgba(12,33,48,.85),rgba(12,33,48,.55) 52%,transparent 93%)}
  .slide-button span {width:12px}
  .slide-button[aria-pressed=true] span {width:23px}
  .hero-arrow {width:36px;height:36px}
}
@media(max-width:375px) { .slide-button {display:none} }
</style>
