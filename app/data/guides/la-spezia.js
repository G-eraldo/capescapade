export default {
  notice: {
    title: 'Travaux sur la ligne des Cinque Terre',
    detail: 'Aux dates indiquées, RFI suspend les trains entre La Spezia Centrale et Corniglia du vendredi à 22 h 30 au lundi à 6 h 30, heure italienne.',
    periods: [
      { label: '19 et 20 décembre 2026', until: '2026-12-21T06:30:00+01:00' },
      { label: '9 et 10 janvier 2027', until: '2027-01-11T06:30:00+01:00' },
      { label: '6 et 7 février 2027', until: '2027-02-08T06:30:00+01:00' }
    ],
    advice: 'Vous ne pourrez donc pas suivre en train l’itinéraire par Vernazza et Manarola. Vérifiez l’aller et le retour sur Trenitalia avant de réserver. Si les correspondances vous laissent trop peu de temps pour rejoindre le navire, restez à La Spezia.',
    links: [
      ['Calendrier des travaux de RFI', 'https://www.rfi.it/it/news-e-media/comunicati-stampa-e-news/2026/11/9/rfi---cinque-terre--proseguono-gli-interventi-nelle-stazioni-fer.html'],
      ['Horaires Trenitalia', 'https://www.trenitalia.com/']
    ]
  },
  table: {
    includeOffer: false,
    title: 'Trois billets ou une Train Card pour la journée ?',
    head: ['Période ou tranche', '3 trajets adulte', 'Carte adulte 1 jour'],
    rows: [
      ['Du 2 novembre au 31 décembre 2026', 'Selon les gares', '17,30 €'],
      ['Tranche A, 5 € le trajet', '15 €', '22 €'],
      ['Tranche B, 8 € le trajet', '24 €', '29,50 €'],
      ['Tranche C, 10 € le trajet', '30 €', '35 €']
    ],
    note: 'Prix par adulte de 12 à 69 ans. Les tranches A, B et C s’appliquaient du 14 mars au 1er novembre 2026. Pour trois trajets, les billets séparés économisaient de 5 à 7 € par personne. Pour 2027, vérifiez le calendrier et les tarifs de votre journée.'
  },
  returnExample: { boarding: '17:00', travel: 31, transfer: 45, margin: 66 },
  sections: [
    ['Du terminal de croisière à La Spezia Centrale',
      'À la sortie de la zone portuaire, le premier lieu à repérer est le terminal des navettes, Largo Michele Fiorillo. La gare de La Spezia Centrale se trouve Piazzale Medaglie d’Oro. Prévoyez le déplacement entre les deux dans votre itinéraire aller et retour.',
      'La fiche Shore Experience donne deux points de départ. Le rendez-vous de 9 h 30 se tient au terminal et celui de 10 h à la gare. L’horaire du billet fait foi. Si vous avez choisi le départ en gare, gardez du temps pour quitter le navire, prendre la navette du port et retrouver le groupe avant le départ.'],
    ['Un itinéraire à deux arrêts par Vernazza et Manarola',
      'À La Spezia Centrale, cherchez un train qui dessert Vernazza. Vérifiez les arrêts plutôt que la seule destination finale affichée. Commencer par le village le plus éloigné des deux permet ensuite de vous rapprocher du navire à chaque étape.',
      'À Vernazza, descendez de la gare vers le petit port et la place au bord de l’eau. Si la pause déjeuner s’éternise, regardez déjà le prochain train vers La Spezia. Vous pourrez décider sur le quai s’il reste assez de temps pour descendre à Manarola.',
      'À Manarola, rejoignez le bord de mer et le point de vue sur les maisons colorées. Revenez ensuite à la gare pour le dernier trajet vers La Spezia Centrale. Ce programme relie les villages en train, sans dépendre de l’ouverture d’un sentier côtier.'],
    ['Quand la Cinque Terre Train Card devient-elle rentable ?',
      'Le trajet La Spezia, Vernazza, Manarola, puis La Spezia représente trois billets par personne. Dans les trois tranches saisonnières du tableau, les billets séparés étaient moins chers pour cet itinéraire si l’on compte uniquement le train. À deux adultes en tranche B, cela donnait 48 € de trajets contre 59 € de cartes.',
      'Avec un troisième village, vous passez en général à quatre trajets. Aux mêmes tarifs, cela donnait 20 €, 32 € ou 40 € par personne. La carte prenait alors l’avantage dans les tranches B et C. En tranche A, les quatre billets restaient moins chers de 2 €. Pensez aussi aux services du parc que vous utiliserez réellement.',
      'Du 2 novembre au 31 décembre 2026, le parc affiche la Train Card à 17,30 € la journée pour les 12 à 69 ans, soit 34,60 € pour deux adultes. Additionnez les prix de La Spezia à Vernazza, de Vernazza à Manarola et de Manarola à La Spezia. Si le total par adulte reste sous 17,30 €, les billets séparés coûtent moins cher pour le train seul.',
      'Trenitalia accepte les billets régionaux ordinaires sur cette ligne du 2 novembre 2026 au 19 mars 2027. La période tarifaire de la carte du parc est différente. Pour une escale en 2027, vérifiez le prix applicable et les éventuels travaux avant d’acheter. La Trekking Card seule ne comprend pas les trajets en train.'],
    ['Que comprend une excursion accompagnée ?',
      'Le budget de référence de Shore Experience revient à 118 € pour deux adultes. Sur Viator, le programme consulté annonce quatre villages avec un guide et les trains régionaux inclus. Il cite Riomaggiore, Manarola, Vernazza et Monterosso. Comparez la langue, le temps libre par village et la taille du groupe à la date retenue.',
      'La fiche Viator exclut le transfert entre le port et la gare ainsi que les repas. Même avec un rendez-vous au terminal, demandez si le groupe marche jusqu’à la gare et quelle distance il faut parcourir. Pour une première visite avec des pauses libres, l’itinéraire autonome à deux villages peut mieux convenir.'],
    ['Quelle marge garder pour le retour au bateau ?',
      'Supposons une heure limite à bord de 17 h. Si vous réservez 45 minutes de la gare au navire et 30 minutes supplémentaires pour les imprévus, visez une arrivée à La Spezia Centrale avant 15 h 45. Ces durées sont des hypothèses de calcul. Remplacez-les par celles de votre escale.',
      'Dans la grille officielle de Trenitalia, consultée le 19 décembre 2026, deux trains partent de Manarola à 14 h 58 (arrivée 15 h 09) et à 15 h 28 (arrivée 15 h 40). Ils circulent à partir du 20 mars 2027 et les horaires sont publiés jusqu’au 12 juin 2027. Pour une autre date, cherchez les départs sur Trenitalia.',
      'Le calculateur vise le premier train et garde le second en réserve. Quittez le bord de mer à 14 h 38, ce qui laisse 20 minutes pour remonter à la gare et attendre. Les 66 minutes de marge réunissent les 30 minutes prévues et les 36 minutes gagnées en arrivant à 15 h 09 au lieu de 15 h 45.',
      'Repérez les deux dernières arrivées compatibles avec cette limite et prenez la première. En cas de perturbation annoncée, gardez un seul arrêt ou reportez la sortie. Vérifiez aussi que le train retenu s’arrête bien dans le village où vous comptez monter.']
  ],
  relatedTip: {
    after: 3,
    slug: 'civitavecchia',
    text: 'Si votre bateau passe aussi par Civitavecchia, pensez à ajouter les trajets portuaires au',
    label: 'budget du train pour Rome'
  },
  sources: [
    ['Parc national · choisir la date et vérifier le prix de la Train Card', 'https://card.parconazionale5terre.it/it/ticketingtreno', 'Billetterie du parc'],
    ['Parc national des Cinque Terre · cartes, périodes et tarifs', 'https://www.parconazionale5terre.it/Fpage.php?id=396', 'Parc national des Cinque Terre'],
    ['Trenitalia · liaisons et billets pour les Cinque Terre', 'https://www.trenitalia.com/it/regionale/collegamenti-regionale/cinque-terre-in-treno.html', 'Trenitalia'],
    ['Trenitalia · horaires régionaux de Ligurie, tableau 31 (PDF)', 'https://www.trenitalia.com/content/dam/trenitalia/allegati/info/orario-digitale/orari-regionali/Regionale_Liguria.pdf'],
    ['Shore Experience · tarifs des excursions au départ de La Spezia', 'https://www.shore-experience.com/fr/la-spezia/']
  ]
}
