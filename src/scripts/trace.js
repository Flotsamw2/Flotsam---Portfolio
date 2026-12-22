/* Tracé derrière « +2,5M », version « Appui » choisie par Paul le 22/12/2026 : un coup de pinceau
   au pied du chiffre, dont le haut reste sur le fond sombre. Mêmes couleurs que le Faisceau.
   Unités : 1000 = la taille du chiffre, (0, 0) = son coin en haut à gauche. */
const C = { violet: '#772CE8', dessous: '#4A1BA6', profond: '#33137A', anthracite: '#272932' };

export const TRACE = {
  epine: [[-3000, 1500], [-1700, 1130], [-700, 890], [200, 745], [1000, 672], [1800, 650], [2500, 682], [3080, 745]],
  brins: [
    { ecart: [30, 60, 90, 104, 84, 10], ep: 150, a: 0.96, pic: 0.68, b1: 1, b2: 1.1, couleur: C.anthracite },
    { ecart: [20, 40, 66, 74, 50, 0], ep: 130, a: 0.985, pic: 0.68, b1: 1, b2: 1.1, couleur: C.profond },
    { ecart: [-10, -30, -60, -84, -92, -70], ep: 90, de: 0.1, a: 0.95, pic: 0.62, b1: 1.2, b2: 1.3, couleur: C.dessous },
    { ecart: 0, ep: 164, a: 0.995, pic: 0.66, b1: 0.9, b2: 1.2, couleur: C.violet },
    { ecart: [-20, -60, -110, -160, -184, -170], ep: 26, de: 0.34, a: 0.91, pic: 0.5, b1: 1.4, b2: 1.4, couleur: C.violet }
  ]
};
