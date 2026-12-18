<script setup>
definePageMeta({ layout: 'default' })
const title = 'À propos de Cap Escapade – Éditeur et méthode'
const description = 'Qui édite Cap Escapade ? Découvrez comment nous comparons les trajets depuis le port, calculons les budgets et estimons la marge de retour au navire.'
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
  },
  {
    "picture": "Vieux-Port de Marseille",
    "author": "Clément Bardot",
    "source": "https://commons.wikimedia.org/wiki/File:Vieux-Port_de_Marseille,_France.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "picture": "Vue de Barcelone",
    "author": "zenilorac",
    "source": "https://commons.wikimedia.org/wiki/File:Vista_de_Barcelona.jpg",
    "license": "CC BY 2.0",
    "url": "https://creativecommons.org/licenses/by/2.0/"
  }
]
</script>

<template>
  <div class="wrap py-14">
    <article class="mx-auto max-w-3xl">
      <h1 class="headline">À propos de Cap Escapade</h1>
      <p class="text-xl mt-7 leading-relaxed">À quelle heure faut-il quitter Pompéi pour retrouver le navire à Naples ? Combien de temps reste-t-il pour visiter Rome une fois les trajets déduits ? Cap Escapade vous aide à préparer vos escales en Méditerranée, en autonomie ou avec un guide.</p>
      <p class="mt-4 leading-relaxed"><strong>Gérald François</strong>, entrepreneur individuel sous le nom commercial La Fabrique du Code, édite <strong>capescapade.fr</strong> et en assure la direction de publication. Ses coordonnées figurent dans les <NuxtLink to="/mentions-legales" class="subtle-link">mentions légales</NuxtLink>.</p>
      <h2 id="methode" class="mt-10 mb-3 text-3xl">Du quai au retour à bord</h2>
      <p class="leading-relaxed">Nous distinguons le temps passé en ville de celui passé dans les transports. Les guides s’appuient sur les informations des ports, les horaires publiés par les transporteurs et les conditions des visites. Les exemples sont des simulations. Les sources et la date de vérification figurent dans chaque guide.</p>
      <p class="mt-4 leading-relaxed">Pour le retour, partez de l’heure limite de remontée à bord indiquée par la compagnie. Si vous devez être à bord à 18 h, avec 1 h 15 de trajet, 30 minutes pour rejoindre le navire et 45 minutes de marge, il faut quitter votre lieu de visite au plus tard à <strong>15 h 30</strong>.</p>
      <p class="mt-4 leading-relaxed">Dans le <NuxtLink to="/escales-croisiere#heure-retour" class="subtle-link">calculateur de retour</NuxtLink>, remplacez ces durées par les vôtres. Comptez la marche, les files et les correspondances. Le calculateur utilise vos saisies. Vérifiez le quai et les horaires du jour et prévoyez un autre retour possible.</p>
      <h2 class="mt-10 mb-3 text-3xl">Budget et liens affiliés</h2>
      <p class="leading-relaxed">Le <NuxtLink to="/escales-croisiere#compare" class="subtle-link">budget pour deux</NuxtLink> double le tarif adulte de la formule indiquée. Un car peut inclure le transfert sans les entrées. Une visite guidée peut commencer sur place. Vérifiez le détail de chaque offre, les réductions et les frais à ajouter.</p>
      <p class="mt-4 leading-relaxed">Le prestataire utilisé pour le calcul peut différer du vendeur proposé pour la réservation. Certains liens vers Viator et GetYourGuide peuvent rapporter une commission à Cap Escapade. Ils portent la mention « Lien affilié ». Vous réservez et payez chez le vendeur.</p>
      <p class="mt-4 leading-relaxed">Nous conservons également un <NuxtLink to="/montgolfiere#compare" class="subtle-link">comparatif des vols en montgolfière en Val de Loire</NuxtLink>. Les tarifs pour deux correspondent à des places en nacelle partagée. Les vols privés sont facturés par groupe.</p>
      <h2 class="mt-10 mb-3 text-3xl">Signaler une correction</h2>
      <p class="leading-relaxed">Un tarif, une navette ou un point de rendez-vous a changé ? <a href="mailto:contact@lafabriqueducode.fr" class="subtle-link">Écrivez à la rédaction</a> en indiquant le guide, la date et si possible le lien vers la nouvelle information.</p>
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
