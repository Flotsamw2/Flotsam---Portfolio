// Entrées au défilement, une seule fois : le titre et les 3 cases de « Autres créations », puis le titre du contact.
// Sans JavaScript, avec « réduire les animations » ou si la section est déjà à l'écran, tout est simplement à sa place.
import { animer, reduit, surReduit } from './mouvement.js';
// decalage : attente entre deux éléments qui entrent en même temps, en ms.
// repere : la hauteur de l'élément, de 0 (son haut) à 1 (son bas), qui déclenche son entrée.
const SECTIONS = [
  { ou: '.creations', decalage: 90, entrees: [
    { ou: '#titre-creations', cote: -1, duree: 800 },
    { ou: '.creation--1', cote: 1, duree: 800 },
    { ou: '.creation--2', cote: -1, duree: 800 },
    { ou: '.creation--3', cote: 1, duree: 800 }
  ] },
  // Seul le titre glisse, depuis la gauche : la photo reste fixe (Paul, 26/12/2026) et le titre ne passe jamais sur le visage.
  { ou: '.contact', decalage: 0, entrees: [
    { ou: '#titre-contact', cote: -1, duree: 750, repere: 0.5 }
  ] }
];
const LIGNE = 0.86;       // un élément entre quand son repère passe cette hauteur de la fenêtre

function lancer({ ou, decalage, entrees }) {
  const section = document.querySelector(ou);
  let attente = [];
  const haut = (e, repere = 0) => section.getBoundingClientRect().top + e.offsetTop + repere * e.offsetHeight; // place réelle, sans le décalage d'attente

  function preparer() {
    if (reduit()) return;
    section.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); // une image cachée par le bord ne serait pas demandée
    attente = entrees.map((r) => ({ ...r, element: section.querySelector(r.ou) })).filter((r) => haut(r.element) > innerHeight);
    for (const r of attente) {
      const b = r.element.getBoundingClientRect();
      r.depart = r.cote < 0 ? -b.left - Math.max(b.width, r.element.scrollWidth) - 20 : document.documentElement.clientWidth - b.left + 20;
      r.element.style.translate = `${r.depart}px`;
    }
    suivre();
  }
  function montrer(r, delai = 0) {
    r.element.style.translate = '';
    animer(r.element, [{ translate: `${r.depart}px` }, { translate: '0px' }], { duration: r.duree, delay: delai, fill: 'backwards' });
    // Dans la case, l'image va moins vite que son cadre : le même principe que la photo et le nom du carrousel.
    const image = r.element.querySelector('.image');
    if (image) animer(image, [{ translate: `${-r.cote * 12}%`, scale: 1.25 }, { translate: '0%', scale: 1 }], { duration: 950, delay: delai, fill: 'backwards' });
  }
  function suivre() {
    if (!attente.length) return;
    const prets = attente.filter((r) => haut(r.element, r.repere) < LIGNE * innerHeight);
    attente = attente.filter((r) => !prets.includes(r));
    prets.forEach((r, i) => montrer(r, i * decalage));
  }
  function toutMontrer() { attente.forEach((r) => { r.element.style.translate = ''; }); attente = []; }

  // Préparé juste avant l'arrivée de la section, pas à l'ouverture de la page.
  const approche = new IntersectionObserver(([e]) => { if (e.isIntersecting) { approche.disconnect(); preparer(); } }, { rootMargin: '0px 0px 80% 0px' });
  approche.observe(section);
  addEventListener('scroll', suivre, { passive: true });
  // Seulement si la largeur change : sur téléphone, la barre d'adresse qui se replie change la hauteur.
  let largeur = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== largeur) { largeur = innerWidth; toutMontrer(); } });
  addEventListener('beforeprint', toutMontrer);
  section.addEventListener('focusin', toutMontrer); // au clavier, on ne sélectionne jamais une case invisible
  surReduit(toutMontrer);
}
SECTIONS.forEach(lancer);
