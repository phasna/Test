# Test

Projet Node.js / TypeScript — exercices ESGI.

## Prérequis

- Node.js (LTS recommandé)
- [Bruno](https://www.usebruno.com/) pour tester les routes API

## Installation

```bash
npm install
```

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run build` | Transpile TypeScript (`npx tsc`) |
| `npm start` | Lance le serveur compilé (`node dist/index.js`) |
| `npm run dev` | Live-reload avec nodemon (recompile + redémarre) |

## Exercice 1 — TypeScript

```bash
npx tsc
node dist/index.js
```

## Exercice 2 — API

Démarrer le serveur :

```bash
npm run dev
```

### Routes

| Méthode | URL | Réponse / corps |
|---------|-----|-----------------|
| `GET` | `http://localhost:3000/` | `{ "message": "Hello world" }` |
| `POST` | `http://localhost:3000/users` | Corps JSON : `{ "email": "...", "name": "..." }` |

### Test avec Bruno

1. Créer une collection Bruno pointant vers `http://localhost:3000`
2. **GET /** — vérifier `{ message: "Hello world" }`
3. **POST /users** — body JSON exemple :

```json
{
  "email": "alice@example.com",
  "name": "Alice"
}
```

La base SQLite `database.sqlite` est créée automatiquement. Les requêtes SQL s’affichent dans le terminal (`logging: true`).
