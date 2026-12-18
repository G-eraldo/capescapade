export default {
  ticket: {
    after: 6,
    label: 'Voir la balade de 2 h avec un habitant',
    note: 'Vérifiez le point de départ, le lieu de fin et la langue avant de réserver.',
    url: 'https://www.getyourguide.com/marseille-l292/marseille-historic-old-town-tour-with-a-local-t692409/?partner_id=MCOBRYB&utm_medium=online_publisher'
  },
  table: {
    title: 'Quel budget du terminal MPCT au Vieux-Port ?',
    head: ['Aller-retour', 'Un adulte', 'Deux adultes'],
    rows: [
      ['Navette gratuite et marche', '0 €', '0 €'],
      ['Navette gratuite et bus urbain en SOLO', '4 €', '8 €'],
      ['Bus 35T en SOLO et marche', '4 €', '8 €'],
      ['Bus 35T payé à bord et marche', '5 €', '10 €']
    ],
    note: 'Tarifs RTM du 1er novembre 2026. Deux voyages par adulte à 2 € en SOLO ou 2,50 € à bord du bus. Hors support éventuel, repas, visites et transferts vendus par la compagnie.'
  },
  returnExample: { boarding: '17:30', travel: 80, transfer: 20, margin: 45 },
  sections: [
    ['Où prendre la navette gratuite à Marseille ?',
      'Vérifiez votre terminal sur la feuille d’escale. Si vous êtes à J4, côté Joliette, demandez la sortie piétonne de votre quai et commencez la promenade en ville. Le trajet en navette décrit ici concerne les passagers de la porte 4.',
      'Au terminal MPCT, suivez le tracé vert vers la porte 4. L’office de tourisme indique 5 à 12 minutes à pied depuis le bateau. La navette gratuite du port prend les passagers au rond-point de l’Hélice. Votre compagnie peut proposer son propre transfert payant avec un autre point de dépose.',
      'Pour le retour, repérez le 9 quai du Lazaret entre les Terrasses du Port et la gare maritime. Cherchez le petit portail dans la grille blanche, après Five Guys. Gardez votre billet de croisière à portée de main pour le présenter à l’entrée.'],
    ['À quelle heure passe la navette du port ?',
      'Les jours d’escale à la porte 4, Marseille Provence Croisière annonce un passage toutes les 20 minutes de 9 h à 17 h. L’office de tourisme indique 30 minutes entre les passages sur la même plage. Ces indications ne précisent pas le dernier départ dans chaque sens.',
      'Demandez le matin l’heure du dernier départ depuis la Joliette vers votre quai. Pour préparer la journée, réservez au moins 30 minutes d’attente et prévoyez de pouvoir laisser passer une navette pleine.'],
    ['Le bus 35T peut-il servir de solution de repli ?',
      'Le 35T relie l’arrêt Terminal Croisières à la place de la Joliette, près des Docks Village. Cherchez la couleur de votre journée sur le calendrier RTM, puis lisez la colonne correspondant à votre arrêt de départ. Les dates en blanc sont sans service. Par exemple, le 11 janvier 2027 est bleu et le 12 janvier est blanc.',
      'Pour revenir de la Joliette, la grille bleue prévoit des départs à 15 h, 15 h 20, 15 h 40, 16 h et 16 h 20. Sur la grille rouge, les départs se succèdent toutes les 15 minutes entre 15 h et 16 h 30. Vérifiez l’affichage du jour et la marche restante jusqu’à votre navire avant de changer de file.'],
    ['Que voir à pied depuis la Joliette ?',
      'Longez le front de mer vers la cathédrale de la Major, puis passez devant le Mucem. Contournez le fort Saint-Jean jusqu’au quai du Port. Sur cette rive du Vieux-Port, vous pouvez faire une pause face aux bateaux tout en restant du côté du chemin de retour.',
      'Les 25 minutes annoncées par l’office de tourisme correspondent au trajet direct. Comptez par exemple 50 minutes avec les arrêts photo. Si vous avez débarqué tard, faites demi-tour au Mucem. Pour limiter la marche, les bus 55 et 82 partent de la place de la Joliette. Ajoutez l’attente aux 10 à 15 minutes de trajet indicatives.'],
    ['Combien de temps reste-t-il au Vieux-Port ?',
      'Prenons une sortie du navire à 9 h 30 et une heure limite à bord de 17 h 30. Avec 10 minutes à pied, 30 minutes d’attente et 25 minutes en navette, vous atteignez la Joliette vers 10 h 35. Après 50 minutes de promenade, vous arrivez au Vieux-Port vers 11 h 25.',
      'Dans le calculateur, les 80 minutes du retour comprennent 25 minutes de marche directe, 30 minutes d’attente et 25 minutes en navette. Ajoutez 20 minutes pour rejoindre le navire et passer les contrôles, puis 45 minutes de marge. Quittez le Vieux-Port à 15 h 05. Vous disposez ainsi de 3 h 40 pour la visite et le déjeuner.',
      'Si la file impose 30 minutes de plus, portez le trajet à 110 minutes et partez à 14 h 35. Il reste 3 h 10 sur place. Adaptez ces hypothèses à votre allure et retenez le départ le plus tôt si le service du jour impose de rentrer avant.'],
    ['Une visite du Panier tient-elle dans cette journée ?',
      'Vous pouvez suivre la promenade librement. Pour découvrir le Panier avec un guide, la visite proposée sur Viator dure environ deux heures au départ du métro Vieux-Port, avec retour au même endroit. Vérifiez la langue et le créneau disponibles.',
      'Avec un départ pour le bateau à 15 h 05, une visite qui commencerait à midi finirait vers 14 h. Il vous resterait un peu plus d’une heure. Si la seule visite disponible commence à 15 h, gardez la promenade libre.']
  ],
  relatedTip: {
    after: 2, slug: 'barcelone',
    text: 'Si votre bateau passe aussi par Barcelone, prévoyez une correspondance supplémentaire pour',
    label: 'rejoindre la Sagrada Família après le Cruise Bus'
  },
  sources: [
    ['RTM · tarifs du 1er novembre 2026', 'https://www.rtm.fr/sites/default/files/docs/rtm_grille_tarifaire_a_partir_du_1er_novembre_2026_V5.pdf', 'Tarifs RTM'],
    ['RTM · calendriers et plan de la ligne 35T', 'https://www.rtm.fr/croisieristes', 'Ligne 35T'],
    ['RTM · départs du terminal et de la Joliette', 'https://www.rtm.fr/sites/default/files/docs/horaires_35T_2024.pdf'],
    ['RTM · calendrier 2027 du 35T', 'https://www.rtm.fr/sites/default/files/docs/Calendrier-35T-2027.pdf'],
    ['Marseille Provence Croisière · navette du port', 'https://marseille-cruise.com/informations-pratiques/marseille-votre-premiere-escale/'],
    ['Office de tourisme · fréquence indicative des navettes', 'https://www.marseille-tourisme.com/organisez-votre-sejour/acces-et-infos-pratiques/arriver-a-marseille/'],
    ['Viator · parcours à pied dans Marseille', 'https://www.viator.com/tours/Marseille/Guided-Walking-Tour-in-Marseille/d485-325421P27']
  ]
}
