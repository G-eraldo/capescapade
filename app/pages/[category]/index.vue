<script setup>
definePageMeta({ layout: 'default', key: route => route.path })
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
  'la-spezia': 'Pour les Cinque Terre en train, comparez trois billets par personne à la Train Card pour Vernazza et Manarola. Le budget ci-contre correspond à la sortie accompagnée.',
  civitavecchia: 'Pour Rome en train, le bus du quai à la gare s’ajoute au billet ferroviaire. Pour le car direct, prenez la navette vers Largo della Pace.',
  naples: 'Pour visiter Pompéi, descendez à Pompei Scavi sur la ligne de Sorrente. Vérifiez deux retours vers Garibaldi et ajoutez le trajet entre la gare et le port.',
  livourne: 'Pise seule laisse plus de temps sur la place des Miracles. Le circuit combiné réserve une grande partie de la journée à Florence.'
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
    <p class="eyebrow mb-4">{{ items[0].country }}</p>
    <h1 class="headline">{{ category.title }}</h1>
    <p class="mt-5 max-w-2xl text-lg leading-relaxed text-stoneblue">{{ category.text }}</p>
    <nav v-if="balloon" aria-label="Choisir un vol" class="mt-6 flex flex-wrap gap-3 text-sm font-medium">
      <NuxtLink class="pill" to="/montgolfiere/amboise">Vol privé à Amboise</NuxtLink>
      <NuxtLink class="pill" to="/montgolfiere/chenonceau">Week-end à Chenonceau</NuxtLink>
      <NuxtLink class="pill" to="/montgolfiere/blois">Blois et Chambord le même jour</NuxtLink>
    </nav>
    <h2 class="sr-only">{{ balloon ? 'Les lieux de rendez-vous' : 'Les ports de départ' }}</h2>
    <GuideList class="mt-10" :items="items" />
    <section class="mt-14 pt-10 border-t border-rule" aria-labelledby="compare">
      <h2 id="compare" class="section-title">{{ balloon ? 'Combien coûte un vol en montgolfière pour deux dans le Val de Loire ?' : 'Quelle excursion choisir depuis votre port ?' }}</h2>
      <p class="mt-4 max-w-3xl leading-relaxed text-stoneblue">
        {{ balloon
          ? 'Dans les trois offres comparées par Cap Escapade, deux places en nacelle partagée coûtent entre ' + euros(Math.min(...budgets)) + ' et ' + euros(Math.max(...budgets)) + ', hors trajet et promotions ponctuelles. Ce sont des tarifs de référence pour le vol seul. Chaque guide précise le prestataire, la date du relevé et les conditions du billet.'
          : 'Chaque budget correspond à deux adultes pour la formule indiquée. Ajoutez les repas, les entrées et les transferts qui restent à votre charge. Le temps de visite dépend de votre heure limite de retour à bord.' }}
      </p>
      <dl class="mt-7 border-y border-rule divide-y divide-rule">
        <div v-for="item in items" :key="item.slug" class="py-6 grid gap-3 md:grid-cols-[1fr_2fr_1fr] md:gap-6">
          <dt><NuxtLink class="subtle-link font-serif font-semibold text-xl" :to="item.path">{{ item.slug === 'blois' ? 'Blois et Chambord' : item.place }}</NuxtLink></dt>
          <dd class="leading-relaxed">{{ choices[item.slug] }}</dd>
          <dd class="md:text-right">
            <strong class="font-serif text-xl">{{ euros(item.price * 2) }}</strong>
            <span class="block text-sm mt-1 text-stoneblue">{{ item.partner }} · {{ item.offer }}</span>
          </dd>
        </div>
      </dl>
    </section>
    <section class="mt-12 max-w-3xl leading-relaxed">
      <template v-if="balloon">
        <h2 class="text-3xl">Un vol le matin ou en fin de journée ?</h2>
        <p class="mt-4">Si vous dormez sur place, un départ à l’aube libère l’après-midi pour un château. Gardez une marge entre l’heure de retour annoncée et votre billet de visite. L’atterrissage peut se faire loin du terrain d’envol.</p>
        <p class="mt-4">Si vous arrivez le jour même, un vol du soir peut mieux convenir. Demandez à l’équipe l’heure et le lieu de rendez-vous avant de réserver le train du retour. Pour un séjour court, faites préciser les conditions de report si la météo impose de rester au sol.</p>
      </template>
      <ReturnPlanner v-else />
    </section>
  </section>
</template>
