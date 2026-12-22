// Liens, chiffres et créateurs du site, à un seul endroit.
// Chiffres : uniquement ceux de la partie 13 du brandbook, à revérifier par Paul avant la mise en ligne.
// Phrases : validées par Paul le 20 et le 22/12/2026.
import popcorn from './assets/createurs/popcorn.jpg';
import nassim from './assets/createurs/nassim.jpg';
import anyone from './assets/createurs/anyone.jpg';
import luz from './assets/createurs/luz.jpg';
import popcornPhoto from './assets/createurs/popcorn-detoure.png';
import nassimPhoto from './assets/createurs/nassim-detoure.png';
import anyonePhoto from './assets/createurs/anyone-detoure.png';
import luzEnseigne from './assets/createurs/luz-enseigne.jpg';

export const CALENDLY = 'https://calendly.com/flotsam-prod/30min';

export const VUES_TOTAL = '+2,5M';

export interface Createur {
  nom: string;
  id: string;
  visage: ImageMetadata;      // petit visage rond
  photo: ImageMetadata;       // grande image de son écran
  alt: string;
  enseigne?: boolean;         // image en rectangle, posée sous le nom au lieu de passer devant
  chiffre: string;
  libelle: string;            // toujours affiché collé au chiffre
  phrase: string;
  video: string;              // identifiant YouTube ; les 4 vidéos sont verticales
  largeur: number;            // largeur du nom en Satoshi Black, en em : sert à l'ajuster à l'écran
  largeurMobile?: number;     // idem quand le nom passe sur deux lignes
  personne?: string;          // nom de la personne, en petit, quand elle n'est pas le titre
  brins?: string;             // composition de brins autour de la photo (scripts/compositions.js)
}

// Photos en couleurs naturelles (décision de Paul du 20/12/2026).
// Le réglage de lumière et de contraste de chaque photo est dans styles/global.css (.photo--…).
export const CREATEURS: Createur[] = [
  {
    nom: 'Popcorn', id: 'popcorn', visage: popcorn,
    photo: popcornPhoto, alt: 'Domingo, présentateur de Popcorn',
    personne: 'Domingo', brins: 'popcorn',
    chiffre: '770K', libelle: 'abonnés',
    phrase: 'Carte blanche sur les formats courts de Popcorn',
    video: 'yBt9RrIw3m0', largeur: 3.87
  },
  {
    nom: 'Nassim Sahili', id: 'nassim-sahili', visage: nassim,
    photo: nassimPhoto, alt: 'Nassim Sahili', brins: 'nassim',
    chiffre: '1,18M', libelle: 'abonnés',
    phrase: 'Formats courts et publicités pour le lancement de Fitmass Builder',
    video: 'NWSIueuVam8', largeur: 5.92, largeurMobile: 3.31
  },
  {
    nom: 'Anyone', id: 'anyone', visage: anyone,
    photo: anyonePhoto, alt: "Théo Fernandez, fondateur d'Anyone",
    personne: 'Théo Fernandez', brins: 'anyone',
    chiffre: '+1,7M', libelle: 'vues',
    phrase: "Formats courts pour l'école d'acting en ligne de Théo Fernandez",
    video: 'Y4gcH0TBm4o', largeur: 3.45
  },
  {
    // Provisoire : l'enseigne sera remplacée quand Paul fournira une photo nette ou le logo.
    nom: 'Luz World', id: 'luz-world', visage: luz,
    photo: luzEnseigne, alt: 'Enseigne Luz World', enseigne: true, brins: 'luz',
    chiffre: '+240k', libelle: 'vues',
    phrase: 'Les meilleurs moments de ses lives, montés en shorts',
    video: '2S6OUPogovY', largeur: 4.55
  }
];

// Autres créations : vidéos déjà présentes sur l'ancien site, toutes horizontales (vérifié le 22/12/2026).
export const CREATIONS = [
  { titre: 'Présentation de service', video: 'dojx32pJhEg' },
  { titre: 'Motion design', video: 'wO-oqqznKmE' },
  { titre: 'Documentaire', video: '8I0VAkRG1y4' }
];
