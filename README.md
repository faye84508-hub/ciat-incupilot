# INNOVIA — CIAT IncuPilot

Prototype de plateforme de démonstration consacré au suivi d'un incubateur d'innovation INNOVIA / CIAT.

## Présentation

Le dépôt rassemble une interface frontend, un backend Django REST Framework et des documents de conception. Il comprend des pages publiques et des interfaces de préparation pour plusieurs modules de suivi d'incubateur.

## Architecture repérée

- `frontend/` : interface React + Vite
- `backend/` : backend Django REST Framework
- `docs/` : conception, déploiement et maquettes visuelles
- `DEMARRER_FRONTEND.bat` : script de lancement du frontend
- `DEMARRER_BACKEND.bat` : script de lancement du backend

Les interfaces recensées couvrent notamment les porteurs, mentors, activités, rapports et paramètres.

## Démarrer le frontend

Prérequis : Node.js et npm.

```bash
cd frontend
npm install
npm run dev
```

Pour vérifier la compilation :

```bash
npm run build
```

Vite affiche l'adresse locale à ouvrir, généralement http://localhost:5173/.

## Démarrer le backend

Consulter `backend/README.md` et `docs/DEPLOIEMENT_PRODUCTION.md`. Configurer les variables d'environnement avant le démarrage de Django.

## État fonctionnel et limites connues

Ce dépôt est un prototype et non une certification de mise en production.

- Le formulaire de contact n'est pas connecté à un service d'envoi côté serveur.
- Les modules Porteurs, Mentors, Activités, Rapports et Paramètres comportent des interfaces prototypes.
- Les tableaux et indicateurs d'exemple ne proviennent pas de données réelles du backend.
- L'inscription, la réinitialisation du mot de passe, les permissions métier, la génération de rapports et l'enregistrement des paramètres restent à connecter et à tester.
- Les maquettes de `docs/maquettes/` sont des références visuelles et non des pages fonctionnelles.

## Précautions

Avant toute intégration, travailler sur une copie du projet. Ne pas écraser une base de données, les migrations, les comptes, les fichiers `.env` ou les médias d'un environnement existant. Ne jamais versionner de secrets.

## Auteur

Thérèse Dibor Faye
