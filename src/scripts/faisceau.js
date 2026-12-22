/* Faisceau : le fond animé de l'accueil (brandbook partie 9, réglages dans _brief/suivi.md).
   Repris tel quel de la maquette validée (_maquettes/animations.html, version « Faisceau »),
   avec une seule règle ajoutée le 20/12/2026 : aucun brin ne passe derrière le bouton du haut,
   même sur un petit téléphone ou un téléphone tenu à l'horizontale. Un brin qui l'atteindrait
   à un moment de son mouvement est raccourci, ou retiré s'il deviendrait trop court. */

/* ================= Couleurs ================= */
const C = {
  violet: '#772CE8',     // couleur signature, profondeur de devant
  dessous: '#4A1BA6',    // violet foncé, réservé au Faisceau
  profond: '#33137A',    // violet profond, réservé au Faisceau
  anthracite: '#272932', // profondeur la plus lointaine
  blanc: '#FEFEFE'       // un seul brin fin, tout devant
};

/* ================= Cadrages =================
   Ligne centrale du faisceau, en fractions de la largeur et de la hauteur.
   « large » : écran plus large que haut. « etroit » : téléphone, brins 1,3 fois plus épais. */
const CADRAGES = {
  large: { epine: [[-0.25, 0.36], [0.10, 0.19], [0.44, 0.095], [0.74, 0.15], [0.98, 0.35], [1.26, 0.62]], m: 1, calage: 0.37 },
  etroit: { epine: [[-0.60, 0.31], [0.00, 0.215], [0.55, 0.17], [1.10, 0.205], [1.75, 0.32], [2.30, 0.45]], m: 1.3, calage: 0.35 }
};

// Écart de chaque brin le long de la ligne : presque rien à gauche, large à droite (éventail).
const OUVERTURE = [0.25, 0.35, 0.55, 0.8, 1.05, 1.3];

/* ================= Les 4 profondeurs, de la plus lointaine à la plus proche =================
   k : réaction au défilement. dx, dy : glissement (en u) en d1 secondes. rot : rotation (degrés) en d2 secondes.
   e : délai d'apparition (ms). Chaque brin : [écart, croisement, épaisseur, portion, couleur, pic, a, b]. */
const PROFONDEURS = [
  { k: 0.03, dx: 0.03, dy: 0.008, d1: 30, rot: 1.28, d2: 42, e: 0, brins: [
    [0.16, 0.00, 0.07, [0.10, 0.70], C.anthracite, 0.55, 1.2, 1.0],
    [-0.10, 0.03, 0.03, [0.02, 0.66], C.profond, 0.6, 1.2, 0.9]] },
  { k: 0.06, dx: -0.04, dy: 0.024, d1: 23, rot: -1.6, d2: 34, e: 60, brins: [
    [-0.05, 0.00, 0.062, [0.00, 0.94], C.dessous, 0.42, 1.0, 1.1],
    [0.10, -0.04, 0.034, [0.18, 0.98], C.dessous, 0.6, 1.5, 0.8]] },
  { k: 0.09, dx: 0.05, dy: -0.016, d1: 18, rot: 1.44, d2: 38, e: 110, brins: [
    [0.00, 0.06, 0.088, [0.00, 1.00], C.violet, 0.5, 1.0, 1.1],
    [0.15, 0.00, 0.022, [0.36, 1.00], C.violet, 0.35, 1.3, 0.8]] },
  { k: 0.12, dx: -0.03, dy: -0.024, d1: 15, rot: -1.12, d2: 25, e: 170, brins: [
    [-0.03, 0.09, 0.011, [0.22, 0.80], C.blanc, 0.55, 1.6, 1.6]] }
];

const SORTIE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const APPARITION_MS = 650;  // par profondeur ; avec les délais, 820 ms au total
const GLISSE_ENTREE = 0.04; // léger glissement pendant l'apparition (en u)
const MARGE_BOUTON = 8;     // px de marge autour du bouton du haut

/* ================= Dessin d'un brin =================
   Un brin suit une courbe passant par des points. Son épaisseur part de zéro, gonfle jusqu'à
   un maximum puis retombe à zéro : les deux bouts sont effilés, chaque brin a son propre profil. */
export function point(P, t) {
  const n = P.length - 1, s = Math.min(t, 0.99999) * n, i = Math.floor(s), u = s - i;
  const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, n)];
  const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
}
export function normale(P, t) {
  const a = point(P, Math.max(t - 0.004, 0)), b = point(P, Math.min(t + 0.004, 1));
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  return [-dy / l, dx / l];
}
export function lisse(pts) {
  const f = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  let d = 'M' + f(pts[0]);
  for (let i = 1; i < pts.length - 1; i++) {
    const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    d += 'Q' + f(pts[i]) + ' ' + f(m);
  }
  return d + 'L' + f(pts[pts.length - 1]) + 'Z';
}
export function brin([ecart, croise, W, portion, couleur, pic, a, b], epine, m, w, h, u) {
  let P = epine.map(([x, y]) => [x * w, y * h]);
  const decalages = OUVERTURE.map((o, i) => (ecart * o + croise * (i / 5 - 0.5)) * m * u);
  P = P.map((p, i) => {
    const n = normale(P, i / (P.length - 1));
    return [p[0] + n[0] * decalages[i], p[1] + n[1] * decalages[i]];
  });
  const [t0, t1] = portion, v0 = 0.45, v1 = 0.55, N = 110, haut = [], bas = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N, t = t0 + (t1 - t0) * s;
    const v = s < pic ? Math.pow(Math.sin((s / pic) * Math.PI / 2), a) : Math.pow(Math.sin(((1 - s) / (1 - pic)) * Math.PI / 2), b);
    const e = W * m * u * v, r = v0 + (v1 - v0) * s;
    const c = point(P, t), n = normale(P, t);
    haut.push([c[0] - n[0] * e * (1 - r), c[1] - n[1] * e * (1 - r)]);
    bas.push([c[0] + n[0] * e * r, c[1] + n[1] * e * r]);
  }
  return { contour: haut.concat(bas.reverse()), couleur };
}

/* ================= Contrôle : un brin passe-t-il derrière une zone ? =================
   On essaie le brin à plusieurs moments de son mouvement (glissement, rotation, apparition,
   début du défilement tant que la zone est visible) et on regarde s'il touche la zone. */
function dans(poly, x, y) {
  let oui = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) oui = !oui;
  }
  return oui;
}
function touche(contour, p, u, centre, zone) {
  const b = zone.b + p.k * zone.visibleJusqua;
  const coins = [[zone.l, zone.t], [zone.r, zone.t], [zone.l, b], [zone.r, b]];
  const glissements = [0, 0.25, 0.5, 0.75, 1].map((f) => [p.dx * u * f, p.dy * u * f]).concat([[-GLISSE_ENTREE * u, 0]]);
  for (const [tx, ty] of glissements) {
    for (const f of [0, 0.5, 1]) {
      const a = (p.rot * f * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
      const poly = contour.map(([x, y]) => {
        const X = x - centre[0], Y = y - centre[1];
        return [centre[0] + X * cos - Y * sin + tx, centre[1] + X * sin + Y * cos + ty];
      });
      if (poly.some(([x, y]) => x >= zone.l && x <= zone.r && y >= zone.t && y <= b)) return true;
      if (coins.some(([x, y]) => dans(poly, x, y))) return true;
    }
  }
  return false;
}
function boite(formes, w, h, marge) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  formes.forEach((f) => f.contour.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }));
  x0 = Math.max(x0, -marge); y0 = Math.max(y0, -marge); x1 = Math.min(x1, w + marge); y1 = Math.min(y1, h + marge);
  return { x0, y0, bw: x1 - x0, bh: y1 - y0, centre: [(x0 + x1) / 2, (y0 + y1) / 2] };
}

/* ================= Mise en route ================= */
export function lancerFaisceau() {
  const fond = document.querySelector('[data-faisceau]');
  const accueil = document.getElementById('accueil');
  const chiffre = document.querySelector('.chiffre em');
  const bouton = document.querySelector('.entete__btn');
  if (!fond || !accueil || !chiffre) return;

  const reduitMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const reduit = () => reduitMQ.matches;
  let dim = null;
  let plans = [];

  function zoneDe(el, r) {
    const b = el.getBoundingClientRect();
    return {
      l: b.left - r.left - MARGE_BOUTON, r: b.right - r.left + MARGE_BOUTON,
      t: b.top - r.top - MARGE_BOUTON, b: b.bottom - r.top + MARGE_BOUTON,
      // Tant que la zone est visible, le défilement fait remonter les brins vers elle.
      visibleJusqua: Math.max(0, b.bottom - r.top)
    };
  }

  function construire() {
    const r = fond.getBoundingClientRect(), w = r.width, h = r.height;
    if (!w || !h) return;
    const cadrage = w / h < 0.9 ? 'etroit' : 'large';
    const { epine, m, calage } = CADRAGES[cadrage];
    // Les hauteurs suivent la position réelle de « +2,5M » : sur un écran court, les brins remontent avec le texte.
    const haut = chiffre.getBoundingClientRect().top - r.top;
    const H = Math.max(0.6 * h, Math.min(1.15 * h, haut / calage));
    // Unité d'épaisseur : le petit côté, sauf en portrait où l'on suit la hauteur.
    const u = cadrage === 'etroit' ? Math.min(w, H * 0.46) : Math.min(w, H);
    const marge = 0.22 * u;
    const zone = bouton ? zoneDe(bouton, r) : null;
    dim = { w, h, u, cadrage, H };
    plans = [];
    let retires = 0, raccourcis = 0;

    fond.replaceChildren();
    PROFONDEURS.forEach((p) => {
      let formes = p.brins.map((b) => brin(b, epine, m, w, H, u));
      if (zone) {
        // Un brin qui passerait derrière le bouton est raccourci par la droite (sa pointe reste effilée).
        // S'il le faut trop court, il n'est pas dessiné.
        // La rotation tourne autour du centre de la profondeur, qui bouge si un brin est raccourci :
        // on refait le contrôle avec le nouveau centre, jusqu'à ce qu'il ne bouge plus.
        const complets = formes;
        let centre = boite(complets, w, h, marge).centre, bilan;
        for (let essai = 0; essai < 4; essai++) {
          bilan = { retires: 0, raccourcis: 0 };
          formes = p.brins.map((b, i) => {
            if (!touche(complets[i].contour, p, u, centre, zone)) return complets[i];
            const [t0, t1] = b[3];
            for (let fin = t1 - 0.03; fin - t0 >= 0.3; fin -= 0.03) {
              const court = brin(b.map((v, j) => (j === 3 ? [t0, fin] : v)), epine, m, w, H, u);
              if (!touche(court.contour, p, u, centre, zone)) { bilan.raccourcis++; return court; }
            }
            bilan.retires++;
            return null;
          }).filter(Boolean);
          if (!formes.length) break;
          const nouveau = boite(formes, w, h, marge).centre;
          if (Math.hypot(nouveau[0] - centre[0], nouveau[1] - centre[1]) < 1) break;
          centre = nouveau;
        }
        retires += bilan.retires;
        raccourcis += bilan.raccourcis;
      }
      if (!formes.length) return;
      const { x0, y0, bw, bh, centre } = boite(formes, w, h, marge);
      plans.push({ p, formes, centre });

      const couche = document.createElement('div');
      couche.className = 'faisceau__couche';
      couche.dataset.k = String(p.k);
      couche.dataset.e = String(p.e);
      Object.assign(couche.style, { left: x0 + 'px', top: y0 + 'px', width: bw + 'px', height: bh + 'px' });
      couche.innerHTML =
        '<div class="faisceau__entree"><div class="faisceau__derive" style="--dx:' + (p.dx * u).toFixed(1) + 'px;--dy:' + (p.dy * u).toFixed(1) +
        'px;--d1:' + p.d1 + 's;--rot:' + p.rot + 'deg;--d2:' + p.d2 + 's">' +
        '<svg viewBox="' + [x0, y0, bw, bh].map((v) => v.toFixed(1)).join(' ') + '" preserveAspectRatio="none" focusable="false">' +
        formes.map((f) => '<path fill="' + f.couleur + '" d="' + lisse(f.contour) + '"/>').join('') +
        '</svg></div></div>';
      fond.appendChild(couche);
    });
    fond.dataset.brinsRetires = String(retires);
    fond.dataset.brinsRaccourcis = String(raccourcis);
    defilement();
  }

  /* Apparition : les profondeurs se déroulent de gauche à droite, de la plus lointaine à la plus proche.
     Les textes et les boutons sont là dès la première image : le fond arrive derrière eux. */
  function apparition() {
    if (!dim) return;
    fond.querySelectorAll('.faisceau__entree').forEach((e) => e.getAnimations().forEach((a) => a.cancel()));
    if (reduit()) return;
    fond.querySelectorAll('.faisceau__couche').forEach((c) => {
      c.firstElementChild.animate(
        [{ clipPath: 'inset(0 100% 0 0)', transform: 'translate3d(' + (-GLISSE_ENTREE * dim.u).toFixed(0) + 'px,0,0)' },
         { clipPath: 'inset(0 0% 0 0)', transform: 'none' }],
        { duration: APPARITION_MS, delay: Number(c.dataset.e), easing: SORTIE, fill: 'backwards' }
      );
    });
  }

  /* Défilement : les profondeurs proches remontent plus vite que les lointaines.
     Le défilement du navigateur n'est jamais touché. */
  let enAttente = false;
  function defilement() {
    const y = reduit() ? 0 : Math.min(scrollY, innerHeight);
    fond.querySelectorAll('.faisceau__couche').forEach((c) => {
      c.style.transform = y ? 'translate3d(0,' + (-y * Number(c.dataset.k)).toFixed(1) + 'px,0)' : '';
    });
  }
  addEventListener('scroll', () => {
    if (enAttente || reduit()) return;
    enAttente = true;
    requestAnimationFrame(() => { defilement(); enAttente = false; });
  }, { passive: true });

  // Changement de taille : on redessine seulement si la taille change vraiment
  // (sur téléphone, la barre d'adresse qui se replie ne doit pas tout relancer).
  let minuterie;
  addEventListener('resize', () => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      if (!dim) return construire();
      const r = fond.getBoundingClientRect();
      if (Math.abs(r.width - dim.w) > 2 || Math.abs(r.height - dim.h) > dim.h * 0.15) construire();
    }, 150);
  });

  reduitMQ.addEventListener('change', () => { construire(); });

  // Accueil hors de l'écran : les animations s'arrêtent.
  new IntersectionObserver(([e]) => fond.classList.toggle('en-pause', !e.isIntersecting)).observe(accueil);

  // On attend la police : sa taille fixe la place de « +2,5M », donc celle des brins.
  document.fonts.ready.then(() => { construire(); apparition(); });

  // Outil de contrôle, seulement pendant le développement : quels brins touchent un élément ?
  if (import.meta.env.DEV) {
    window.__faisceau = {
      dim: () => dim,
      controle(selecteur, margeEnPx = 0) {
        const el = document.querySelector(selecteur);
        if (!el || !dim) return null;
        const r = fond.getBoundingClientRect(), b = el.getBoundingClientRect();
        const zone = { l: b.left - r.left - margeEnPx, r: b.right - r.left + margeEnPx, t: b.top - r.top - margeEnPx, b: b.bottom - r.top + margeEnPx, visibleJusqua: 0 };
        const touches = [];
        plans.forEach(({ p, formes, centre }, i) => formes.forEach((f) => { if (touche(f.contour, p, dim.u, centre, zone)) touches.push({ profondeur: PROFONDEURS.indexOf(p) + 1, couleur: f.couleur }); }));
        return touches;
      }
    };
  }
}
