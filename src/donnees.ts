// Liens, chiffres et créateurs du site, à un seul endroit.
// Chiffres : uniquement ceux de la partie 13 du brandbook, à revérifier par Paul avant la mise en ligne.
// Phrases : validées par Paul le 20 et le 22/12/2026.
import popcorn from './assets/v2/createurs/visage-popcorn.webp';
import nassim from './assets/v2/createurs/visage-nassim-sahili.webp';
import anyone from './assets/v2/createurs/visage-anyone.webp';
import luz from './assets/v2/createurs/visage-luz-world.webp';
import popcornPhoto from './assets/v2/createurs/popcorn.webp';
import nassimPhoto from './assets/v2/createurs/nassim-sahili.webp';
import anyonePhoto from './assets/v2/createurs/anyone.webp';
import luzEnseigne from './assets/v2/createurs/luz-world.webp';
import documentaire from './assets/v2/creations/documentaire.webp';
import motion from './assets/v2/creations/motion-design.webp';
import presentation from './assets/v2/film-3.webp'; // la même image que dans le fond de l'accueil

export const CALENDLY = 'https://calendly.com/flotsam-prod/30min';

export const VUES_TOTAL = '+2,5M';

// Vidéo de présentation (VSL) : coller ici son lien YouTube, même « non répertorié ».
// Tant que c'est vide, le bouton « Voir la vidéo » de l'accueil n'est pas écrit dans la page.
export const VSL = '';

export interface Createur {
  nom: string;
  id: string;                 // ancre de son écran ; les pages légales mènent à #popcorn
  visage: ImageMetadata;      // petit visage de la barre de choix
  photo: ImageMetadata;       // grande image de son écran
  tailles: string;            // largeur de la photo à l'écran, pour charger la bonne taille
  alt: string;
  chiffre: string;
  libelle: string;            // toujours affiché collé au chiffre
  phrase: string;
  video: string;              // identifiant YouTube ; les 4 vidéos sont verticales
  personne?: string;          // nom de la personne, en petit, quand elle n'est pas le titre
}

// Photos en couleurs naturelles (décision de Paul du 20/12/2026), images de la maquette validée le 23/12/2026.
// La place de chaque élément est dans components/Createur.astro.
export const CREATEURS: Createur[] = [
  {
    nom: 'Popcorn', id: 'popcorn', visage: popcorn,
    photo: popcornPhoto, tailles: '(max-width: 700px) 94vw, 52vw', alt: 'Domingo, présentateur de Popcorn',
    personne: 'Domingo', chiffre: '767K', libelle: 'abonnés',
    phrase: 'Carte blanche sur les formats courts de Popcorn',
    video: 'yBt9RrIw3m0'
  },
  {
    nom: 'Nassim Sahili', id: 'nassim-sahili', visage: nassim,
    photo: nassimPhoto, tailles: '(max-width: 700px) 64vw, 35vw', alt: 'Nassim Sahili',
    chiffre: '1,19M', libelle: 'abonnés',
    phrase: 'Formats courts et publicités pour le lancement de Fitmass Builder',
    video: 'NWSIueuVam8'
  },
  {
    nom: 'Anyone', id: 'anyone', visage: anyone,
    photo: anyonePhoto, tailles: '(max-width: 700px) 118vw, 60vw', alt: "Théo Fernandez, fondateur d'Anyone",
    personne: 'Théo Fernandez', chiffre: '+1,7M', libelle: 'vues',
    phrase: "Formats courts pour l'école d'acting en ligne de Théo Fernandez",
    video: 'Y4gcH0TBm4o'
  },
  {
    // Provisoire : l'enseigne sera remplacée quand Paul fournira une photo nette ou le logo.
    nom: 'Luz World', id: 'luz-world', visage: luz,
    photo: luzEnseigne, tailles: '(max-width: 700px) 100vw, 63vw', alt: 'Enseigne de Luz World',
    chiffre: '+240k', libelle: 'vues',
    phrase: 'Les meilleurs moments de ses lives, montés en shorts',
    video: '2S6OUPogovY'
  }
];

// Autres créations : 3 vidéos horizontales, dans l'ordre de la maquette (la première est la plus grande).
export const CREATIONS = [
  { titre: 'Documentaire', video: '8I0VAkRG1y4', image: documentaire },
  { titre: 'Motion design', video: 'wO-oqqznKmE', image: motion },
  { titre: 'Présentation de service', video: 'dojx32pJhEg', image: presentation }
];

export const EMAIL = 'contact@flotsam-production.com';
export const INSTAGRAM = 'https://www.instagram.com/flotsam.prod/';

// Questions fréquentes, reprises de l'ancien site et raccourcies (validées par Paul le 22/12/2026).
// Les retours : les CGV (article 5.2) disent encore « illimité », à accorder à l'étape 5.
export const QUESTIONS = [
  {
    q: 'Ça coûte combien\u00a0?',
    r: "Ça dépend du projet. On en parle pendant l'appel, c'est gratuit, puis je t'envoie un devis."
  },
  {
    q: 'Comment ça se passe\u00a0?',
    r: "On définit le brief et la deadline pendant l'appel. Tu m'envoies tes rushes via SwissTransfer, je monte, et tu fais tes retours sur une plateforme dédiée. 48h après la publication, on regarde les stats ensemble."
  },
  {
    q: 'Combien de temps pour livrer un projet\u00a0?',
    r: 'En général, 48h pour un format court (30 à 90\u00a0secondes) et 5 à 7\u00a0jours ouvrés pour un format long (5 à 20\u00a0minutes).'
  },
  {
    q: 'Et si ça ne me plaît pas\u00a0?',
    r: "Deux séries de retours sont incluses. Au-\u2060delà, c'est 60\u00a0€ de l'heure. Une série de retours, c'est tous tes retours envoyés en une seule fois."
  }
];
