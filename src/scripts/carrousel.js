/* Carrousel des créateurs. Le glissement au doigt est celui du navigateur : ici, on suit seulement où il en est.
   Flèches, visages et points : le créateur suivant pousse celui d'avant, toujours d'un seul écran, même de Luz World à Popcorn.
   Défilement automatique : toutes les 6 s, arrêté pour de bon dès que le visiteur se sert du carrousel. */
import { animer, reduit, surReduit } from './mouvement.js';
const PAUSE_MS = 6000, GLISSE_MS = 700;
// Chaque plan d'un écran a sa vitesse. ecart : chemin en plus de l'écran, en largeurs d'écran. Positif : devant, plus rapide ;
// négatif : derrière, plus lent. duree : le fond s'arrête d'abord, les plans se posent juste après.
// Au doigt, les mêmes écarts sont dans Createur.astro (--avance).
const PLANS = [
  { ou: '.photo', ecart: 0.18, duree: 800 },
  { ou: '.createur--popcorn .nom, .createur--luz-world .nom, .mot2', ecart: 0.6, duree: 900 },
  { ou: '.createur--anyone .nom, .createur--nassim-sahili .mot1', ecart: -0.35, duree: 900 },
  { ou: '.infos', ecart: 0.08, duree: 750 }
];

export function lancerCarrousel() {
  const section = document.querySelector('[data-carrousel]');
  if (!section) return;
  const scene = section.querySelector('[data-scene]');
  const createurs = [...scene.children];
  const points = [...section.querySelectorAll('[data-point]')];
  const fleches = [...section.querySelectorAll('[data-pas]')];
  const nom = (i) => points[i].getAttribute('aria-label');
  const annonce = section.querySelector('[data-annonce]');
  const n = createurs.length;
  let actif = -1, mouvements = [];
  const plans = createurs.map((c) => PLANS.flatMap((p) => [...c.querySelectorAll(p.ou)].filter((e) => !e.closest('.mot1, .mot2') || c.id === 'nassim-sahili')
    .map((element) => ({ element, ...p }))));

  function marquer(i) {
    if (i === actif) return;
    actif = i;
    createurs.forEach((c, j) => { c.inert = j !== i; });
    points.forEach((p, j) => (j === i ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current')));
    // Les flèches ne bougent pas : seul leur nom, pour les lecteurs d'écran, suit le créateur affiché.
    fleches.forEach((f) => f.setAttribute('aria-label', `Créateur ${f.dataset.sens} : ${nom((i + Number(f.dataset.pas) + n) % n)}`));
  }
  const lire = () => marquer(Math.max(0, Math.min(n - 1, Math.round(scene.scrollLeft / scene.clientWidth))));

  function finir() {
    mouvements.forEach((m) => m.cancel());
    mouvements = [];
    scene.style.scrollSnapType = '';
  }

  function aller(i, sens = i > actif ? 1 : -1) {
    if (i === actif) return;
    charger();
    // Où en est chaque écran, même en plein mouvement : un clic rapide repart de là, sans saut.
    const large = scene.clientWidth, bord = scene.getBoundingClientRect().left;
    const etat = createurs.map((c, j) => ({ x: c.getBoundingClientRect().left - bord, plans: plans[j].map((p) => parseFloat(getComputedStyle(p.element).translate) || 0) }));
    const vus = etat.map((e) => Math.abs(e.x) < large - 1);
    finir();
    // Sans ça, le navigateur suit l'écran animé pour rester calé dessus, et saute un créateur.
    scene.style.scrollSnapType = 'none';
    scene.scrollTo({ left: i * large, behavior: 'instant' });
    marquer(i);
    if (reduit()) return finir();
    // Les écrans forment une bande : le nouveau se colle au dernier visible, puis toute la bande avance jusqu'à lui.
    const places = etat.filter((e, j) => vus[j]).map((e) => e.x);
    const depart = vus[i] ? etat[i].x : sens > 0 ? Math.max(...places) + large : Math.min(...places) - large;
    createurs.forEach((c, j) => {
      const entre = j === i;
      if (!entre && !vus[j]) return;
      const x0 = entre ? depart : etat[j].x, x1 = x0 - depart, place = (j - i) * large;
      mouvements.push(animer(c, [{ transform: `translateX(${x0 - place}px)` }, { transform: `translateX(${x1 - place}px)` }], { duration: GLISSE_MS }));
      plans[j].forEach((p, k) => {
        const de = vus[j] ? etat[j].plans[k] : p.ecart * x0;
        mouvements.push(animer(p.element, [{ translate: `${de}px` }, { translate: `${p.ecart * x1}px` }], { duration: entre ? p.duree : GLISSE_MS }));
      });
    });
    const encours = mouvements;
    encours[0].finished.then(() => { if (encours === mouvements) scene.style.scrollSnapType = ''; }, () => {});
  }

  // Une demande du visiteur : adresse à jour, annonce pour les lecteurs d'écran, clavier gardé sur le même visage.
  function choisir(i, sens) {
    arreter();
    const nav = document.activeElement?.closest?.('[data-choix]');
    const rang = nav ? [...nav.querySelectorAll('a')].indexOf(document.activeElement) : -1;
    aller(i, sens);
    history.replaceState(null, '', `#${createurs[i].id}`);
    annonce.textContent = nom(i);
    if (rang >= 0) createurs[i].querySelectorAll('[data-choix] a')[rang].focus({ preventScroll: true });
  }

  section.addEventListener('click', (e) => {
    const lien = e.target.closest('a[href^="#"]');
    if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const i = createurs.findIndex((c) => `#${c.id}` === lien.hash);
    if (i < 0) return;
    e.preventDefault();
    choisir(i);
  });
  fleches.forEach((f) => f.addEventListener('click', () => {
    const pas = Number(f.dataset.pas);
    choisir((actif + pas + n) % n, pas);
  }));
  document.addEventListener('keydown', (e) => {
    const pas = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!pas || !visible || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (document.activeElement !== document.body && !section.contains(document.activeElement)) return;
    e.preventDefault();
    choisir((actif + pas + n) % n, pas);
  });

  /* ----- Images des créateurs cachés ----- */
  // Demandées 1 s après l'ouverture de la page, ou tout de suite si le visiteur défile ou arrive par un lien (#anyone).
  // Affichées et décodées d'un coup (sync) : l'écran qui glisse n'arrive jamais sans sa photo.
  function charger() {
    if (!scene.hasAttribute('data-attente')) return;
    scene.querySelectorAll('.photo, .trame').forEach((image) => { image.decoding = 'sync'; image.loading = 'eager'; });
    scene.removeAttribute('data-attente');
    removeEventListener('scroll', charger);
  }
  const pret = (i) => [...createurs[i].querySelectorAll('.photo, .trame')].every((image) => image.complete);
  addEventListener('scroll', charger, { passive: true });
  if (scrollY > 0 || createurs.some((c) => `#${c.id}` === location.hash)) charger();
  else if (document.readyState === 'complete') setTimeout(charger, 1000);
  else addEventListener('load', () => setTimeout(charger, 1000), { once: true });

  /* ----- Défilement automatique ----- */
  let visible = false, arrete = false, minuteur = 0, doigt = null;
  const survol = matchMedia('(hover: hover) and (pointer: fine)');
  // Pas de changement sous le curseur au moment de cliquer, ni sous un doigt posé : on attend, sans arrêter.
  const occupe = () => doigt || document.querySelector('dialog[open]') || (survol.matches && section.querySelector('a:hover, button:hover'));
  function relancer(delai = PAUSE_MS) {
    clearTimeout(minuteur);
    if (arrete || reduit() || !visible || document.hidden) return;
    minuteur = setTimeout(() => {
      if (occupe() || !pret((actif + 1) % n)) return relancer(1000);
      aller((actif + 1) % n, 1);
      relancer();
    }, delai);
  }
  function arreter() { arrete = true; clearTimeout(minuteur); }

  // Arrêt définitif seulement quand le visiteur se sert du carrousel : bouton, visage, point, flèche du clavier (choisir),
  // tabulation, glissement de côté. Bouger la souris, cliquer dans le vide ou faire défiler la page n'arrête rien.
  section.addEventListener('click', (e) => { if (e.target.closest('a, button')) arreter(); });
  section.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) arreter(); });
  section.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) arreter(); }, { passive: true });
  section.addEventListener('touchstart', (e) => { doigt = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  section.addEventListener('touchmove', (e) => {
    if (!doigt) return;
    const x = Math.abs(e.touches[0].clientX - doigt[0]), y = Math.abs(e.touches[0].clientY - doigt[1]);
    if (x > 10 && x > y) arreter();
  }, { passive: true });
  for (const fin of ['touchend', 'touchcancel']) section.addEventListener(fin, () => { doigt = null; }, { passive: true });

  // À l'écran : au moins 60 % de la section, ou de la fenêtre si elle est plus petite que la section.
  new IntersectionObserver(([e]) => {
    const vu = e.intersectionRect.height >= 0.6 * Math.min(e.boundingClientRect.height, innerHeight);
    if (vu !== visible) { visible = vu; relancer(); }
  }, { threshold: [0, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8] }).observe(section);
  document.addEventListener('visibilitychange', () => relancer());
  surReduit(() => { finir(); relancer(); });

  scene.addEventListener('scroll', () => { charger(); lire(); }, { passive: true });
  lire();
}
