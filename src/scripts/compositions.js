/* Brins autour de chaque créateur. Unités : 1000 = la hauteur de la photo, (0, 0) = son coin en haut à gauche.
   Le dessin suit donc la photo, sur ordinateur comme sur mobile. */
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
  }
};
