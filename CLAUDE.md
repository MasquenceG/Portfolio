# CLAUDE.md

Guide pour Claude Code dans ce dépôt.

## Le projet

Portfolio personnel : React + TypeScript + Vite, sans routeur. `src/main.tsx` affiche `pages/CV.tsx` si le chemin est `<base>cv`, sinon `App.tsx` (présentation + cartes des sites listés dans `src/data/sites.ts`).

## Environnement

Pas de Node sur la machine : tout passe par Docker.

- Dev (HMR) : `docker compose up --build` → http://localhost:5173.
- Build ponctuel : `docker run --rm -v "${PWD}:/app" -v /app/node_modules -w /app node:22-alpine sh -c "npm ci && npm run build"`.
- Pas de tests : la vérification, c'est `npm run build` (`tsc && vite build`).

## Déploiement

- **GitHub Pages** (repo `MasquenceG/Portfolio`, public) : `.github/workflows/deploy-pages.yml` build à chaque push sur `master` avec `BASE_PATH=/Portfolio/`, copie `index.html` en `404.html` pour que `/cv` marche en accès direct → https://masquenceg.github.io/Portfolio/.
- **Azure** (historique) : Static Web App dans `rg-minisites`, via `pipelines/pipeline-infra.yml` et `pipelines/pipeline-deploy.yml` (Azure DevOps).
- Règle de base : `vite.config.ts` lit `base` dans `BASE_PATH` (`/` par défaut). Liens internes et fichiers de `public/` toujours préfixés par `import.meta.env.BASE_URL`, jamais `href="/..."` en dur.

## Contenu

Le dépôt est public, page CV comprise (email, téléphone) et `lettre-motivation-camca.md` : c'est voulu.

## Docs

À chaque changement, tenir à jour `README.md`, `ROADMAP.md` et `CHANGELOG.md` dans le même commit.
