<script setup>
import { CONSENT_MAX_AGE } from '~/utils/consent.js'

const { enabled: analytics, choice, reopen } = useAnalyticsConsent()
const days = CONSENT_MAX_AGE / 86400000
const title = 'Confidentialité et cookies – Cap Escapade'
const description = 'Comment Cap Escapade traite vos données de connexion, vos favoris et vos choix de mesure d’audience. Modifiez votre choix ou contactez l’éditeur.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, robots: 'noindex, follow' })
</script>

<template>
  <article class="wrap max-w-3xl py-12 md:py-16 leading-relaxed privacy">
    <h1 class="headline">Confidentialité et cookies</h1>
    <p class="text-xl mt-7">Vous pouvez lire tous nos guides, comparer les budgets et enregistrer des favoris sans créer de compte ni accepter la mesure d’audience.</p>
    <p>Gérald François, entrepreneur individuel sous le nom La Fabrique du Code, est responsable des traitements de Cap Escapade. Vous trouverez ses coordonnées et celles de l’hébergeur dans les <NuxtLink class="subtle-link" to="/mentions-legales">mentions légales</NuxtLink>.</p>

    <section id="cookies" class="scroll-mt-6">
      <h2>Votre choix de mesure d’audience</h2>
      <template v-if="analytics">
        <p>Avec votre consentement, Google Analytics 4, fourni par Google Ireland Limited, nous aide à compter les visites et à comprendre quels guides sont consultés et quelles offres intéressent les lecteurs. Tant que vous n’acceptez pas ou si vous refusez, le site ne charge pas la balise de mesure de Google.</p>
        <div class="mt-5 rounded-2xl bg-[#f9efe6] p-5">
          <ClientOnly>
            <div aria-live="polite">{{ choice === 'accepted' ? 'Vous avez accepté la mesure d’audience.' : choice === 'refused' ? 'Vous avez refusé la mesure d’audience.' : 'Vous n’avez pas encore choisi.' }}</div>
          </ClientOnly>
          <button type="button" class="consent-btn mt-3" @click="reopen">Gérer les cookies</button>
        </div>
        <p>Votre navigateur enregistre votre accord ou votre refus et sa date dans le stockage local. Le site reconnaît ce choix pendant {{ days }} jours. Il vous le redemandera ensuite à la prochaine visite. Si vous effacez les données du site ou changez de navigateur, vous devrez choisir à nouveau.</p>
        <p>Pour retirer votre consentement, sélectionnez « Gérer les cookies » puis « Refuser ». Le site arrête la mesure et demande au navigateur de supprimer les cookies Analytics de ce domaine. Ce retrait vaut pour l’avenir.</p>
        <h2>Ce que reçoit Google après accord</h2>
        <p>Google mesure les consultations de pages, le défilement et les clics sur les liens externes. Pour un lien de réservation, la mesure peut comprendre l’adresse de destination et un identifiant indiquant le guide et le partenaire. Un clic ne nous indique pas si vous avez réservé.</p>
        <p>La balise reçoit notamment l’adresse et le titre de la page, la page d’origine, les identifiants de mesure et des renseignements sur votre appareil et votre navigateur. L’adresse IP sert notamment à déterminer une zone géographique approximative. Les signaux Google et la personnalisation publicitaire sont désactivés dans notre configuration.</p>
        <p>Les cookies <code>_ga</code> et <code>_ga_*</code> permettent de distinguer les visites et les sessions. Leur durée configurée est de 390 jours et peut être renouvelée lors des visites.</p>
        <p>Nous avons fixé la <a href="https://support.google.com/analytics/answer/7667196?hl=fr" class="subtle-link">durée de conservation</a> des données détaillées d’événements et des données utilisateur à 14 mois. Une nouvelle activité mesurée relance ce délai pour l’identifiant utilisateur. Les événements passés conservent leur échéance initiale. La plupart des rapports agrégés ne sont pas concernés par ce délai.</p>
        <p>Google peut traiter des données en dehors de l’Union européenne. Consultez ses <a href="https://policies.google.com/technologies/partner-sites?hl=fr" class="subtle-link">explications sur les données des sites partenaires</a> et les <a href="https://policies.google.com/privacy/frameworks?hl=fr" class="subtle-link">garanties applicables aux transferts</a>.</p>
      </template>
      <p v-else>La mesure d’audience est désactivée sur cette version du site. Aucun cookie de mesure ou de publicité n’est nécessaire pour lire les guides.</p>
    </section>

    <section>
      <h2>Connexion et hébergement</h2>
      <p>Quand vous ouvrez une page, votre navigateur transmet au serveur des données techniques, dont l’adresse IP, l’adresse demandée et les caractéristiques du navigateur. L’éditeur et son hébergeur IONOS en ont besoin pour acheminer les pages et assurer la sécurité du service. Ce traitement repose sur l’intérêt légitime de l’éditeur à maintenir le site accessible et à diagnostiquer les incidents.</p>
      <p>Pour servir une page, l’application utilise les données de connexion le temps de la requête. Elle ne tient pas de journal de navigation par visiteur. La fonction de journalisation des requêtes de Dokploy est désactivée. L’infrastructure d’hébergement peut produire des journaux techniques distincts pour le fonctionnement et la sécurité du serveur.</p>
    </section>

    <section>
      <h2>Recherche, budget et favoris</h2>
      <p>Le moteur de recherche et le calcul du budget fonctionnent dans votre navigateur. L’application n’enregistre pas vos recherches ni le nombre de voyageurs sur le serveur.</p>
      <p>Quand vous touchez un cœur, votre navigateur conserve l’identifiant du guide pour afficher vos favoris sur cet appareil. Cette fonction repose sur notre intérêt légitime à mémoriser la sélection que vous demandez. Vous pouvez retirer chaque guide sur la page <NuxtLink class="subtle-link" to="/favoris">Mes favoris</NuxtLink>. Les identifiants restent sur l’appareil jusqu’au retrait ou à l’effacement des données du site.</p>
    </section>

    <section>
      <h2>Réservation chez un prestataire</h2>
      <p>Après un clic sur une offre, vous quittez Cap Escapade. Le vendeur reçoit les données de connexion nécessaires à la visite de son site. Un lien signalé comme affilié peut aussi transmettre un identifiant de partenariat qui permet d’attribuer une commission à l’éditeur. Consultez les conditions du vendeur pour connaître les traceurs utilisés et vos choix sur son site.</p>
      <p>Vous communiquez vos coordonnées de réservation et vos informations de paiement directement au vendeur. Cap Escapade ne collecte pas vos données de carte bancaire.</p>
    </section>

    <section>
      <h2>Nous contacter et exercer vos droits</h2>
      <p>Si vous nous écrivez, l’éditeur utilise votre adresse et votre message pour répondre à votre demande, dans son intérêt légitime à traiter les échanges avec ses lecteurs. La durée utile dépend du suivi de la demande et, si nécessaire, des obligations légales ou de la défense de droits.</p>
      <p>Selon le traitement, vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur limitation ou leur portabilité et vous opposer aux traitements fondés sur l’intérêt légitime. Écrivez à <a class="subtle-link break-words" href="mailto:contact@lafabriqueducode.fr">contact@lafabriqueducode.fr</a> ou à La Fabrique du Code, 11 rue de la Gare, 80360 Guillemont, France. Vous pouvez aussi <a class="subtle-link" href="https://www.cnil.fr/fr/adresser-une-plainte">adresser une réclamation à la CNIL</a>.</p>
    </section>
  </article>
</template>

<style scoped>
.privacy { width: min(100% - 40px, 48rem); }
h2 { margin-top: 2.25rem; font-size: clamp(1.55rem, 3.8vw, 1.95rem); line-height: 1.25; }
p { margin-top: 0.9rem; }
</style>
