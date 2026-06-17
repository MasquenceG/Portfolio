# Portfolio

Site portfolio personnel — React + TypeScript + Vite, déployé sur Azure Static Web App.

## Dev local

Requiert Docker (pas de Node en local).

```bash
docker compose up --build
```

Le site est disponible sur [http://localhost:5173](http://localhost:5173).

Les fichiers source sont montés en volume : les modifications sont prises en compte à chaud sans rebuild Docker.

## Ajouter un site

Édite [src/data/sites.ts](src/data/sites.ts) :

```ts
export const sites: Site[] = [
  { name: 'Mon App', emoji: '🛠️', url: 'https://monapp.example.com' },
]
```

## Déploiement

Deux pipelines Azure DevOps distinctes :

### `pipeline-infra.yml` — Infrastructure

Déclenchement manuel. Déploie `infra/main.bicep` sur le resource group `rg-minisites` via la service connection `sc-minisites`. Crée ou met à jour la Static Web App (idempotent). À lancer une fois au départ, puis uniquement si l'infra change.

### `pipeline-deploy.yml` — Application

Se déclenche automatiquement sur chaque push sur `main`. Installe les dépendances, build avec Vite, récupère le token de déploiement et pousse le dossier `dist/` sur la Static Web App.

### Prérequis Azure DevOps

- Service connection **`sc-minisites`** avec le rôle Contributor sur **`rg-minisites`**
- Les deux pipelines créées dans Azure DevOps en pointant respectivement sur `pipeline-infra.yml` et `pipeline-deploy.yml`

## Structure

```
src/
  components/   composants React
  data/
    sites.ts    liste des sites à afficher (à éditer manuellement)
infra/
  main.bicep    définition de la Static Web App
azure-pipelines.yml
staticwebapp.config.json
```
