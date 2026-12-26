// Trames de points des créateurs, des autres créations et du contact. Déjà allégées : elles sont servies telles quelles,
// car les repasser dans l'outil d'images d'Astro doublerait leur poids. Les petites tailles servent aux écrans ordinaires étroits.
import blanche from './assets/v2/createurs/trame-blanche.webp';
import blanche960 from './assets/v2/createurs/trame-blanche-960.webp';
import nuit from './assets/v2/createurs/trame-nuit.webp';
import nuit960 from './assets/v2/createurs/trame-nuit-960.webp';
import nuit720 from './assets/v2/createurs/trame-nuit-720.webp';
import violette from './assets/v2/createurs/trame-violette.webp';
import violette960 from './assets/v2/createurs/trame-violette-960.webp';

const image = (grande: ImageMetadata, ...petites: ImageMetadata[]) => ({
  src: grande.src, srcset: [...petites, grande].map((t) => `${t.src} ${t.width}w`).join(', '), width: grande.width, height: grande.height
});
export const TRAMES = { blanche: image(blanche, blanche960), nuit: image(nuit, nuit720, nuit960), violette: image(violette, violette960) };
