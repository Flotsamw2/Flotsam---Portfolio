// Liens, chiffres et créateurs du site, à un seul endroit.
// Chiffres : uniquement ceux de la partie 13 du brandbook, à revérifier par Paul avant la mise en ligne.
import popcorn from './assets/createurs/popcorn.jpg';
import nassim from './assets/createurs/nassim.jpg';
import anyone from './assets/createurs/anyone.jpg';
import luz from './assets/createurs/luz.jpg';

export const CALENDLY = 'https://calendly.com/flotsam-prod/30min';

export const VUES_TOTAL = '+2,5M';

// Photos en couleurs naturelles (décision de Paul du 20/12/2026).
// Le réglage de lumière et de contraste de chaque photo est dans styles/global.css (.photo--…).
export const CREATEURS = [
  { nom: 'Popcorn', id: 'popcorn', visage: popcorn },
  { nom: 'Nassim Sahili', id: 'nassim-sahili', visage: nassim },
  { nom: 'Anyone', id: 'anyone', visage: anyone },
  { nom: 'Luz World', id: 'luz-world', visage: luz }
];
