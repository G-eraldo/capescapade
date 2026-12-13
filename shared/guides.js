export const categories = {
  'montgolfiere': {
    label: 'Montgolfière',
    title: 'Vols en montgolfière',
    text: 'Amboise, Chenonceau ou Blois ? Comparez les points de rendez-vous, le temps passé en vol et les conditions de report dans le Val de Loire.'
  },
  'escales-croisiere': {
    label: 'Escales de croisière',
    title: 'Escales de croisière',
    text: 'Depuis le port, combien de temps reste-t-il pour visiter ? Préparez votre sortie en Italie en tenant compte du trajet de retour et de l’heure de remontée à bord.'
  }
}

export const guides = [
  {
    category: 'montgolfiere', slug: 'amboise', country: 'France', place: 'Amboise',
    title: 'En montgolfière au-dessus du Val de Loire',
    image: 'amboise', alt: 'Illustration de deux montgolfières au-dessus de la Loire',
    duration: '3 h', tags: 'France châteaux Touraine vol montgolfières couple',
    price: 250, offer: 'Vol en nacelle partagée', partner: 'Manawa',
    url: 'https://www.manawa.com/fr-FR/activite/france/tours/montgolfiere/vol-en-montgolfiere-a-amboise-en-touraine/5224',
    summary: 'Au départ de la région d’Amboise, prévoyez trois heures pour une heure dans les airs. Le sens du vent dessine le parcours du jour.',
    tip: 'En week-end en Touraine, gardez un deuxième créneau libre. La formule présentée permet un report en cas de météo défavorable.',
    sections: [
      ['Où rejoindre l’équipe ?', 'Le point de rencontre indiqué se trouve à l’office de tourisme du Val d’Amboise, quai du Général-de-Gaulle. L’équipe peut le modifier. Faites confirmer le lieu et l’heure avant de prévoir votre trajet.'],
      ['Pourquoi le vol peut partir d’ailleurs', 'Selon le vent, l’équipe peut privilégier Amboise, Chenonceaux, Loches ou Chaumont-sur-Loire. Pour voir un château précis, prévoyez aussi de le visiter au sol.'],
      ['Deux billets ou une nacelle privée ?', 'Deux billets dans la formule publique vous donnent deux places aux côtés des autres passagers. Pour avoir la nacelle pour vous, consultez le tarif de privatisation, indiqué par groupe.'],
      ['Si le départ est reporté', 'Pour cette formule, le prestataire propose une nouvelle date pendant un an à partir de la date choisie. Il ne prévoit pas de remboursement pour cause de mauvais temps. Relisez les conditions de votre billet avant de payer.']
    ]
  },
  {
    category: 'escales-croisiere', slug: 'la-spezia', country: 'Italie', place: 'La Spezia',
    title: 'Les Cinque Terre en train depuis La Spezia',
    image: 'manarola', alt: 'Maisons colorées de Manarola au-dessus de la Méditerranée',
    duration: 'Journée', tags: 'croisières mer Manarola Vernazza Ligurie Italie',
    price: 59, offer: 'Excursion accompagnée en train', partner: 'Shore Experience',
    url: 'https://www.shore-experience.com/fr/cinque-terre-en-train-de-la-spezia/',
    summary: 'Depuis La Spezia, le train longe la côte ligure et relie les villages des Cinque Terre. Deux arrêts bien choisis laissent le temps de profiter de chaque port.',
    tip: 'Repérez votre lieu de départ sur le billet. Le rendez-vous au terminal de croisière et celui de la gare centrale ont deux horaires différents.',
    sections: [
      ['Du navire à la gare', 'L’excursion propose un rendez-vous au terminal des navettes, Largo Michele Fiorillo, ou directement à la gare de La Spezia Centrale. Le second départ suppose que vous rejoigniez la gare par vos propres moyens.'],
      ['Quels villages choisir en autonomie ?', 'Pour une première visite, commencez par Vernazza, puis rapprochez-vous du port en vous arrêtant à Manarola. À Vernazza, descendez vers la petite place du port. À Manarola, rejoignez le belvédère au-dessus des maisons colorées.'],
      ['Carte de train ou billets séparés ?', 'Comparez le coût des trois trajets de votre itinéraire avec la carte à la journée du parc. Les tarifs dépendent de la période. Vérifiez aussi l’âge des enfants pour le tarif famille.'],
      ['Prévoir le trajet de retour', 'Notez les deux derniers trains compatibles avec votre heure limite, en comptant le trajet de la gare au navire. Visez le premier des deux. En cas d’escale raccourcie, gardez un seul village.']
    ],
    source: ['Cartes et tarifs du parc national', 'https://www.parconazionale5terre.it/Fpage.php?id=396']
  },
  {
    category: 'escales-croisiere', slug: 'civitavecchia', country: 'Italie', place: 'Civitavecchia',
    title: 'Une journée à Rome depuis Civitavecchia',
    image: 'rome', alt: 'Arcades du Colisée de Rome dans la lumière du soir',
    duration: '8 h environ', tags: 'croisières Rome Colisée Vatican navette port train',
    price: 30, offer: 'Navette aller-retour vers Rome', partner: 'Civitatours',
    url: 'https://www.civitatours.fr/produit/transferts/rome-en-liberte/',
    summary: 'Avec une seule journée à Rome, choisissez d’abord votre quartier. Comparez ensuite le temps disponible en ville selon que vous prenez le train ou la navette.',
    tip: 'Pour quatre adultes, le bus direct entre le quai et la gare représente déjà 48 € aller-retour. Ajoutez les billets de train avant de comparer avec le car pour Rome.',
    sections: [
      ['Le car depuis le port', 'Le car part de Largo della Pace, où arrivent les navettes du port. La formule aller-retour comprend le transport pour une visite libre. Les entrées aux monuments restent à prévoir séparément.'],
      ['Le train via Civitavecchia', 'Le service direct entre le navire et la gare coûte 6 € par personne et par trajet selon Port Mobility. Vérifiez les trains correspondant à votre escale ainsi que le temps de correspondance.'],
      ['Un seul parcours dans Rome', 'Pour une balade à pied, reliez la place Navone, le Panthéon et la fontaine de Trevi. Si votre priorité est le Colisée, partez plutôt du côté des forums et réservez une heure d’entrée qui vous laisse une marge.'],
      ['Comparer les heures de retour', 'La navette annonce un départ de Rome vers 16 h à 16 h 30 et une arrivée au port vers 17 h 15 à 17 h 30, selon le navire. Comparez cet horaire à l’heure limite d’embarquement communiquée à bord.']
    ],
    source: ['Dessertes officielles du port', 'https://civitavecchia.portmobility.it/en/shuttles']
  },
  {
    category: 'montgolfiere', slug: 'chenonceau', country: 'France', place: 'Chenonceau',
    title: 'Un vol à deux près de Chenonceau',
    image: 'chenonceau', alt: 'Le château de Chenonceau et son reflet dans le Cher',
    duration: '3 h 30', tags: 'château vol montgolfières amoureux couple Touraine Val de Loire Cher',
    price: 229, offer: 'Vol en nacelle partagée', partner: 'Viator',
    url: 'https://www.viator.com/fr-FR/tours/Loire-Valley/Hot-Air-Balloon-Flight-over-the-castle-of-Chenonceau-France/d178-188117P1',
    summary: 'La silhouette du château se reflète dans le Cher. Pour tenter de l’apercevoir du ciel, comparez le prix de deux places et les conditions de report avant de choisir votre date.',
    tip: 'Le point de rendez-vous de cette offre se trouve à Saint-Georges-sur-Cher. Vérifiez le trajet depuis votre hébergement avant de choisir un départ à l’aube.',
    sections: [
      ['Combien coûte un vol pour deux ?', 'À 229 € par adulte, comptez 458 € pour deux places à bord d’une nacelle partagée. Le prestataire propose aussi des billets en direct. Vérifiez leurs jours de validité et le coût éventuel d’une option de remboursement.'],
      ['Le rendez-vous et le décollage', 'La fiche indique le 4 rue de Verdun à Saint-Georges-sur-Cher. Retrouvez l’équipe au point confirmé sur votre réservation. Le pilote adapte le terrain de départ et le trajet au vent. Le passage au-dessus du château reste incertain.'],
      ['Matin ou soir ?', 'Le matin, vous pourrez consacrer le reste de la journée au château. Le soir, prévoyez un dîner tardif et votre trajet de retour. L’expérience occupe environ trois heures et demie, dont une heure dans les airs.'],
      ['Avant de confirmer', 'La fiche Viator consultée propose une annulation jusqu’à 24 heures avant le départ. Distinguez l’annulation de votre initiative des conditions appliquées si le pilote reporte le vol.']
    ],
    source: ['Tarifs directs de Loire et Montgolfière', 'https://www.loire-et-montgolfiere.com/fr/tarifs/']
  },
  {
    category: 'escales-croisiere', slug: 'livourne', country: 'Italie', place: 'Livourne',
    title: 'Pise ou Florence en escale à Livourne ?',
    image: 'pise', alt: 'Le baptistère, la cathédrale et la tour penchée de Pise',
    duration: '8 h environ', tags: 'Italie croisières Toscane famille enfants Pise Florence bus',
    price: 40, offer: 'Aller-retour en car, Florence et Pise', partner: 'Civitatours',
    url: 'https://www.civitatours.fr/produit/transferts-toscane/bus-livourne-florence-pise/',
    summary: 'Pise seule laisse du temps pour flâner. Ajouter Florence donne un aperçu des deux villes, avec davantage de route. Voici comment choisir en fonction de votre escale.',
    tip: 'Le départ du car est en ville, via Cogorano. Comptez le temps de descente du navire et de navette jusqu’au rendez-vous dans les deux sens.',
    sections: [
      ['Pise pour une escale courte', 'Le bus pour Pise vous dépose à environ 900 mètres de la place des Miracles. Prévoyez la marche aller-retour avant de réserver une visite à heure fixe.'],
      ['Florence et Pise sur une journée', 'À Florence, choisissez une promenade entre la place du Dôme et le Ponte Vecchio. Gardez un œil sur le point de départ du car avant la seconde partie de la journée à Pise.'],
      ['Exemple avec deux enfants de 5 et 7 ans', 'Aux tarifs relevés, Pise seule revient à 104 € de bus pour deux adultes et deux enfants. Le circuit couplé coûte 120 € pour la même famille. Les 16 € d’écart ne couvrent ni les entrées ni les transferts portuaires éventuels.'],
      ['Si les horaires changent', 'Faites confirmer le retour par le transporteur avec le nom du navire et votre jour d’escale. Si le circuit complet laisse trop peu de marge, privilégiez Pise seule.']
    ],
    source: ['Horaires et prix du trajet pour Pise seule', 'https://www.civitatours.fr/produit/transferts-toscane/bus-pise/']
  },
  {
    category: 'montgolfiere', slug: 'blois', country: 'France', place: 'Blois',
    title: 'La vallée des châteaux en ballon près de Blois',
    image: 'blois', alt: 'Le château de Chambord et son reflet au crépuscule',
    duration: '3 h', tags: 'Chambord Touraine châteaux Val de Loire vol montgolfières soir',
    price: 209, offer: 'Vol classique, tarif habituel', partner: 'Aérocom',
    url: 'https://www.aerocom.fr/vol-classique/',
    summary: 'Entre les forêts de Sologne et les bords de Loire, le paysage change avec le vent. Près de Blois, préparez un premier vol en nacelle partagée.',
    tip: 'Pour visiter Chambord le même jour, gardez un créneau au sol. Le château illustré ici ne se trouve pas forcément sur la trajectoire du vol.',
    sections: [
      ['Choisir sa période', 'Le prestataire propose ses vols de début avril à fin octobre, le matin ou en fin de journée. Demandez quelles dates restent ouvertes avant d’acheter un billet pour un court séjour.'],
      ['Le déroulement du vol', 'Après confirmation du rendez-vous, le pilote choisit le terrain qui convient au vent du jour. Le trajet avec l’équipe et le gonflage du ballon font partie des trois heures à prévoir.'],
      ['Quel prix comparer ?', 'Le calcul retient le tarif adulte habituel du vol classique. Vérifiez le prix à la date d’achat, les promotions éventuelles et la durée de validité si vous offrez un billet.'],
      ['Après la balade', 'Si vous choisissez le soir, ne prévoyez pas de correspondance serrée au retour. Pour le matin, gardez l’après-midi disponible pour la vieille ville de Blois ou une visite à Chambord.']
    ]
  }
].map(guide => ({ ...guide, path: '/' + guide.category + '/' + guide.slug }))
