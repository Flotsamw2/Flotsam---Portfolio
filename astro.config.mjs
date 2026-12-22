// Réglages d'Astro pour flotsam-production.com.
// Astro fabrique le site dans dist/ : seul ce dossier est publié.
// _brief, _maquettes et .claude ne sont jamais lus par Astro, donc jamais publiés.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://flotsam-production.com',
  // Les anciens fichiers React (src/*.jsx) restent dans le projet jusqu'à leur retrait :
  // Astro ne publie que ce qui est dans src/pages et public.
  build: { inlineStylesheets: 'always' },
  // Chaque script a son fichier, aucun n'est écrit dans la page : la protection CSP de vercel.json l'exige.
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false }
});
