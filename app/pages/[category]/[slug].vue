<script setup>
import { ChevronRight, MapPin, Clock3, ArrowUpRight, Compass } from '@lucide/vue'
import { guides, categories } from '#shared/guides.js'

definePageMeta({ key: route => route.path })
const route = useRoute()
const item = guides.find(g => g.slug === route.params.slug && g.category === route.params.category)
if (!item) throw createError({ statusCode: 404 })

const loadArticle = import.meta.glob('../../data/guides/*.js', { import: 'default' })
const { table, sections, sources, relatedTip, ticket, notice, returnExample } = await loadArticle['../../data/guides/' + item.slug + '.js']()
const { published, updated } = item
// Le troisième champ désigne une référence à afficher aussi sous le comparatif.
const references = [[item.referenceLabel || item.partner + ' · ' + item.offer, item.url, table.includeOffer === false ? null : item.partner], ...sources]
const tableSources = references.filter(([, , label]) => label)
const category = categories[item.category]
const title = item.seoTitle + ' – Cap Escapade'
const related = guides.filter(g => g.category === item.category && g.slug !== item.slug)
const linkedGuide = related.find(g => g.slug === relatedTip?.slug)
const image = '/images/' + item.image + '.webp'
const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })
const updateLabel = dateFormat.format(new Date(updated))
useSiteGraph({ path: item.path, name: item.title, description: item.description, guide: item, category, references })
useSeoMeta({
  title, description: item.description, author: 'Cap Escapade',
  ogTitle: item.title, ogType: 'article', ogImage: 'https://capescapade.fr' + image,
  ogImageAlt: item.alt, ogDescription: item.description, articlePublishedTime: published, articleModifiedTime: updated
})
</script>

<template>
  <div class="wrap pb-16">
    <nav aria-label="Fil d’Ariane" class="flex flex-wrap gap-2.5 items-center text-sm text-stoneblue pt-7 sm:pt-10">
      <NuxtLink to="/" class="hover:text-rust">Accueil</NuxtLink>
      <ChevronRight :size="14" aria-hidden="true" />
      <NuxtLink :to="'/' + item.category" class="hover:text-rust">{{ category.label }}</NuxtLink>
      <ChevronRight :size="14" aria-hidden="true" />
      <span class="text-ink" aria-current="page">{{ item.place }}</span>
    </nav>
    <article>
      <h1 class="headline max-w-5xl mt-7 text-balance">{{ item.title }}</h1>
      <div class="flex items-center justify-between flex-wrap gap-3 mt-5 mb-7">
        <div class="flex gap-x-5 gap-y-2 flex-wrap text-sm text-stoneblue">
          <span class="flex gap-2 items-center"><MapPin :size="17" /> {{ item.place }}, {{ item.country }}</span>
          <span class="flex gap-2 items-center"><Clock3 :size="17" /> {{ item.duration }}</span>
        </div>
        <FavoriteButton :item="item" class="pill" v-slot="{ liked }">
          {{ liked ? 'Dans mes favoris' : 'Ajouter aux favoris' }}
        </FavoriteButton>
      </div>
      <img :src="image" :srcset="'/images/' + item.image + '-800.webp 800w, ' + image + ' 1536w'"
        sizes="(max-width: 700px) 100vw, 88vw" fetchpriority="high" :alt="item.alt"
        class="w-full aspect-[1.4] sm:aspect-[2.3] lg:aspect-[2.55] object-cover object-[center_18%] rounded-2xl">
      <div class="grid md:grid-cols-[minmax(0,1fr)_minmax(290px,32%)] mt-8 lg:mt-11 gap-x-9 xl:gap-x-18 items-start">
        <div>
          <p class="text-stoneblue text-sm leading-relaxed mb-4">Par <NuxtLink to="/a-propos" class="subtle-link" rel="author">Cap Escapade</NuxtLink>
            · Publié le <time :datetime="published">{{ dateFormat.format(new Date(published)) }}</time>
            <template v-if="published !== updated"> · Mis à jour le <time :datetime="updated">{{ updateLabel }}</time></template>
          </p>
          <p class="font-serif text-[1.32rem] leading-relaxed">{{ item.summary }}</p>
          <GuideNotice v-if="notice" :notice="notice" />
          <details class="my-6 border-y border-rule py-4">
            <summary class="font-semibold">Dans ce guide</summary>
            <nav aria-label="Sommaire du guide" class="mt-4 flex flex-col gap-3 text-sm text-stoneblue">
              <a class="subtle-link" href="#comparatif">{{ table.title }}</a>
              <a v-if="returnExample" class="subtle-link" href="#heure-retour">Calculer mon heure de retour</a>
              <a v-if="item.slug === 'la-spezia'" class="subtle-link" href="#train-card">Calculer le coût des trajets et de la Train Card</a>
              <a v-for="([heading], i) in sections" :key="heading" :href="'#conseil-' + (i + 1)" class="subtle-link">{{ heading }}</a>
              <a class="subtle-link" href="#sources">Sources et tarifs</a>
            </nav>
          </details>
        </div>
        <div class="mb-9 md:mb-0 md:col-start-2 md:row-start-1 md:row-span-2 md:self-start md:sticky md:top-6">
          <BookingPanel :item="item" />
        </div>
        <div class="min-w-0 max-w-3xl">
          <section id="comparatif" class="scroll-mt-6">
            <h2 class="text-[1.75rem] leading-tight mb-5" id="table-title">{{ table.title }}</h2>
            <div class="overflow-hidden rounded-xl border border-rule bg-white">
              <table class="w-full text-left text-sm lg:text-base" aria-labelledby="table-title">
                <thead class="bg-ink text-paper">
                  <tr><th v-for="label in table.head" :key="label" scope="col">{{ label }}</th></tr>
                </thead>
                <tbody>
                  <tr v-for="[row, price, other] in table.rows" :key="row" class="border-t border-rule first:border-0">
                    <th scope="row" class="font-medium">{{ row }}</th><td>{{ price }}</td><td>{{ other }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="text-sm mt-3 text-stoneblue leading-relaxed">{{ table.note }}</p>
            <p class="text-sm mt-3 text-stoneblue leading-relaxed">
              <span class="font-medium">Sources du comparatif</span>
              <template v-for="[, href, label] in tableSources" :key="href">
                · <a class="subtle-link" :href="href" target="_blank" rel="noopener">{{ label }}</a>
              </template>
            </p>
          </section>
          <TrainCardCalculator v-if="item.slug === 'la-spezia'" />
          <div class="bg-[#f9efe6] p-5 sm:p-6 rounded-xl mt-7">
            <h2 class="flex gap-2 items-center text-xl mb-2 font-semibold"><Compass :size="19" class="text-rust" /> Notre conseil</h2>
            <p class="leading-relaxed">{{ item.tip }}</p>
            <NuxtLink v-if="returnExample" to="/escales-croisiere#compare" class="inline-block mt-3 subtle-link font-medium">Comparer les budgets des autres escales</NuxtLink>
            <NuxtLink v-else-if="item.category === 'escales-croisiere'" to="/escales-croisiere#heure-retour" class="inline-block mt-3 subtle-link font-medium">Calculer mon heure de retour au navire</NuxtLink>
            <NuxtLink v-else to="/montgolfiere#compare" class="inline-block mt-3 subtle-link font-medium">Comparer les trois vols pour deux dans le Val de Loire</NuxtLink>
          </div>
          <ReturnPlanner v-if="returnExample" :example="returnExample" class="mt-9" />
          <section v-for="([heading, ...paragraphs], i) in sections" :id="'conseil-' + (i + 1)" :key="heading" class="mt-10 scroll-mt-6">
            <h2 class="text-[1.7rem] leading-tight mb-3">{{ heading }}</h2>
            <p v-for="body in paragraphs" :key="body" class="text-[1.06rem] text-stoneblue leading-[1.8] mt-3">{{ body }}</p>
            <div v-if="ticket?.after === i + 1" class="mt-5 border-l-2 border-rust pl-4">
              <a :id="'affiliate-getyourguide-ticket-' + item.slug" :href="ticket.url" target="_blank"
                rel="sponsored noopener" class="subtle-link font-semibold">
                {{ ticket.label }} sur GetYourGuide <ArrowUpRight class="inline" :size="16" aria-hidden="true" />
              </a>
              <p class="text-sm mt-2 text-stoneblue">{{ ticket.note || 'Billet vendu séparément du vol.' }} Lien affilié pouvant donner lieu à une commission pour Cap Escapade.</p>
            </div>
            <p v-if="linkedGuide && relatedTip.after === i + 1" class="mt-4 text-[1.06rem] leading-[1.8] text-stoneblue">
              {{ relatedTip.text }} <NuxtLink class="subtle-link font-medium text-ink" :to="linkedGuide.path">{{ relatedTip.label }}</NuxtLink>.
            </p>
          </section>
          <section id="sources" class="border-t border-rule mt-10 pt-6 flex flex-col gap-3 items-start scroll-mt-6">
            <h2 class="text-2xl">Sources et tarifs</h2>
            <p class="text-sm text-stoneblue">Informations consultées le {{ updateLabel }}. Les prix et horaires peuvent changer. Vérifiez les conditions de votre date avant de réserver.</p>
            <a v-for="[label, href] in references" :key="href"
              class="subtle-link flex items-center gap-1 text-sm" :href="href" target="_blank" rel="noopener">
              {{ label }} <ArrowUpRight :size="15" aria-hidden="true" />
            </a>
          </section>
        </div>
      </div>
    </article>
    <section class="mt-15 pt-10 border-t border-rule">
      <h2 class="section-title mb-7">À découvrir aussi</h2>
      <GuideList :items="related" />
    </section>
  </div>
</template>

<style scoped>
th, td { padding: .85rem clamp(.45rem, 1.15vw, 1.1rem); overflow-wrap: anywhere; }
td { font-variant-numeric: tabular-nums; }
thead th { font-weight: 600; }
@media (max-width: 390px) {
  table { font-size: .79rem; }
  th, td { padding: .7rem .4rem; }
}
@media (max-height: 740px) {
  .md\:sticky { position: static; }
}
</style>
