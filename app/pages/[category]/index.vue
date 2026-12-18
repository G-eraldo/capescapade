<script setup>
definePageMeta({ layout: 'default', key: route => route.path })
import { Clock3, Wallet, ArrowUpRight } from '@lucide/vue'
import { guides, categories } from '#shared/guides.js'
import { euros } from '~/utils/catalog'
const slug = useRoute().params.category
if (!Object.hasOwn(categories, slug)) throw createError({ statusCode: 404 })
const category = categories[slug]
const items = guides.filter(g => g.category === slug)
const balloon = slug === 'montgolfiere'
const budgets = items.map(item => item.price * 2)
const choices = balloon ? {
  amboise: 'Rendez-vous à confirmer auprès de Manawa, qui indique l’office de tourisme. Pour une nacelle privée, comptez dès 949 € par groupe. Faites préciser les conditions de report par écrit.',
  chenonceau: 'Rendez-vous à Saint-Georges-sur-Cher pour le vol Viator. Pour un cadeau en direct, le billet 7 j/7 de Loire et Montgolfière accepte le week-end. L’option de remboursement ajoute 50 € pour deux.',
  blois: 'Aérocom confirme le rendez-vous par SMS. Pour un départ près du domaine, le billet de Chambord Montgolfière revient à 498 € pour deux. Le vent détermine le parcours.'
} : {
  'la-spezia': 'Pour les Cinque Terre en train, comparez trois billets par personne à la Train Card pour Vernazza et Manarola. Le budget indiqué correspond à la sortie accompagnée.',
  civitavecchia: 'Pour Rome en train, le bus du quai à la gare s’ajoute au billet ferroviaire. Pour le car direct, prenez la navette vers Largo della Pace.',
  naples: 'Pour visiter Pompéi, descendez à Pompei Scavi sur la ligne de Sorrente. Vérifiez deux retours vers Garibaldi et ajoutez le trajet entre la gare et le port.',
  livourne: 'Pour Pise seule, comptez 20 € à deux si chaque train coûte 3 €, ou 60 € en car. Ajoutez la navette du port dans les deux cas.',
  marseille: 'À la porte 4, la navette gratuite rejoint la Joliette. Comptez ensuite environ 25 minutes à pied jusqu’au Vieux-Port. Le bus 35T a ses propres horaires.',
  barcelone: 'Depuis Adossat, le Cruise Bus rejoint le World Trade Center. Avant de réserver la basilique, comptez aussi le métro et le temps de rejoindre votre entrée.'
}
const title = (balloon ? 'Montgolfière aux châteaux de la Loire, prix pour deux' : category.title) + ' – Cap Escapade'
useSiteGraph({ path: '/' + slug, name: category.title, description: category.text, items, category })
useSeoMeta({ title, description: category.text, ogTitle: title, ogDescription: category.text, ogImage: 'https://capescapade.fr/images/' + items[0].image + '.webp' })
</script>

<template>
  <section class="wrap py-12 md:py-18">
    <nav aria-label="Fil d’Ariane" class="flex flex-wrap gap-2 text-sm text-stoneblue mb-6">
      <NuxtLink to="/" class="hover:text-rust">Accueil</NuxtLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ category.label }}</span>
    </nav>
    <p class="eyebrow mb-4">{{ balloon ? items[0].country : 'Méditerranée' }}</p>
    <h1 class="headline">{{ category.title }}</h1>
    <p class="mt-5 max-w-2xl text-lg leading-relaxed text-stoneblue">{{ category.text }}</p>
    <nav v-if="balloon" aria-label="Choisir un vol" class="mt-6 flex flex-wrap gap-3 text-sm font-medium">
      <NuxtLink class="pill" to="/montgolfiere/amboise">Vol privé à Amboise</NuxtLink>
      <NuxtLink class="pill" to="/montgolfiere/chenonceau">Week-end à Chenonceau</NuxtLink>
      <NuxtLink class="pill" to="/montgolfiere/blois">Blois et Chambord le même jour</NuxtLink>
    </nav>
    <nav v-else aria-label="Outils pour votre escale" class="mt-6 flex flex-wrap gap-3">
      <a class="pill" href="#compare"><Wallet :size="17" /> Budget pour deux</a>
      <a class="pill" href="#heure-retour"><Clock3 :size="17" /> Calculer mon retour</a>
    </nav>
    <template v-if="balloon">
      <h2 class="sr-only">Les lieux de rendez-vous</h2>
      <GuideList class="mt-10" :items="items" />
    </template>
    <section class="mt-10 pt-9 border-t border-rule" aria-labelledby="compare">
      <h2 id="compare" class="section-title">{{ balloon ? 'Combien coûte un vol en montgolfière pour deux dans le Val de Loire ?' : 'Du port à la visite, que comprend le prix ?' }}</h2>
      <p class="mt-4 max-w-3xl leading-relaxed text-stoneblue">
        {{ balloon
          ? 'Dans les trois offres comparées par Cap Escapade, deux places en nacelle partagée coûtent entre ' + euros(Math.min(...budgets)) + ' et ' + euros(Math.max(...budgets)) + ', hors trajet et promotions ponctuelles. Ce sont des tarifs de référence pour le vol seul. Chaque guide précise le prestataire, la date du relevé et les conditions du billet.'
          : 'Chaque montant correspond à une formule différente pour deux adultes. Ouvrez le guide du port pour comparer les alternatives, les frais à ajouter et le temps sur place.' }}
      </p>
      <dl class="mt-7 border-y border-rule divide-y divide-rule">
        <div v-for="item in items" :key="item.slug" class="py-6 grid gap-3 md:grid-cols-[1.1fr_1.6fr_1fr] xl:grid-cols-[1.4fr_2fr_1fr] md:gap-6 items-center">
          <dt v-if="balloon"><NuxtLink class="subtle-link font-serif font-semibold text-xl" :to="item.path">{{ item.slug === 'blois' ? 'Blois et Chambord' : item.place }}</NuxtLink></dt>
          <dt v-else>
            <NuxtLink :to="item.path" class="group flex items-center gap-4 md:block xl:flex">
              <img :src="'/images/' + item.image + '-800.webp'" alt="" width="96" height="80" class="rounded-xl object-cover w-20 h-16 md:mb-2 xl:mb-0">
              <span>
                <span class="flex items-center gap-1 font-serif text-xl font-semibold group-hover:text-rust">{{ item.place }} <ArrowUpRight :size="16" /></span>
                <span class="block text-stoneblue text-sm mt-1">{{ item.destination }}</span>
              </span>
            </NuxtLink>
          </dt>
          <dd class="leading-relaxed">
            {{ choices[item.slug] }}
            <NuxtLink v-if="item.slug === 'la-spezia'" :to="item.path + '#train-card'" class="block mt-2 text-sm font-medium subtle-link">Comparer billets et Train Card</NuxtLink>
          </dd>
          <dd class="md:text-right">
            <strong class="font-serif text-xl">{{ euros(item.price * 2) }}</strong>
            <span class="block text-sm mt-1 text-stoneblue">{{ item.formula || item.partner }} · {{ item.offer }}</span>
            <FavoriteButton v-if="!balloon" :item="item" class="mt-2 py-2 text-sm" v-slot="{ liked }">{{ liked ? 'Dans mes favoris' : 'Ajouter aux favoris' }}</FavoriteButton>
          </dd>
        </div>
      </dl>
    </section>
    <section class="mt-12 leading-relaxed" :class="{ 'max-w-3xl': balloon }">
      <template v-if="balloon">
        <h2 class="text-3xl">Un vol le matin ou en fin de journée ?</h2>
        <p class="mt-4">Si vous dormez sur place, un départ à l’aube libère l’après-midi pour un château. Gardez une marge entre l’heure de retour annoncée et votre billet de visite. L’atterrissage peut se faire loin du terrain d’envol.</p>
        <p class="mt-4">Si vous arrivez le jour même, un vol du soir peut mieux convenir. Demandez à l’équipe l’heure et le lieu de rendez-vous avant de réserver le train du retour. Pour un séjour court, faites préciser les conditions de report si la météo impose de rester au sol.</p>
      </template>
      <div v-else class="grid lg:grid-cols-[1.5fr_1fr] gap-8 xl:gap-16 border-t border-rule pt-10">
        <ReturnPlanner />
        <aside id="choisir" class="scroll-mt-8 lg:self-start p-6 sm:p-8 bg-[#f9efe6] rounded-2xl">
          <h2 class="text-2xl">Visite libre ou excursion ?</h2>
          <p class="mt-4">En autonomie, additionnez les trajets depuis le quai, les billets d’entrée et les transferts. Gardez une autre possibilité de retour si vous manquez le premier départ.</p>
          <p class="mt-4">Pour une excursion, vérifiez le point de rendez-vous et le lieu de dépose. Une arrivée au centre-ville peut encore vous laisser une navette à prendre avant de rejoindre le navire.</p>
          <NuxtLink to="/a-propos#methode" class="subtle-link inline-block mt-5 font-medium">Comment nous vérifions les trajets</NuxtLink>
        </aside>
      </div>
    </section>
  </section>
</template>
