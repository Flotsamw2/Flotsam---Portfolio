/* Brins du Faisceau, hors de l'accueil animé : tracé derrière « +2,5M » et rubans autour des créateurs.
   Même famille que scripts/faisceau.js (dont l'animation validée ne change pas) : des brins d'épaisseur
   variable, effilés aux deux bouts, serrés d'un côté et ouverts en éventail de l'autre. */
import { point, normale } from './faisceau';

/* Même courbe que lisse() de faisceau.js, mais chaque point est écrit par sa distance au précédent :
   le dessin est identique, la page plus légère. Calcul en dixièmes, donc sans erreur qui s'accumule. */
function lisseCourt(pts) {
  const dix = (p) => [Math.round(p[0] * 10), Math.round(p[1] * 10)];
  const ecrire = (x, y) => x / 10 + (y < 0 ? '' : ' ') + y / 10;
  let o = dix(pts[0]), d = 'M' + ecrire(...o);
  for (let i = 1; i < pts.length - 1; i++) {
    const c = dix(pts[i]), m = dix([(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]);
    d += 'q' + ecrire(c[0] - o[0], c[1] - o[1]) + (m[0] < o[0] ? '' : ' ') + ecrire(m[0] - o[0], m[1] - o[1]);
    o = m;
  }
  const f = dix(pts[pts.length - 1]);
  return d + 'L' + ecrire(...f) + 'Z';
}

const lerp = (L, t) => {
  if (typeof L === 'number') return L;
  const s = Math.min(Math.max(t, 0), 0.99999) * (L.length - 1), i = Math.floor(s), u = s - i;
  const f = u * u * (3 - 2 * u);
  return L[i] + (L[i + 1] - L[i]) * f;
};

/* Un brin : { ecart, ep, de, a, pic, b1, b2 }
   ecart : distance à la ligne centrale, un nombre ou une liste de valeurs le long de la ligne.
   ep : épaisseur maximale. de, a : début et fin sur la ligne (0 à 1). pic : place du renflement.
   b1, b2 : forme des deux bouts (plus grand = plus effilé).
   avance : part déjà dessinée (0 à 1). La pointe reste effilée pendant qu'elle avance. */
export function dessinerBrin(b, epine, avance = 1, pas = 72) {
  const { ecart = 0, ep, de = 0, a = 1, pic = 0.5, b1 = 1, b2 = 1 } = b;
  const haut = [], bas = [];
  for (let i = 0; i <= pas; i++) {
    const s = (i / pas) * avance, t = de + (a - de) * s;
    const v = s < pic ? Math.pow(Math.sin((s / pic) * Math.PI / 2), b1) : Math.pow(Math.sin(((1 - s) / (1 - pic)) * Math.PI / 2), b2);
    const pointe = avance < 1 ? Math.min(1, (avance - s) / 0.14) : 1;
    const e = (ep * v * Math.sin(pointe * Math.PI / 2)) / 2;
    const c = point(epine, t), n = normale(epine, t), d = lerp(ecart, t);
    const x = c[0] + n[0] * d, y = c[1] + n[1] * d;
    haut.push([x - n[0] * e, y - n[1] * e]);
    bas.push([x + n[0] * e, y + n[1] * e]);
  }
  return lisseCourt(haut.concat(bas.reverse()));
}
