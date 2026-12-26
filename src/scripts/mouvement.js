// Réglages communs des mouvements du site : carrousel des créateurs et entrées au défilement.
// Sans rebond, avec un départ moins brusque que celui des boutons : l'écart de vitesse entre les plans a le temps de se voir.
const GLISSE = 'cubic-bezier(0.32, 0.72, 0, 1)';
const media = matchMedia('(prefers-reduced-motion: reduce)');
export const reduit = () => media.matches;
export const surReduit = (f) => media.addEventListener('change', f);
export const animer = (element, images, options) => element.animate(images, { easing: GLISSE, ...options });
