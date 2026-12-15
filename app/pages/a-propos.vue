<script setup>
definePageMeta({ layout: 'default' })
const title = 'À propos et crédits – Cap Escapade'
const description = 'Comment sont préparés les guides, comment sont calculés les budgets et à qui appartiennent les photos de Cap Escapade.'
useSiteGraph({ path: '/a-propos', name: title, description })
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
const photos = [
  {
    "picture": "Colonnes du forum de Pompéi",
    "author": "Wknight94",
    "source": "https://commons.wikimedia.org/wiki/File:Pompeii_forum_columns.jpg",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    "picture": "Chenonceau",
    "author": "Ant°AM (Antoine Montulé)",
    "source": "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chenonceau_-_Reflets_fa%C3%A7ade_Est.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "picture": "Manarola",
    "author": "Vald0506",
    "source": "https://commons.wikimedia.org/wiki/File:Manarola%2C_Cinque_Terre%2C_Italy.jpg",
    "license": "CC BY 4.0",
    "url": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "picture": "Colisée de Rome",
    "author": "Gilbert Bochenek",
    "source": "https://commons.wikimedia.org/wiki/File:Colosseum_at_sunset-Rome.JPG",
    "license": "CC BY 3.0",
    "url": "https://creativecommons.org/licenses/by/3.0/"
  },
  {
    "picture": "Pise",
    "author": "DnaX",
    "source": "https://commons.wikimedia.org/wiki/File:Piazza_dei_Miracoli_dalle_mura_al_tramonto.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "picture": "Chambord",
    "author": "Hunter Wardman",
    "source": "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Chambord_-_dusk%2C_water_reflection.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
]
</script>

<template>
  <div class="wrap py-14">
    <article class="mx-auto max-w-3xl">
      <h1 class="headline">À propos de Cap Escapade</h1>
      <p class="text-xl mt-7 leading-relaxed">Combien prévoir pour deux places en nacelle ? Peut-on rejoindre Rome pendant une escale ? Nos guides rassemblent les prix et les détails de trajet qui font la différence au moment de choisir.</p>
      <p class="mt-4 leading-relaxed">La rédaction de Cap Escapade, éditée par La Fabrique du Code, prépare ces comparatifs à partir des offres publiques, des horaires des transports et des informations des lieux visités. Les exemples de parcours et de budget sont des simulations. Chaque guide indique sa date de mise à jour et les sources à consulter pour votre départ. Pour signaler un changement, <a href="mailto:contact@lafabriqueducode.fr" class="subtle-link">écrivez à la rédaction</a>.</p>
      <h2 class="mt-10 mb-3 text-3xl">Les offres et les prix</h2>
      <p class="leading-relaxed">Les guides s’appuient sur les informations des prestataires et des offices de tourisme. Le calcul du budget multiplie un tarif adulte de référence par le nombre de voyageurs. Il ne tient pas compte des réductions, des changements de prix ou des frais sur place. La réservation et le paiement se font sur le site du vendeur. Quand une réservation peut nous rapporter une commission, la mention « Lien affilié » figure près du bouton concerné.</p>
      <h2 id="methode" class="mt-10 mb-3 text-3xl">Comment lire nos comparatifs ?</h2>
      <p class="leading-relaxed">Pour comparer les <NuxtLink to="/montgolfiere#compare" class="subtle-link">vols pour deux dans le Val de Loire</NuxtLink>, nous retenons deux places dans une nacelle partagée. Le prix d’un vol privatisé s’applique au groupe. Nous indiquons séparément les promotions relevées et les éventuelles options de remboursement.</p>
      <p class="mt-4 leading-relaxed">Pour une escale, nous distinguons le temps passé en ville du trajet depuis le quai. Notre <NuxtLink to="/escales-croisiere#heure-retour" class="subtle-link">calculateur de retour au navire</NuxtLink> utilise les durées que vous saisissez. Il ne consulte pas les horaires en direct. Les renseignements du port, des transporteurs et de votre compagnie sont à vérifier le jour du départ.</p>
      <h2 id="favoris" class="mt-10 mb-3 text-3xl">Vos favoris</h2>
      <p class="leading-relaxed">Les identifiants de vos guides préférés restent dans le stockage local de votre navigateur. Vous pouvez les retirer un par un depuis <NuxtLink to="/favoris" class="subtle-link">Mes favoris</NuxtLink> ou effacer les données du site dans votre navigateur.</p>
      <h2 id="credits" class="mt-10 mb-3 text-3xl">Crédits des images</h2>
      <p class="leading-relaxed">Le panorama du Val de Loire et la scène en ballon du guide d’Amboise sont des illustrations générées par IA. Les photographies suivantes proviennent de Wikimedia Commons. Elles ont été redimensionnées, converties en WebP et recadrées à l’affichage. Chaque version conserve la licence indiquée.</p>
      <ul class="mt-6">
        <li v-for="p in photos" :key="p.picture" class="border-t border-rule py-4">
          <a :href="p.source" class="subtle-link">{{ p.picture }}</a> · {{ p.author }} · <a :href="p.url" class="subtle-link">{{ p.license }}</a>
        </li>
      </ul>
    </article>
  </div>
</template>
