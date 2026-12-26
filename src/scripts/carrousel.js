/* Carrousel des créateurs. Le glissement au doigt est celui du navigateur : ici, on suit seulement où il en est.
   Flèches, visages et points : le créateur suivant pousse celui d'avant, toujours d'un seul écran, même de Luz World à Popcorn.
   Défilement automatique : toutes les 6 s, arrêté pour de bon dès que le visiteur se sert du carrousel. */
const PAUSE_MS = 6000, GLISSE_MS = 500;

export function lancerCarrousel() {
  const section = document.querySelector('[data-carrousel]');
  if (!section) return;
  const scene = section.querySelector('[data-scene]');
  const createurs = [...scene.children];
  const points = [...section.querySelectorAll('[data-point]')];
  const fleches = [...section.querySelectorAll('[data-pas]')];
  const nom = (i) => points[i].getAttribute('aria-label');
  const annonce = section.querySelector('[data-annonce]');
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const n = createurs.length;
  let actif = -1, mouvements = [];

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
    if (arrete || reduit.matches || !visible || document.hidden) return;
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
  reduit.addEventListener('change', () => relancer());

  scene.addEventListener('scroll', () => { charger(); lire(); }, { passive: true });
  lire();
}
