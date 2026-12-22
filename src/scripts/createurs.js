/* Section créateurs : affiche le créateur qui correspond à la position dans la section.
   Le défilement n'est jamais bloqué ni modifié : on lit seulement où en est la page. */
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

  function afficher(n) {
    if (n === actif) return;
    actif = n;
    createurs.forEach((c, i) => {
      c.dataset.etat = i === n ? 'actif' : i < n ? 'avant' : 'apres';
      c.inert = !ecranBas.matches && i !== n;
    });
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
  function aller(n) {
    if (!reperes[n]) return;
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

  // Écran très bas : les créateurs sont l'un sous l'autre, les liens mènent alors à chacun d'eux.
  function modeAffichage() {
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
