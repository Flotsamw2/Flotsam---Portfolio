/* Section créateurs : affiche le créateur qui correspond à la position dans la section.
   Le défilement n'est jamais bloqué ni modifié : on lit seulement où en est la page.
   Au doigt, on passe aussi d'un créateur à l'autre en glissant vers la gauche ou la droite. */
import { COMPOSITIONS } from './compositions';
import { dessinerBrin } from './brins';

export function lancerCreateurs() {
  const section = document.querySelector('[data-createurs]');
  if (!section) return;
  const scene = section.querySelector('[data-scene]');
  const createurs = [...section.querySelectorAll('[data-createur]')];
  const reperes = [...section.querySelectorAll('[data-repere]')];
  const choix = [...section.querySelectorAll('[data-choix]')];
  const fleches = [...section.querySelectorAll('[data-pas]')];
  const annonce = section.querySelector('[data-annonce]');
  const ids = createurs.map((c) => c.dataset.createur);
  const ecranBas = matchMedia('(max-height: 500px)');
  let actif = -1;

  /* À l'arrivée sur un créateur, ses brins se dessinent d'un bout à l'autre (660 ms en tout). */
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const TRACE_MS = 600, DECALAGE_MS = 30;
  let image = 0;
  function pinceau(createur) {
    const composition = COMPOSITIONS[createur.dataset.brinsNom];
    if (!composition) return () => {};
    const chemins = [...createur.querySelectorAll('[data-brin]')].map((el) => {
      const [plan, i] = el.dataset.brin.split('-');
      return { el, brin: composition[plan].brins[i], epine: composition[plan].epine };
    });
    return (ms) => chemins.forEach(({ el, brin, epine }) => {
      const x = Math.min(1, Math.max(0, (ms - brin.rang * DECALAGE_MS) / TRACE_MS));
      el.setAttribute('d', dessinerBrin(brin, epine, 1 - Math.pow(1 - x, 3)));
    });
  }
  function tracer(createur) {
    cancelAnimationFrame(image);
    const dessiner = pinceau(createur);
    if (reduit.matches) return dessiner(Infinity);
    let debut;
    const total = TRACE_MS + DECALAGE_MS * 2;
    const suivante = (t) => {
      debut ??= t;
      dessiner(t - debut);
      if (t - debut < total) image = requestAnimationFrame(suivante);
    };
    dessiner(0);
    image = requestAnimationFrame(suivante);
  }

  function afficher(n, auDoigt = false) {
    if (n === actif) return;
    if (!auDoigt) finirGlisse();
    actif = n;
    createurs.forEach((c, i) => {
      c.dataset.etat = i === n ? 'actif' : i < n ? 'avant' : 'apres';
      c.inert = !ecranBas.matches && i !== n;
    });
    // Au doigt, un créateur encore à l'écran garde ses brins : on ne les redessine pas.
    if (!ecranBas.matches && (!auDoigt || sansBrins.has(n))) tracer(createurs[n]);
    sansBrins.delete(n);
    choix.forEach((a, i) => (i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    fleches.forEach((f) => f.setAttribute('aria-disabled', String(!createurs[n + Number(f.dataset.pas)])));
  }

  function lire() {
    if (ecranBas.matches) return;
    const course = section.offsetHeight - scene.offsetHeight;
    if (course <= 0) return;
    const avance = -section.getBoundingClientRect().top / course;
    afficher(Math.max(0, Math.min(createurs.length - 1, Math.floor(avance * createurs.length))));
  }

  // Un visage ou une flèche : la page va directement là où ce créateur s'affiche.
  function aller(n, auDoigt = false) {
    if (!reperes[n]) return;
    if (auDoigt) afficher(n, true);
    scrollTo({ top: Math.round(reperes[n].getBoundingClientRect().top + scrollY), behavior: 'instant' });
    lire();
    annonce.textContent = choix[n].querySelector('img').alt;
  }
  choix.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    history.replaceState(null, '', a.hash);
    aller(i);
  }));
  fleches.forEach((f) => f.addEventListener('click', () => aller(actif + Number(f.dataset.pas))));

  /* ----- Glissement au doigt -----
     « position » vaut 0 sur le premier créateur, 1 sur le deuxième, et ainsi de suite.
     Doigt posé : elle suit le doigt exactement. Doigt levé : un ressort la termine, à la vitesse du geste.
     Le glissement vertical reste au navigateur (touch-action dans Createurs.astro). */
  const SEUIL_PX = 8, VITESSE_MIN = 0.3 /* px par ms */, RESSORT = 0.02 /* par ms */;
  const dernier = createurs.length - 1;
  const sansBrins = new Set();
  let position = 0, ecart = 0, geste = null, ressort = 0, finGeste = 0;

  function placer() {
    createurs.forEach((c, i) => {
      const vu = Math.abs(i - position) < 1;
      // Il entre à l'écran sans ses brins : ils se dessinent s'il est choisi, comme avec les flèches.
      if (vu && !c.hasAttribute('data-vu') && i !== actif && !reduit.matches) {
        pinceau(c)(0);
        sansBrins.add(i);
      }
      c.toggleAttribute('data-vu', vu);
      c.style.transform = vu ? `translate3d(${(i - position) * 100}%, 0, 0)` : '';
    });
    scene.style.transform = ecart ? `translate3d(0, ${ecart}px, 0)` : '';
  }

  function finirGlisse() {
    cancelAnimationFrame(ressort);
    ressort = 0;
    geste = null;
    if (!scene.hasAttribute('data-glisse')) return;
    position = actif;
    ecart = 0;
    placer();
    scene.offsetWidth; // tout est en place avant de rendre les transitions
    scene.removeAttribute('data-glisse');
    createurs.forEach((c) => { c.style.transform = ''; c.removeAttribute('data-vu'); });
  }

  // Ressort sans rebond jusqu'au créateur actif. On peut le rattraper en plein vol.
  function lacher(vitesse) {
    cancelAnimationFrame(ressort);
    if (reduit.matches) return finirGlisse();
    const depart = position - actif, ecartDepart = ecart;
    let elan = vitesse + RESSORT * depart;
    if (elan * depart < 0) elan = 0; // jamais plus loin que l'arrivée
    let debut;
    const suivante = (t) => {
      debut ??= t;
      const ms = t - debut, frein = Math.exp(-RESSORT * ms);
      position = actif + (depart + elan * ms) * frein;
      ecart = ecartDepart * (1 + RESSORT * ms) * frein;
      if (ms > 0 && Math.abs(position - actif) * scene.offsetWidth < 0.5 && Math.abs(ecart) < 0.5) return finirGlisse();
      placer();
      ressort = requestAnimationFrame(suivante);
    };
    ressort = requestAnimationFrame(suivante);
  }

  // Au bout de la liste, ça résiste au lieu de bloquer net.
  const elastique = (x) => (1 - 1 / (x * 0.55 + 1)) * 0.5;
  const retenir = (p) => (p < 0 ? -elastique(-p) : p > dernier ? dernier + elastique(p - dernier) : p);

  scene.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || !e.isPrimary || ecranBas.matches || visualViewport?.scale > 1.01) return;
    const enVol = scene.hasAttribute('data-glisse');
    cancelAnimationFrame(ressort);
    if (!enVol) position = actif;
    geste = { id: e.pointerId, x: e.clientX, y: e.clientY, pris: false, depart: position, points: [] };
  });

  scene.addEventListener('pointermove', (e) => {
    if (geste?.id !== e.pointerId) return;
    if (!geste.pris) {
      const dx = Math.abs(e.clientX - geste.x), dy = Math.abs(e.clientY - geste.y);
      if (dx < SEUIL_PX || dx < dy) return;
      geste.pris = true;
      geste.x = e.clientX; // on part d'ici : pas de saut
      scene.setPointerCapture(e.pointerId);
      scene.setAttribute('data-glisse', '');
      createurs[actif].setAttribute('data-vu', '');
    }
    geste.points.push([e.timeStamp, e.clientX]);
    while (geste.points.length > 2 && e.timeStamp - geste.points[0][0] > 100) geste.points.shift();
    position = retenir(geste.depart - (e.clientX - geste.x) / scene.offsetWidth);
    placer();
  });

  function lever(e) {
    if (geste?.id !== e.pointerId) return;
    const { pris, depart, points } = geste;
    geste = null;
    if (!pris) { // simple appui ou défilement vertical : on termine le mouvement en cours, s'il y en a un
      if (scene.hasAttribute('data-glisse')) lacher(0);
      return;
    }
    finGeste = e.timeStamp;
    const [t0, x0] = points[0], [t1, x1] = points.at(-1);
    const vitesse = e.type === 'pointerup' && t1 > t0 && e.timeStamp - t1 < 80 ? -(x1 - x0) / (t1 - t0) : 0;
    let but = Math.round(position);
    if (e.type === 'pointercancel') but = actif;
    else if (Math.abs(vitesse) > VITESSE_MIN) {
      const sens = Math.sign(vitesse);
      but = (position - depart) * sens > 0 ? actif + sens : sens > 0 ? Math.ceil(position) : Math.floor(position);
    }
    but = Math.max(0, Math.min(dernier, but));
    if (but !== actif) {
      // La page se cale sur ce créateur. Si la scène n'était pas tout à fait en place, elle y glisse au lieu de sauter.
      const avant = scene.getBoundingClientRect().top;
      scene.style.transform = '';
      aller(but, true);
      ecart = avant - scene.getBoundingClientRect().top;
      placer();
    }
    lacher(vitesse / scene.offsetWidth);
  }
  scene.addEventListener('pointerup', lever);
  scene.addEventListener('pointercancel', lever);
  // Un glissement qui finit sur un bouton ne doit pas l'activer.
  scene.addEventListener('click', (e) => {
    if (finGeste && e.timeStamp - finGeste < 50) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  // Page agrandie avec deux doigts : on rend le glissement au navigateur, pour se déplacer dans la page.
  visualViewport?.addEventListener('resize', () => { scene.style.touchAction = visualViewport.scale > 1.01 ? 'auto' : ''; });

  // Écran très bas : les créateurs sont l'un sous l'autre, les liens mènent alors à chacun d'eux.
  function modeAffichage() {
    finirGlisse();
    ids.forEach((id, i) => {
      const [porteur, autre] = ecranBas.matches ? [createurs[i], reperes[i]] : [reperes[i], createurs[i]];
      autre.removeAttribute('id');
      porteur.id = id;
    });
    actif = -1;
    if (ecranBas.matches) afficher(0);
    else lire();
  }
  ecranBas.addEventListener('change', modeAffichage);
  modeAffichage();

  addEventListener('scroll', lire, { passive: true });
  addEventListener('resize', lire);
  addEventListener('load', lire); // arrivée directe sur le lien d'un créateur
}
