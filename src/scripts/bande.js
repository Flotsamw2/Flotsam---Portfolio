// Bande violette de l'accueil : la suite, dans Popcorn, attend que le créateur arrive à l'écran, puis se déroule. Une seule fois.
// Tout le dessin est dans global.css (.bande). Sans JavaScript ou avec « réduire les animations », la bande est entière.
const LIGNE = 0.55; // elle part quand le haut des créateurs passe cette hauteur de la fenêtre
const bande = document.querySelector('.createur .bande');

bande.dataset.bande = 'attente';
new IntersectionObserver(async ([e], guetteur) => {
  if (!e.isIntersecting) return;
  guetteur.disconnect();
  await Promise.allSettled(bande.getAnimations().map((a) => a.finished)); // arrivée très rapide : le début se termine d'abord
  bande.dataset.bande = 'deroulee';
}, { rootMargin: `0px 0px ${-100 * (1 - LIGNE)}% 0px` }).observe(document.querySelector('[data-carrousel]'));
addEventListener('beforeprint', () => { bande.dataset.bande = 'deroulee'; });
