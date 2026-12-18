export default {
  table: {
    title: 'Quel budget pour aller de Naples à Pompéi en train ?',
    head: ['Visite libre', 'Un adulte', 'Deux adultes'],
    rows: [
      ['Train aller-retour', '6,60 €', '13,20 €'],
      ['Entrée dans la cité antique', '20 €', '40 €'],
      ['Train et entrée', '26,60 €', '53,20 €']
    ],
    note: 'Plein tarif relevé en décembre 2026. Le calcul inclut deux billets simples EAV à 3,30 € par personne et une entrée sans les villas suburbaines. Prévoyez en plus le trajet entre le quai et Garibaldi dans les deux sens, les éventuels frais de réservation et le repas.'
  },
  returnExample: { boarding: '17:00', travel: 68, transfer: 45, margin: 92 },
  sections: [
    ['Comment rejoindre Pompéi depuis le port de Naples ?',
      'En sortant de la Stazione Marittima, rejoignez la station de métro Municipio. Prenez la ligne 1 en direction de Centro Direzionale et descendez à Garibaldi. Suivez les panneaux Circumvesuviana pour rejoindre les quais des trains EAV. Si le navire accoste à un autre quai, demandez à votre compagnie où vous pourrez sortir du port.',
      'Sur la ligne Naples–Sorrente, cherchez l’arrêt Pompei Scavi – Villa dei Misteri. La grille EAV du 17 octobre 2026 donne par exemple un départ de Napoli Piazza Garibaldi à 9 h 03 et une arrivée à 9 h 39. Ces 36 minutes correspondent au train seul. Comptez à part le débarquement, le métro et la correspondance.'],
    ['Quelle gare choisir pour votre entrée ?',
      'Pompei Scavi – Villa dei Misteri dessert les entrées Porta Marina et Piazza Esedra. C’est le trajet retenu pour le budget. Si votre rendez-vous est à Piazza Anfiteatro, le parc indique aussi Pompei Santuario sur la ligne de Poggiomarino.',
      'La gare appelée simplement Pompei se trouve sur la ligne de Trenitalia vers Salerne. Le service Pompei Link combine le train avec un bus jusqu’aux fouilles. Trenitalia indique un supplément de 1,60 € par trajet en bus, soit 6,40 € pour deux adultes aller-retour, en plus de leurs billets de train. Vérifiez le nom complet de la gare sur chaque billet.'],
    ['Que couvre le billet à 20 € ?',
      'Le billet de base donne accès à la ville antique pour une seule entrée. Une sortie est définitive. Si vous tenez à voir la villa des Mystères, le parc affiche une formule à 25 € qui comprend aussi les villas suburbaines. Pour deux, le budget avec le train passe alors de 53,20 € à 63,20 €.',
      'Les entrées sont nominatives. Avant de choisir un créneau, vérifiez l’heure d’arrivée du train et gardez du temps pour rejoindre l’entrée. Pour une visite courte depuis Porta Marina, commencez par le forum, puis choisissez les maisons ouvertes à proximité sur le plan du jour.'],
    ['Quels trains de retour pour une remontée à bord à 17 h ?',
      'Exemple avec 45 minutes de Garibaldi au navire et 45 minutes de marge pour les imprévus. Il faut arriver à Garibaldi au plus tard à 15 h 30. Adaptez ces deux durées à votre quai et à la circulation du jour.',
      'Dans la grille EAV du 17 octobre 2026, le train de 14 h 05 à Pompei Scavi arrive à Garibaldi à 14 h 43. Celui de 14 h 35 arrive à 15 h 13. Visez le premier et gardez le second en réserve. Le suivant, à 15 h 05, arrive à 15 h 43 et dépasse la limite de cet exemple.',
      'Le calculateur reprend ce premier train avec un départ du site à 13 h 35, soit 30 minutes pour sortir des fouilles et attendre sur le quai. Il compte 68 minutes jusqu’à Garibaldi et 45 minutes jusqu’au navire. Les 92 minutes de marge réunissent les 45 minutes prévues et les 47 minutes gagnées en arrivant à 14 h 43 au lieu de 15 h 30.',
      'Ces heures sont celles du départ en gare. Depuis le forum, prévoyez le chemin jusqu’à la sortie puis au quai. Consultez les horaires et les avis de circulation EAV le jour même avant de quitter Naples.'],
    ['Excursion depuis le navire ou visite guidée sur place ?',
      'L’excursion Viator prévoit environ quatre heures, dont deux sur le site, avec l’entrée et le transport depuis le port. Le rendez-vous diffère entre la Stazione Marittima et le quai 21 du Molo Carlo Pisacane. Vérifiez le lieu de reprise et l’heure de retour annoncée pour votre bateau.',
      'La visite GetYourGuide se déroule à Pompéi. Prévoyez votre propre aller-retour et confirmez la langue au moment de choisir le créneau. Si une offre comprend déjà l’entrée, retirez les 40 € de billets pour deux avant d’ajouter le tarif de la visite guidée.'],
    ['Que faire à Naples si le débarquement prend du retard ?',
      'Si la correspondance prévue n’est plus possible, refaites le calcul à partir du prochain départ. Pour une courte promenade depuis Municipio, restez près du port, passez devant le Castel Nuovo puis rejoignez la Piazza del Plebiscito par la galerie Umberto I. Fixez une heure de demi-tour avant de poursuivre vers le front de mer.']
  ],
  relatedTip: {
    after: 4,
    slug: 'civitavecchia',
    text: 'Pour une autre escale avec une correspondance entre le port et la gare, comparez le',
    label: 'train et le car pour Rome depuis Civitavecchia'
  },
  sources: [
    ['Circumvesuviana.org · tarif indicatif EAV, billet simple NA3', 'https://circumvesuviana.org/biglietti/', 'Tarifs du train'],
    ['EAV · vérification des tarifs en vigueur', 'https://www.eavsrl.it/tariffario/'],
    ['EAV · horaires Naples–Sorrente du 17 octobre 2026', 'https://www.eavsrl.it/download/orario-ferrovia-l1-napoli-sorrento-dal-17-ottobre-2026/'],
    ['EAV · horaires en vigueur le jour du voyage', 'https://www.eavsrl.it/orari-linee-ferroviarie/'],
    ['ANM · métro de Naples, ligne 1', 'https://www.anm.it/s/linea-anm/a0YR200000TerNTMAZ/l1?language=it'],
    ['Parc archéologique de Pompéi · gares et entrées', 'https://pompeiisites.org/en/visiting-info/how-to-get-there/'],
    ['Trenitalia · correspondance en bus Pompei Link', 'https://www.trenitalia.com/it/regionale/collegamenti-regionale/pompei-link.html']
  ]
}
