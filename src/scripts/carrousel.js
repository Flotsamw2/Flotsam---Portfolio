/* Carrousel des créateurs. Le glissement au doigt est celui du navigateur : ici, on suit seulement où il en est.
   Flèches, visages et points : le créateur suivant pousse celui d'avant, toujours d'un seul écran, même de Luz World à Popcorn.
   Défilement automatique : toutes les 6 s, arrêté pour de bon au premier geste du visiteur. */
const PAUSE_MS = 6000, GLISSE_MS = 500;

export function lancerCarrousel() {
  const section = document.querySelector('[data-carrousel]');
  if (!section) return;
  const scene = section.querySelector('[data-scene]');
  const createurs = [...scene.children];
  const points = [...section.querySelectorAll('[data-point]')];
  const annonce = section.querySelector('[data-annonce]');
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const n = createurs.length;
  let actif = -1, mouvements = [];

  function marquer(i) {
    if (i === actif) return;
    actif = i;
    createurs.forEach((c, j) => { c.inert = j !== i; });
    points.forEach((p, j) => (j === i ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current')));
  }
  const lire = () => marquer(Math.max(0, Math.min(n - 1, Math.round(scene.scrollLeft / scene.clientWidth))));

  function finir() {
    mouvements.forEach((m) => m.cancel());
    mouvements = [];
    scene.style.scrollSnapType = '';
  }

  function aller(i, sens = i > actif ? 1 : -1) {
    if (i === actif) return;
    finir();
    const avant = actif;
    // Sans ça, le navigateur suit l'écran animé pour rester calé dessus, et saute un créateur.
    scene.style.scrollSnapType = 'none';
    scene.scrollTo({ left: i * scene.clientWidth, behavior: 'instant' });
    marquer(i);
    if (reduit.matches) return finir();
    // On est déjà sur le nouveau : l'ancien est ramené à l'écran le temps de sortir, le nouveau arrive de l'autre côté.
    const options = { duration: GLISSE_MS, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };
    const x = (k) => ({ transform: `translateX(${k * 100}%)` });
    mouvements = [
      createurs[avant].animate([x(i - avant), x(i - avant - sens)], options),
      createurs[i].animate([x(sens), x(0)], options)
    ];
    mouvements[1].onfinish = finir;
  }

  // Une demande du visiteur : adresse à jour, annonce pour les lecteurs d'écran, clavier gardé sur le même bouton.
  function choisir(i, sens) {
    const nav = document.activeElement?.closest?.('[data-choix]');
    const rang = nav ? [...nav.querySelectorAll('a')].indexOf(document.activeElement) : -1;
    aller(i, sens);
    history.replaceState(null, '', `#${createurs[i].id}`);
    annonce.textContent = points[i].getAttribute('aria-label');
    if (rang >= 0) createurs[i].querySelectorAll('[data-choix] a')[rang].focus({ preventScroll: true });
  }

  section.addEventListener('click', (e) => {
    const lien = e.target.closest('a[href^="#"]');
    if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const i = createurs.findIndex((c) => `#${c.id}` === lien.hash);
    if (i < 0) return;
    e.preventDefault();
    choisir(i, Number(lien.dataset.pas) || undefined);
  });
  document.addEventListener('keydown', (e) => {
    const pas = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!pas || !visible || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (document.activeElement !== document.body && !section.contains(document.activeElement)) return;
    e.preventDefault();
    choisir((actif + pas + n) % n, pas);
  });

  /* ----- Défilement automatique ----- */
  let visible = false, arrete = false, minuteur = 0;
  function relancer() {
    clearTimeout(minuteur);
    if (arrete || reduit.matches || !visible || document.hidden) return;
    minuteur = setTimeout(() => {
      if (!document.querySelector('dialog[open]')) aller((actif + 1) % n, 1);
      relancer();
    }, PAUSE_MS);
  }
  function arreter() { arrete = true; clearTimeout(minuteur); }

  // Survol : seulement si la souris bouge vraiment. Quand la page défile sous une souris immobile, le visiteur n'a rien demandé.
  let souris = null;
  document.addEventListener('pointermove', (e) => {
    if (arrete || e.pointerType === 'touch') return;
    const bouge = souris && (souris[0] !== e.screenX || souris[1] !== e.screenY);
    souris = [e.screenX, e.screenY];
    if (bouge && section.contains(e.target)) arreter();
  }, { passive: true });
  for (const geste of ['pointerdown', 'click', 'focusin']) section.addEventListener(geste, arreter, { passive: true });
  section.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) arreter(); }, { passive: true });
  document.addEventListener('keydown', arreter);

  new IntersectionObserver(([e]) => { visible = e.intersectionRatio >= 0.6; relancer(); }, { threshold: [0, 0.6] }).observe(section);
  document.addEventListener('visibilitychange', relancer);
  reduit.addEventListener('change', relancer);

  // Images des créateurs cachés : chargées à l'approche de la section, pour ne jamais glisser vers un écran vide.
  const approche = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    approche.disconnect();
    scene.querySelectorAll('img[loading="lazy"]').forEach((image) => { image.loading = 'eager'; });
  }, { rootMargin: '100% 0px' });
  approche.observe(section);

  scene.addEventListener('scroll', lire, { passive: true });
  lire();
}
