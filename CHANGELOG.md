# Changelog

## 2026-12-17 — domaine perso

- Site servi sur https://portfolio.masquence.fr/ (domaine personnalisé GitHub Pages) : le workflow builde avec la base « / ».

## 2026-12-17

- Dépôt migré d'Azure DevOps vers GitHub (`MasquenceG/Portfolio`, public, historique complet).
- Publication sur GitHub Pages : https://masquenceg.github.io/Portfolio/ (workflow `.github/workflows/deploy-pages.yml`, push sur `master`).
- Base Vite configurable par `BASE_PATH` ; lien et route `/cv`, avatar et retour à l'accueil passent par `import.meta.env.BASE_URL`.
- Ajout de `CLAUDE.md`, `ROADMAP.md` et `CHANGELOG.md`.
