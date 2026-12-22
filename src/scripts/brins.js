/* Brins du Faisceau, hors de l'accueil animé : tracé derrière « +2,5M » et rubans autour des créateurs.
   Même famille que scripts/faisceau.js (dont l'animation validée ne change pas) : des brins d'épaisseur
   variable, effilés aux deux bouts, serrés d'un côté et ouverts en éventail de l'autre. */
import { point, normale, lisse } from './faisceau';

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
  return lisse(haut.concat(bas.reverse()));
}
