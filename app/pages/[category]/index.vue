<script setup>
definePageMeta({ layout: 'default', key: route => route.path })
import { guides, categories } from '#shared/guides.js'
import { euros } from '~/utils/catalog'
const slug = useRoute().params.category
if (!Object.hasOwn(categories, slug)) throw createError({ statusCode: 404 })
const category = categories[slug]
const items = guides.filter(g => g.category === slug)
const balloon = slug === 'montgolfiere'
const choices = balloon ? {
  amboise: 'Vous hésitez entre deux places et une nacelle privée ? Comparez le supplément et la prise en charge à l’hôtel.',
  chenonceau: 'Pour un cadeau à utiliser le week-end, vérifiez les jours autorisés et le coût de l’option de remboursement.',
  blois: 'Pour visiter Chambord le même jour, gardez l’après-midi libre et prévoyez le trajet depuis le lieu de rendez-vous.'
} : {
  'la-spezia': 'Pour les Cinque Terre, comparez le parcours accompagné à quatre villages et la visite libre de Vernazza et Manarola.',
  civitavecchia: 'Pour Rome, ajoutez au train le bus entre le navire et la gare. En car, vérifiez le point de reprise en ville.',
  livourne: 'Pise seule laisse plus de temps sur la place des Miracles. Le circuit combiné réserve une grande partie de la journée à Florence.'
}
const title = category.title + ' – Cap Escapade'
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
    <h2 class="sr-only">{{ balloon ? 'Les trois lieux de rendez-vous' : 'Les trois ports de départ' }}</h2>
    <GuideList class="mt-10" :items="items" />
    <section class="mt-14 pt-10 border-t border-rule" aria-labelledby="compare">
      <h2 id="compare" class="section-title">{{ balloon ? 'Où voler pour une première sortie à deux ?' : 'Quelle excursion choisir depuis votre port ?' }}</h2>
      <p class="mt-4 max-w-3xl leading-relaxed text-stoneblue">
        {{ balloon
          ? 'Les montants ci-dessous correspondent à deux places en nacelle partagée, hors trajet et promotions. Le vent détermine le parcours. Choisissez une base qui vous plaît aussi au sol.'
          : 'Chaque budget correspond à deux adultes pour la formule indiquée, hors repas, visites et transferts supplémentaires. Le temps de visite dépend de votre heure limite de retour à bord.' }}
      </p>
      <dl class="mt-7 border-y border-rule divide-y divide-rule">
        <div v-for="item in items" :key="item.slug" class="py-6 grid gap-3 md:grid-cols-[1fr_2fr_1fr] md:gap-6">
          <dt><NuxtLink class="subtle-link font-serif font-semibold text-xl" :to="item.path">{{ item.place }}</NuxtLink></dt>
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
      <template v-else>
        <h2 class="text-3xl">À quelle heure quitter la ville ?</h2>
        <p class="mt-4">Partez de l’heure de remontée à bord indiquée par votre compagnie. Retirez le trajet du terminal au navire, votre marge pour les imprévus, puis la durée du retour en train ou en car.</p>
        <p class="mt-4">Pour une remontée à bord à 18 h, avec 30 minutes de navette, 45 minutes de marge et 1 h 15 de train, le dernier départ compatible serait à 15 h 30. Visez le train précédent et comptez aussi le trajet à pied jusqu’à la gare. Remplacez ces durées par les horaires de votre escale.</p>
      </template>
    </section>
  </section>
</template>
