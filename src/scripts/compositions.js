/* Brins autour de chaque créateur. Unités : 1000 = la hauteur de la photo, (0, 0) = son coin en haut à gauche.
   Le dessin suit donc la photo, sur ordinateur comme sur mobile.
   departBas : quand les créateurs sont l'un sous l'autre (téléphone à l'horizontale), les brins du fond partent
   de ce point de la ligne, pour ne passer derrière aucun texte ni bouton. */
const C = { violet: '#772CE8', dessous: '#4A1BA6', profond: '#33137A', anthracite: '#272932', blanc: '#FEFEFE' };

export const COMPOSITIONS = {
  anyone: {
    // Derrière Théo, du plus lointain au plus proche. La ligne arrive d'en haut à droite, passe derrière la tête,
    // tourne derrière la nuque, repasse derrière le cou et ressort à droite du visage.
    // Aucun brin derrière le bas de la photo : elle s'y fond, le violet se verrait à travers.
    derriere: {
      epine: [[2300, -800], [1620, -450], [1060, -160], [560, 60], [150, 230], [-110, 420], [-110, 600], [90, 680], [320, 620], [530, 460], [740, 322], [1020, 226], [1420, 130], [1950, -20], [2700, -250]],
      brins: [
        { ecart: [-60, 0, 80, 96, 40, 50, 60], ep: 110, de: 0.02, a: 0.95, pic: 0.45, b1: 1.2, b2: 1.2, couleur: C.anthracite, rang: 0 },
        { ecart: [110, 70, 6, -56, -46, -66, -200], ep: 40, de: 0.14, a: 0.9, pic: 0.6, b1: 1.4, b2: 1.1, couleur: C.profond, rang: 0 },
        { ecart: [-40, 14, 48, 56, 24, -30, -150], ep: 86, de: 0, a: 1, pic: 0.5, b1: 1.2, couleur: C.dessous, rang: 1 },
        { ecart: [60, 90, 40, -40, 30, 56, 40], ep: 36, de: 0.2, a: 0.94, pic: 0.6, b1: 1.5, b2: 1.1, couleur: C.dessous, rang: 1 },
        { ecart: [50, 26, -8, 0, 0, 0, -50], ep: 100, de: 0, a: 1, pic: 0.5, b1: 1.6, b2: 1.1, couleur: C.violet, rang: 2 },
        { ecart: [-90, -40, 60, 112, 60, -20, -60], ep: 20, de: 0.28, a: 0.86, pic: 0.45, b1: 1.5, b2: 1.4, couleur: C.violet, rang: 2 },
        { ecart: [40, 10, -30, -12, 16, 4, -30], ep: 12, de: 0.26, a: 0.66, pic: 0.55, b1: 1.6, b2: 1.6, couleur: C.blanc, rang: 2 }
      ]
    },
    // Un seul brin fin devant, au bas du buste. Il part de la boucle, à gauche de la nuque.
    // Sur mobile (« etroit »), il s'arrête avant la veste : rien ne traverse le buste.
    devant: {
      epine: [[-70, 330], [-190, 470], [-200, 640], [-90, 800], [140, 900], [450, 945], [800, 952], [1300, 940]],
      brins: [
        { ep: 30, de: 0, a: 1, pic: 0.5, b1: 1.3, b2: 1.3, couleur: C.violet, rang: 2, ecran: 'large' },
        { ep: 26, de: 0, a: 0.44, pic: 0.5, b1: 1.3, b2: 1.3, couleur: C.violet, rang: 2, ecran: 'etroit' }
      ]
    }
  },

  // Domingo : visage de face, très large. Une vague : les brins tombent d'en haut à gauche, creusent derrière
  // l'oreille, passent derrière la tête et ressortent plus haut à droite. Celui de devant longe la coupe du micro.
  popcorn: {
    departBas: 0.17,
    derriere: {
      epine: [[-1500, -320], [-920, 20], [-480, 330], [-90, 470], [280, 420], [620, 240], [900, 170], [1200, 250], [1560, 290], [1950, 180], [2500, -80]],
      brins: [
        { ecart: [70, 40, -60, -90, -40, 70, 130], ep: 116, de: 0, a: 1, pic: 0.55, b1: 1.2, b2: 1.2, couleur: C.anthracite, rang: 0 },
        { ecart: [-120, -80, 20, 70, 60, -60, -150], ep: 38, de: 0.08, a: 0.94, pic: 0.4, b1: 1.3, b2: 1.3, couleur: C.profond, rang: 0 },
        { ecart: [90, 50, 30, -50, -70, 10, 100], ep: 84, de: 0.04, a: 0.96, pic: 0.6, b1: 1.4, b2: 1.1, couleur: C.dessous, rang: 1 },
        { ecart: [-60, -70, -50, 40, 50, 80, 30], ep: 34, de: 0.02, a: 0.86, pic: 0.45, b1: 1.2, b2: 1.5, couleur: C.dessous, rang: 1 },
        { ecart: [0, 10, -10, 0, 0, -20, -60], ep: 98, de: 0.02, a: 1, pic: 0.5, b1: 1.3, b2: 1.4, couleur: C.violet, rang: 2 },
        { ecart: [50, 90, 60, -70, -110, -70, 40], ep: 18, de: 0.12, a: 0.9, pic: 0.6, b1: 1.5, b2: 1.4, couleur: C.violet, rang: 2 },
        { ecart: [-30, -10, 24, 10, -10, 20, 40], ep: 12, de: 0.5, a: 0.9, pic: 0.45, b1: 1.6, b2: 1.6, couleur: C.blanc, rang: 2 }
      ]
    },
    devant: {
      epine: [[1010, 190], [880, 350], [820, 550], [790, 750], [690, 900], [460, 962], [180, 970], [-70, 935]],
      brins: [
        { ep: 28, de: 0, a: 1, pic: 0.42, b1: 1.3, b2: 1.4, couleur: C.violet, rang: 2, ecran: 'large' },
        { ep: 24, de: 0, a: 0.4, pic: 0.5, b1: 1.3, b2: 1.3, couleur: C.violet, rang: 2, ecran: 'etroit' }
      ]
    }
  },

  // Nassim : de trois quarts, tourné vers la gauche. Les brins descendent de la gauche, passent sous le menton,
  // derrière le cou, et remontent à droite derrière le nom. Aucun n'arrive à hauteur du visage.
  nassim: {
    departBas: 0.16,
    derriere: {
      epine: [[-1500, -420], [-900, -40], [-430, 300], [-80, 540], [250, 640], [570, 570], [830, 350], [1020, 100], [1230, -130], [1700, -330], [2400, -480]],
      brins: [
        { ecart: [-90, -50, 40, 90, 40, -60, -130], ep: 108, de: 0, a: 1, pic: 0.45, b1: 1.2, b2: 1.2, couleur: C.anthracite, rang: 0 },
        { ecart: [130, 90, 20, -60, -70, 50, 120], ep: 38, de: 0.06, a: 0.9, pic: 0.6, b1: 1.4, b2: 1.2, couleur: C.profond, rang: 0 },
        { ecart: [-30, 20, 50, 40, -40, -50, 60], ep: 82, de: 0, a: 0.97, pic: 0.55, b1: 1.2, b2: 1.3, couleur: C.dessous, rang: 1 },
        { ecart: [70, 60, -20, -50, 50, 70, -40], ep: 36, de: 0.1, a: 1, pic: 0.4, b1: 1.5, b2: 1.1, couleur: C.dessous, rang: 1 },
        { ecart: [40, 0, -10, 0, 0, 0, 0], ep: 96, de: 0, a: 1, pic: 0.6, b1: 1.5, b2: 1.2, couleur: C.violet, rang: 2 },
        { ecart: [-70, -80, -60, 70, 90, 50, -60], ep: 20, de: 0.1, a: 0.88, pic: 0.5, b1: 1.4, b2: 1.5, couleur: C.violet, rang: 2 },
        { ecart: [10, 30, 24, -10, -20, -20, 10], ep: 12, de: 0.12, a: 0.44, pic: 0.5, b1: 1.6, b2: 1.6, couleur: C.blanc, rang: 2 }
      ]
    },
    devant: {
      epine: [[-470, 300], [-250, 520], [-60, 680], [70, 810], [260, 905], [540, 945], [860, 950], [1250, 935]],
      brins: [
        { ep: 28, de: 0, a: 1, pic: 0.5, b1: 1.3, b2: 1.3, couleur: C.violet, rang: 2, ecran: 'large' },
        { ep: 24, de: 0, a: 0.42, pic: 0.5, b1: 1.3, b2: 1.3, couleur: C.violet, rang: 2, ecran: 'etroit' }
      ]
    }
  },

  // Luz : une enseigne en rectangle, bords nets. Les brins montent le long du côté gauche, passent par-dessus
  // le bord haut, derrière l'image, et repartent à droite. Celui de devant contourne le coin bas, sous le texte.
  luz: {
    departBas: 0.17,
    derriere: {
      epine: [[-1600, 620], [-1050, 620], [-560, 600], [-230, 430], [20, 130], [380, -50], [760, -40], [1070, 90], [1400, 140], [1800, 50], [2400, -190]],
      brins: [
        { ecart: [60, 90, 60, -50, -60, 60, 120], ep: 112, de: 0, a: 1, pic: 0.5, b1: 1.2, b2: 1.2, couleur: C.anthracite, rang: 0 },
        { ecart: [-110, -70, -40, 80, 80, -70, -130], ep: 40, de: 0.05, a: 0.95, pic: 0.4, b1: 1.3, b2: 1.3, couleur: C.profond, rang: 0 },
        { ecart: [-50, 30, 70, 40, -40, -40, 60], ep: 84, de: 0, a: 0.98, pic: 0.45, b1: 1.2, b2: 1.3, couleur: C.dessous, rang: 1 },
        { ecart: [70, -30, -60, 20, 60, 80, -30], ep: 34, de: 0.06, a: 1, pic: 0.6, b1: 1.4, b2: 1.1, couleur: C.dessous, rang: 1 },
        { ecart: [0, 0, 0, 0, 0, 10, -40], ep: 98, de: 0, a: 1, pic: 0.5, b1: 1.4, b2: 1.3, couleur: C.violet, rang: 2 },
        { ecart: [80, 80, -80, -90, 40, -80, 50], ep: 20, de: 0.1, a: 0.92, pic: 0.55, b1: 1.5, b2: 1.4, couleur: C.violet, rang: 2 },
        { ecart: [-20, 10, 24, 0, 0, 16, -10], ep: 12, de: 0.655, a: 0.94, pic: 0.5, b1: 1.6, b2: 1.6, couleur: C.blanc, rang: 2 }
      ]
    },
    devant: {
      epine: [[-140, 420], [-130, 640], [-90, 820], [40, 930], [320, 965], [660, 962], [1070, 925]],
      brins: [
        { ep: 28, de: 0, a: 1, pic: 0.5, b1: 1.3, b2: 1.3, couleur: C.violet, rang: 2, ecran: 'large' },
        { ep: 24, de: 0.1, a: 0.74, pic: 0.5, b1: 1.3, b2: 1.3, couleur: C.violet, rang: 2, ecran: 'etroit' }
      ]
    }
  }
};
