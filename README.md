# Cap Escapade

Guide francophone de vols en montgolfière et d’escales de croisière. L’application Nuxt 4 utilise JavaScript, Vue, Tailwind CSS et Pinia. Les données, les polices et les images sont locales. Aucun compte externe ni secret n’est nécessaire au démarrage.

## Travailler en local

Avec Node 24 et npm, lancer `npm ci` sur une nouvelle copie du projet, puis `npm run dev`. Nuxt affiche l’adresse locale dans le terminal.

- `npm test` contrôle les données, la recherche, les chemins et les médias.
- `npm run build` construit la version serveur. `npm run preview` la lance en local.
- `npm run generate` produit le site statique dans `.output/public`.

## Publier un guide

Modifier [shared/guides.js](shared/guides.js). Chaque objet contient une catégorie, un identifiant unique, des informations pratiques, un tarif adulte, une offre source et un texte. Les rubriques, la recherche, les favoris et le plan du site se mettent à jour à partir de cette liste. Ajouter dans `public/images/` les deux versions WebP du visuel, par exemple `rome.webp` et `rome-800.webp`. Reporter les crédits sur [la page à propos](app/pages/a-propos.vue).

## Activer l’affiliation

Les boutons utilisent actuellement les adresses publiques des prestataires. Aucun revenu ne peut être attribué à ces liens ordinaires. Après validation par un partenaire, ajouter la propriété facultative `affiliateUrl` au guide concerné avec le lien HTTPS complet généré dans son tableau de bord. Conserver `url` pour la source éditoriale. Utiliser une campagne par guide. Le bouton affiche alors une mention d’affiliation et reçoit l’attribut `rel="sponsored noopener"`.

## Avant la mise en ligne

- Vérifier les prix et les conditions du jour auprès des prestataires puis actualiser la date du relevé dans la [page de guide](app/pages/[category]/[slug].vue).
- Vérifier les coordonnées de La Fabrique du Code et de l’hébergeur IONOS dans les [mentions légales](app/pages/mentions-legales.vue).
- Les URL canoniques, le fichier robots.txt et le plan XML utilisent déjà `https://capescapade.fr`. L’achat du domaine, le DNS, le déploiement et Search Console sont séparés du projet local.
- Les favoris restent dans le stockage local du navigateur. Aucun outil publicitaire n’est installé.
- Google Analytics 4 (sans Google Tag Manager) s’active uniquement si la variable d’environnement `NUXT_PUBLIC_GA_ID` contient un identifiant de mesure `G-…`. Elle alimente `runtimeConfig.public.gaId` au démarrage du serveur, sans recompilation. L’identifiant n’est pas écrit dans le code : il se règle dans Dokploy. Variable vide ou absente : ni bandeau, ni lien « Gérer les cookies », ni script Google, et les mentions légales indiquent l’absence de mesure d’audience.
- Avec un identifiant, gtag.js ne se charge qu’après un clic sur « Accepter » dans le bandeau de consentement. Le choix est conservé six mois dans le stockage local et reste modifiable par le lien « Gérer les cookies » du pied de page ou dans les [mentions légales](app/pages/mentions-legales.vue).

Les [notes sur les visuels](VISUELS.md) documentent la provenance des deux illustrations et les licences des photos.
