<script setup>
definePageMeta({ layout: 'default' })

const title = 'Mentions légales – Cap Escapade'
const description = 'Coordonnées de l’éditeur, du directeur de la publication et de l’hébergeur de Cap Escapade. Informations sur les réservations, les liens affiliés, les images et la mesure d’audience.'
const { enabled: analytics, reopen } = useAnalyticsConsent()
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, robots: 'noindex, follow' })
</script>

<template>
  <div class="wrap py-12 md:py-16">
    <article class="mx-auto max-w-4xl leading-relaxed">
      <h1 class="headline">Mentions légales</h1>
      <div class="mt-9 grid gap-9 border-y border-rule py-9 md:grid-cols-2 md:gap-12">
        <section>
          <h2 class="mb-4 text-3xl">Éditeur du site</h2>
          <p>Gérald François, entrepreneur individuel, édite <strong>capescapade.fr</strong> sous le nom commercial La Fabrique du Code.</p>
          <address class="my-4 not-italic">
            11 rue de la Gare, 80360 Guillemont, France<br>
            <a class="subtle-link break-words" href="mailto:contact@lafabriqueducode.fr">contact@lafabriqueducode.fr</a><br>
            <a class="subtle-link" href="tel:+33767265366">07 67 26 53 66</a>
          </address>
          <p>RCS Amiens 994 074 458<br>SIRET 994 074 458 00021</p>
          <p class="mt-4">Gérald François est directeur de la publication.</p>
        </section>
        <section>
          <h2 class="mb-4 text-3xl">Hébergement</h2>
          <p>L’éditeur administre le serveur privé virtuel de Cap Escapade chez IONOS.</p>
          <address class="mt-4 not-italic">
            IONOS SARL<br>
            7 place de la Gare, 57200 Sarreguemines, France<br>
            <a class="subtle-link" href="tel:+33805542180">0805 54 21 80</a>
          </address>
        </section>
      </div>
      <section class="mt-9 max-w-3xl">
        <h2 class="mb-3 text-3xl">Réservations et affiliation</h2>
        <p>Cap Escapade publie des guides de voyage. Vous réservez et réglez votre activité sur le site du prestataire ou de la plateforme de réservation. Vérifiez le prix, les horaires et les conditions d’annulation sur ce site avant de payer.</p>
        <p class="mt-3">Lorsqu’un lien peut rapporter une commission à Cap Escapade, la mention « Lien affilié » apparaît près du bouton de réservation.</p>
      </section>
      <section class="mt-9 max-w-3xl">
        <h2 class="mb-3 text-3xl">Contenus et crédits</h2>
        <p>Les textes, images et marques restent la propriété de leurs titulaires respectifs. Les <NuxtLink class="subtle-link" to="/a-propos#credits">crédits des images</NuxtLink> précisent les auteurs et les licences applicables aux photographies.</p>
      </section>
      <section class="mt-9 max-w-3xl">
        <h2 class="mb-3 text-3xl">Favoris</h2>
        <p>Votre navigateur conserve la liste des guides que vous enregistrez sur cet appareil. Vous pouvez <NuxtLink class="subtle-link" to="/a-propos#favoris">consulter les instructions pour supprimer vos favoris</NuxtLink>.</p>
      </section>
      <section id="cookies" class="mt-9 max-w-3xl scroll-mt-6">
        <h2 class="mb-3 text-3xl">Cookies et mesure d’audience</h2>
        <p>Consultez notre <NuxtLink class="subtle-link" to="/confidentialite#cookies">politique de confidentialité</NuxtLink> pour comprendre la mesure d’audience, les données de connexion et vos droits.</p>
        <button v-if="analytics" type="button" class="consent-btn mt-4" @click="reopen">Modifier mon choix</button>
      </section>
    </article>
  </div>
</template>
