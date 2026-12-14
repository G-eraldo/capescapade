# Cap Escapade

- [x] Initialiser Nuxt en JavaScript avec Tailwind et Pinia, sans toucher aux autres projets.
- [x] Créer la page d’accueil, les deux rubriques, les guides avec estimation de budget, la recherche et les favoris.
- [x] Optimiser les médias, contrôler les sources, les liens, l’accessibilité et le référencement.
- [x] Tester sur ordinateur et mobile, compiler et vérifier le projet dans ~/Developer/capescapade.

Vérifications effectuées depuis le projet installé le 13 décembre 2026

- Trois tests Node réussis et compilation Nuxt de production réussie.
- Dix pages publiques avec rendu serveur, titre principal, description et URL canonique. Trois adresses incorrectes testées en 404.
- Vérification du rendu à 320, 390, 1 024 et 1 440 px.
- Tests Chromium à 320, 390 et 1 440 px. Navigation, galerie, filtres, favoris après rechargement, recherche, budget et lien vers l’offre.

## Mentions légales

- [x] Adapter les mentions de DomoKlub au même éditeur et au VPS IONOS, puis les relier au pied de page.
- [x] Vérifier le rendu, les liens, les guides et les favoris sur la version compilée.

Même VPS IONOS que DomoKlub, sans numéro de TVA à afficher selon l’éditeur. Compilation et trois tests Node réussis. Les 24 rubriques des six guides sont présentes dans les réponses HTML. Navigation vers les crédits et les favoris testée dans Chromium à 320, 390 et 1 440 px, avec persistance après rechargement.

## Reprise après la mise en ligne du 13 décembre 2026

- [x] Distinguer les traitements de Nuxt de ceux du VPS, ajouter la page de confidentialité et ses liens dans Nuxt.
- [x] Configurer les en-têtes HTTP côté serveur et tester la politique de sécurité avec Nuxt.
- [x] Enrichir les six guides avec des comparaisons, des exemples chiffrés et des sources vérifiées.
- [x] Produire les données Schema.org dans le HTML rendu et vérifier les changements de page.
- [x] Compiler, tester les parcours et documenter les preuves et limites du déploiement.

Search Console connectée et demandes d’indexation effectuées selon l’éditeur. Le site en ligne a déjà GA4 et son bandeau. Le programme Viator est accepté. Cette révision conserve les URL, la balise Search Console et le paramétrage GA4.

Neuf tests Node et compilation de production sous Node 22 réussis. Vérifications HTTP locales sur 13 pages, dont 10 avec JSON-LD, ainsi que le sitemap, robots.txt et une erreur 404. Dans Chromium, les six guides, les liens, le calculateur, les favoris et la navigation passent à 320, 390 et 1 440 px. Test de refus, d’acceptation et de retrait avec balise GA4 simulée. Contrôle également sans identifiant à 390 px.

- [x] Intégrer les six liens affiliés Viator fournis par l’éditeur en conservant les sources publiques.

## Optimisation et publication de Cap Escapade

- [x] Rattacher le domaine et le flux Analytics au projet OpenSEO, puis inspecter les dix URL.
- [x] Mettre Viator en avant dans les six guides et distinguer le prix de chaque fournisseur.
- [x] Enrichir les deux rubriques et ajouter des liens utiles au fil de la lecture.
- [x] Aligner la confidentialité sur les réglages GA4 et Dokploy et vérifier la mesure après consentement.
- [x] Tester le rendu, les liens, le consentement et les en-têtes avant publication.

Les réglages observés dans GA4 activent les clics sortants et les changements d’historique. Les deux durées GA4 sont de 14 mois. La réinitialisation pour les données utilisateur est active. La fonction Requests de Dokploy est désactivée, sans indication sur les autres journaux éventuels de l’hébergeur.

Dix tests Node et compilation réussis. Vérification des pages et des liens à 320, 390 et 1 440 px. Test de la balise réelle avec toutes les requêtes vers les tiers interceptées. Un clic identifié pour chacun des deux guides parcourus et une page vue par guide après accord. Aucun envoi de mesure ni clic marchand transmis.

Après publication, lancer `node tests/production.js https://capescapade.fr` puis vérifier les boutons Viator et la mesure dans un navigateur isolé.

## GetYourGuide

- [x] Ajouter six offres et deux billets, puis contrôler les liens, le rendu et les identifiants de mesure.

## Travaux ferroviaires aux Cinque Terre

- [x] Vérifier les dates et les horaires publiés par RFI.
- [x] Afficher dans le guide de La Spezia les seules interruptions en cours ou à venir.
- [x] Simuler les trois échéances à l’heure italienne à 320 et 1 440 px et intégrer le contrôle de l’alerte au test de production.

## Visibilité dans les moteurs de réponse

- [x] Contrôler l’accès public, le HTML et les sources des six guides.
- [x] Rendre les réponses et leurs références faciles à retrouver et à citer, avec des métadonnées cohérentes.
- [x] Tester le rendu et intégrer les vérifications du sitemap, des sources et de llms.txt au contrôle du déploiement.

## Découverte et suivi des citations

- [x] Vérifier les résultats accessibles, les données IA de Search Console et l’état d’IndexNow.
- [x] Préciser les limites des offres et les calculs, publier le justificatif public IndexNow.
- [x] Contrôler le rendu local, les montants et le fichier de vérification. Après déploiement, vérifier de nouveau les URL avant leur soumission.
