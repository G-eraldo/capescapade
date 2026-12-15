# Cap Escapade

Guide francophone de vols en montgolfière et d’escales de croisière. L’application Nuxt 4 utilise JavaScript, Vue, Tailwind CSS et Pinia. Les données, les polices et les images sont locales. Aucun compte externe ni secret n’est nécessaire au démarrage.

## Travailler en local

Utiliser Node 22 et npm. Sur une nouvelle copie du projet, lancer `npm ci`, puis `npm run dev`.

- `npm test` contrôle les données, la recherche, les chemins, les médias, le consentement et les graphes Schema.org.
- `npm run build` construit le serveur Nitro. `npm run start` le lance sur le port 3000 par défaut.
- Dans un second terminal, `node tests/production.js http://127.0.0.1:3000` vérifie les réponses HTTP, le sitemap, les titres et les URL canoniques, les pages écartées de l’index, les liens Viator, le JSON-LD des pages publiques et une erreur 404. Le script ne suit pas les liens commerciaux.

## Mettre à jour un guide

Le catalogue [shared/guides.js](shared/guides.js) fournit la catégorie, le slug, le résumé, les titres, le tarif adulte, le prestataire et les liens. Les rubriques, la recherche, les favoris et le plan du site utilisent cette liste. Le fichier /llms.txt en reprend les pages éditoriales et les liens canoniques. Renseigner les dates de publication `published` et de révision `updated` dans le catalogue au format AAAA-MM-JJ. Seule une révision du contenu justifie de modifier la date du sitemap.

Le fichier correspondant dans [app/data/guides](app/data/guides) porte le nom du slug. Il contient le tableau, les sections, les sources et les liens associés. Dans `sources`, le troisième élément facultatif de chaque ligne est le libellé court qui affiche aussi la référence sous le tableau. Indiquer `table.includeOffer: false` si le tarif du prestataire ne sert pas au calcul du tableau. Utiliser uniquement des URL publiques sans identifiants de campagne dans les sources. Le champ `relatedTip` ajoute un lien vers un autre guide de la rubrique après la section numérotée par `after` (à partir de 1). Renseigner aussi le conseil correspondant dans le comparatif de la rubrique. Mettre à jour `updated` après relecture du contenu et des conditions. Conserver la période de validité des tarifs saisonniers. Vérifier les exemples de calcul quand un tarif change.

Pour un nouveau guide, ajouter les deux versions WebP du visuel dans `public/images/`, par exemple `rome.webp` et `rome-800.webp`. Reporter les crédits sur [la page à propos](app/pages/a-propos.vue). Les [notes sur les visuels](VISUELS.md) documentent la provenance des illustrations et les licences des photos.

## Activer les liens affiliés

Dans [shared/guides.js](shared/guides.js), renseigner `viator.affiliateUrl` avec le lien HTTPS généré par Viator pour l’activité indiquée dans `viator.url`. Conserver cette URL publique pour identifier la fiche. Une campagne par guide permet de distinguer les réservations. Un champ vide conserve le lien ordinaire, sans attribution de commission.

Le premier bouton des guides ouvre Viator. À Chenonceau, Viator fournit le tarif du calculateur. Les autres budgets indiquent le prestataire comparé ou, à Naples, le coût de la visite libre avec le train. Le champ facultatif `referenceLabel` précise la destination du lien secondaire. Pour activer l’affiliation du prestataire comparé, renseigner `affiliateUrl` directement sur le guide. Chaque lien rémunéré porte la mention « Lien affilié » et l’attribut `rel="sponsored noopener"`.

## Lire les clics dans GA4

Le flux web de Cap Escapade utilise les mesures améliorées pour les clics sortants et les changements de page dans l’historique. Garder les deux options activées. La balise gère les pages vues, y compris les navigations Nuxt, après accord du lecteur.

Dans une exploration libre, ajouter « ID du lien » en lignes et « Nombre d’événements » en valeurs. Filtrer sur le nom d’événement `click` et les ID commençant par `affiliate-viator-`. Par exemple, `affiliate-viator-amboise` distingue le bouton Viator de la source documentaire du même guide. Les liens ordinaires sont exclus du filtre. Une réservation et sa commission se vérifient chez le partenaire.

## Mise en ligne et contrôles

- Conserver le serveur Node de Nuxt dans Dokploy. Les en-têtes sont définis par [le plugin Nitro](server/plugins/security.js). Ils ne sont pas inclus dans les fichiers statiques de `npm run generate`.
- En production, la politique CSP utilise les empreintes des scripts de démarrage et styles produits par Nuxt. Après une mise à jour de Nuxt, vérifier le rendu, la navigation et la console du navigateur. Le proxy doit transmettre le protocole HTTPS dans `X-Forwarded-Proto` pour activer HSTS derrière Traefik. Éviter d’ajouter une deuxième politique CSP sur le proxy.
- Après déploiement, exécuter `node tests/production.js https://capescapade.fr` pour contrôler aussi les en-têtes arrivant au navigateur. Les adresses canoniques et le sitemap restent sur ce domaine. La validation Search Console est conservée. Une demande d’indexation ne garantit pas la présence d’une page dans les résultats.
- Le serveur lit `NUXT_PUBLIC_GA_ID` au démarrage. Sans identifiant valide, la mesure et le bandeau restent désactivés. Avec un identifiant valide, la balise Google Analytics 4 se charge uniquement après accord. Le choix reste modifiable dans le pied de page et sur la [page de confidentialité](app/pages/confidentialite.vue).
- Au 13 décembre 2026, la conservation GA4 est réglée sur 14 mois pour les événements et les utilisateurs, avec réinitialisation de la durée pour l’identifiant utilisateur à chaque nouvelle activité. La fonction Requests de Dokploy est désactivée. Si les réglages changent, réviser la page de confidentialité. Ne copier aucune ligne de journal contenant une adresse IP dans le dépôt.
