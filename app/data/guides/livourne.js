export default {
  table: {
    title: 'Pise seule depuis Livourne, quel budget en train ou en car ?',
    head: ['Aller-retour depuis le centre', 'Un adulte', 'Deux adultes'],
    rows: [
      ['Bus urbain vers Livorno Centrale', '4 €', '8 €'],
      ['Train vers Pisa Centrale (3 € par trajet)', '6 €', '12 €'],
      ['Total bus et train', '10 €', '20 €'],
      ['Car direct Civitatours', '30 €', '60 €']
    ],
    note: 'Simulation hors navette portuaire, avec un billet de train à 3 € dans chaque sens. Ajoutez le coût de la navette aller-retour, les repas, les entrées aux monuments et les éventuels transports à Pise.',
    includeOffer: false
  },
  returnExample: { boarding: '17:30', travel: 95, transfer: 30, margin: 98 },
  sections: [
    ['Du quai de Livourne au centre-ville',
      'Le port de Livourne propose un service de navettes vers le centre-ville pendant les escales. Avant de descendre, vérifiez auprès de votre compagnie le prix aller-retour, le point de dépose, la fréquence et le dernier départ vers votre quai. Repérez la via Claudio Cogorano, où les cars Civitatours attendent leurs passagers à proximité de l’arrivée des navettes. Gardez une capture du point de rendez-vous en ville. Si une navette vous conduit directement à la gare, adaptez le trajet et retirez les billets de bus urbain devenus inutiles.',
      'Prenons une escale avec une sortie à 9 h et une heure limite à bord à 17 h 30. En consacrant 30 minutes à la navette, vous arriveriez en ville à 9 h 30. Au retour, réservez 30 minutes pour l’attente, la navette et les contrôles au quai, puis 45 minutes de marge. Vous devez donc retrouver la navette en ville à 16 h 15 au plus tard. Avancez cette limite si les départs sont espacés ou si le service finit plus tôt.'],
    ['Pise en train ou en car, combien coûte la sortie ?',
      'Si vous trouvez quatre billets de train à 3 € par trajet, vous économisez 40 € à deux par rapport au car direct pour Pise. Le billet de bus urbain à Livourne coûte 2 € et reste valable 70 minutes après validation. Prévoyez un nouveau titre au retour. Le prix ferroviaire de 3 € est un tarif de départ affiché par Trainline dans les deux sens. Vérifiez le montant exact sur Trenitalia à votre date. Si l’aller coûte 3 € et le retour 5 € par personne, le total bus et train pour deux passe à 24 €.',
      'Pour calculer le budget complet depuis le bateau à deux, ajoutez deux fois le prix individuel de la navette aller-retour à chaque formule. La visite à pied à Pise est gratuite. Les repas, les entrées aux monuments et les éventuels déplacements urbains à Pise s’ajoutent au budget.'],
    ['Comment aller de Livourne à Pise en train ?',
      'Depuis la via Cogorano, rejoignez un arrêt de la ligne 1+ sur la via Grande, par exemple Livorno, Grande, en direction de Livorno, Stazione. Au retour depuis la gare, cette ligne dessert Grande 5 et Grande 7 Porto Mediceo. Vérifiez les arrêts, déviations et horaires sur Autolinee Toscane. À Livorno Centrale, cherchez un train vers Pisa Centrale, puis suivez à pied le parcours proposé par la ville de Pise jusqu’à la place des Miracles.',
      'Pour l’aller, comptez dans cette simulation 30 minutes pour rejoindre la gare de Livourne, 15 minutes d’attente, 20 minutes de train et 30 minutes de marche à Pise. En quittant le centre de Livourne à 9 h 30, vous arriveriez près de la tour à 11 h 05. Ces durées sont des hypothèses à ajuster aux horaires de votre escale.'],
    ['Quel train de retour choisir depuis Pise ?',
      'Repartez de la limite fixée à 16 h 15 pour retrouver la navette du bateau. Avec 30 minutes de trajet et d’attente pour rentrer en bus de Livorno Centrale jusqu’à Cogorano, vous devez arriver à Livorno Centrale avant 15 h 45. Si le train dure 20 minutes, votre limite théorique de départ de Pisa Centrale est 15 h 25. Prévoyez encore 15 minutes d’avance en gare et 30 minutes à pied depuis la place des Miracles. Vous devez donc quitter la place à 14 h 40 au plus tard dans cette simulation.',
      'Pour garder un train de secours, cherchez d’abord un retour qui arrive avant 15 h 45, puis choisissez un départ plus tôt. Dans les horaires affichés par Trainline pour le mardi 22 décembre 2026, deux trains directs étaient prévus à 14 h 32 (arrivée 14 h 48) et 15 h 09 (arrivée 15 h 24). Si vous retenez celui de 14 h 32 et réservez le suivant comme secours, quittez la place à 13 h 47. Avec une arrivée simulée à 11 h 05, cela donne 2 h 42 près des monuments. Vérifiez les deux trains sur Trenitalia au jour de votre escale et les conditions du billet en cas de changement de départ.',
      'Le calculateur est réglé sur ce départ prudent à 13 h 47. Il compte 95 minutes de trajet, 30 minutes pour rejoindre le navire et 98 minutes de marge. Cette marge réunit les 45 minutes prévues à bord et les 53 minutes gagnées en choisissant le train de 14 h 32 au lieu de la limite théorique de 15 h 25. Recalculez cet écart avec les horaires de votre journée. Si aucun train de repli ne convient, regardez le car du matin.'],
    ['En car, combien de temps reste-t-il près de la tour de Pise ?',
      'Civitatours annonce un départ de Livourne à 10 h 30 pour la première rotation. Si vous arrivez en ville à 9 h 30, vous disposez d’une heure pour trouver le rendez-vous et respecter la consigne de présentation figurant sur votre billet. Le programme prévoit une arrivée vers 11 h 10 au parking Pietrasantina, à quelque 900 mètres de la place des Miracles, et vers 11 h 30 sur la place. Le car repart du parking à 13 h 45.',
      'En réservant vingt minutes de marche pour le retour, quittez la place vers 13 h 25, voire avant pour garder une marge. Les deux heures et demie annoncées à Pise comprennent les trajets à pied. Il reste environ 1 h 55 près des monuments dans cet exemple. Commencez par le monument qui vous importe le plus, puis faites le tour de la cathédrale et du baptistère. Pour monter dans la tour, vérifiez l’horaire du billet et les restrictions d’accès avant de payer.',
      'Le retour du premier car est annoncé via Cogorano vers 14 h 30, ce qui laisse 1 h 45 avant la limite de 16 h 15 pour retrouver la navette. La seconde rotation (départ 13 h) revient vers 17 h, soit 45 minutes après cette limite. Si le même transfert portuaire est nécessaire, seule la rotation du matin convient dans notre exemple.'],
    ['Et pour aller de Livourne à Florence en train ?',
      'Si Florence est votre priorité, cherchez Livorno Centrale vers Firenze Santa Maria Novella et vérifiez les deux trains de retour possibles avant de réserver une visite. Dans notre exemple, gardez le même objectif d’arrivée à Livorno Centrale avant 15 h 45. Trainline affichait pour le mardi 22 décembre 2026 deux trajets directs de Florence à 13 h 00 (arrivée 14 h 11) et 13 h 28 (arrivée 14 h 48). Le départ direct de 14 h 28 arrivait à 15 h 48, trop tard dans cette simulation. Recherchez les horaires de votre escale sur Trenitalia et calculez le temps de marche depuis le musée ou le Ponte Vecchio jusqu’à la gare.',
      'Avec un tarif à partir de 11,40 € par trajet, annoncé dans les deux sens sur Trainline, comptez 26,80 € par adulte, soit 53,60 € à deux avec les bus de Livourne, hors navette. Ces montants restent des estimations pour Florence seule à vérifier aux dates de votre voyage.'],
    ['Comment profiter de Florence et de Pise en car ?',
      'Le circuit combiné de Civitatours est affiché à 40 € par adulte, soit 80 € pour deux. Le départ annoncé de Livourne est à 9 h 30, avec une adaptation possible à 9 h 45 pour les croisières arrivant à 8 h 45 ou 9 h. Dans l’exemple de notre escale, l’arrivée en ville à 9 h 30 ne permet pas de respecter un rendez-vous à l’avance pour le départ normal. Demandez les heures de présentation et de retour prévues pour votre bateau avant l’achat.',
      'Le circuit dépose les passagers près de la gare Santa Maria Novella de Florence et prévoit 3 h 30 sur place. Pour un parcours à pied, rejoignez la place du Dôme, continuez vers la Piazza della Signoria puis le Ponte Vecchio. Faites demi-tour assez tôt pour retrouver le car près de la gare. Si votre priorité est un musée, bâtissez votre visite autour de ce seul rendez-vous.',
      'À Pise, le circuit prévoit une heure qui comprend la marche depuis le parking Pietrasantina, distant d’environ 700 mètres de la place des Miracles. En comptant quinze minutes de marche par trajet, il reste une demi-heure sur la place. Une entrée minutée est difficile à concilier avec ce deuxième arrêt.'],
    ['Combien coûte la sortie en famille ?',
      'Avec deux adultes et des enfants de 5 et 7 ans, le car pour Pise seule revient à 2 × 30 € plus 2 × 22 €, soit 104 €. Pour les deux villes, le calcul devient 2 × 40 € plus 2 × 20 €, soit 120 €. Ces âges entrent dans les réductions affichées sur les deux offres Civitatours. Les tarifs excluent la visite des monuments, les repas et les éventuels transferts jusqu’au départ.',
      'L’écart de 16 € paraît faible. La vraie question pour une famille est celle du rythme. Pise seule laisse le temps de faire une pause et de revenir tôt sur le bateau. Florence et Pise impliquent deux rendez-vous, deux marches de retour et davantage de temps en car. Le calculateur de budget utilise le plein tarif du circuit combiné.']
  ],
  relatedTip: {
    after: 8,
    slug: 'la-spezia',
    text: 'Si vous faites aussi escale à La Spezia et souhaitez avancer à votre rythme, prévoyez',
    label: 'deux villages des Cinque Terre en train'
  },
  sources: [
    ['Port de Livourne · navettes portuaires', 'https://www.portolivorno2000.it/en/web/guest/alongside-service', 'Port de Livourne'],
    ['Autolinee Toscane · ligne 1+', 'https://www.at-bus.it/it/linee-e-orari/livorno-urbano-1', 'Ligne 1+'],
    ['Autolinee Toscane · billet urbain', 'https://www.at-bus.it/it/ticket/biglietti-urbani/biglietto-urbano-capoluogo', 'Billet urbain'],
    ['Trenitalia · recherchez les trains et tarifs de votre escale', 'https://www.trenitalia.com/en.html', 'Trenitalia'],
    ['Trainline · prix indicatifs Livourne–Pise', 'https://www.thetrainline.com/it/orari-treni/livorno-a-pisa-centrale'],
    ['Trainline · prix et horaires indicatifs Pise–Livourne', 'https://www.thetrainline.com/it/orari-treni/pisa-centrale-a-livorno-centrale', 'Trainline'],
    ['Ville de Pise · parcours de la gare à la place des Miracles', 'https://www.turismo.pisa.it/itinerary/piazza-dei-miracoli'],
    ['Civitatours · horaires et tarifs de Pise seule', 'https://www.civitatours.fr/produit/transferts-toscane/bus-pise/', 'Civitatours (Pise seule)'],
    ['Trainline · prix indicatifs Livourne–Florence', 'https://www.thetrainline.com/it/orari-treni/livorno-centrale-a-firenze-santa-maria-novella'],
    ['Trainline · prix et horaires indicatifs Florence–Livourne', 'https://www.thetrainline.com/it/orari-treni/firenze-santa-maria-novella-a-livorno-centrale']
  ]
}
