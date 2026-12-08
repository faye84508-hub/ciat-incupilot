# INNOVIA — CIAT IncuPilot

Prototype de plateforme numérique de suivi d'un incubateur d'innovation. Le projet associe une interface React à une API Django REST Framework et des documents de conception.

> **Statut : prototype.** Le dépôt permet d'étudier l'architecture et les parcours en cours de construction. Il ne doit pas être considéré comme un service prêt pour une exploitation réelle.

## Objectifs fonctionnels

La plateforme vise à centraliser le suivi des projets accompagnés par un incubateur :

- Présentation de l'incubateur et de ses activités.
- Gestion des projets et de leurs porteurs.
- Association de mentors aux projets.
- Suivi des évaluations et des rendez-vous.
- Préparation d'indicateurs et de rapports de suivi.

Certaines interfaces visibles dans le frontend sont des maquettes ou des données de démonstration et ne sont pas toutes reliées à l'API.

## Architecture

| Répertoire | Contenu |
|---|---|
| `frontend/` | Interface React construite avec Vite |
| `backend/` | API Django REST Framework |
| `docs/` | Documents de conception et de déploiement |
| `DEMARRER_FRONTEND.bat` | Script de lancement frontend sous Windows |
| `DEMARRER_BACKEND.bat` | Script de lancement backend sous Windows |

## Technologies

- **Frontend :** React, Vite, JavaScript, Lucide React
- **Backend :** Python, Django, Django REST Framework
- **Authentification :** JSON Web Token (JWT)
- **Données :** SQLite en local ou PostgreSQL via `DATABASE_URL`
- **Configuration :** variables d'environnement

## Prérequis

- Node.js et npm
- Python et pip
- Git
- PostgreSQL uniquement si une base PostgreSQL est utilisée

## Installation

### 1. Backend

```bash
cd backend
python -m venv .venv
```

Sous Windows :

```powershell
.\.venv\Scripts\Activate.ps1
```

Sous Linux/macOS :

```bash
source .venv/bin/activate
```

Installer les dépendances :

```bash
pip install -r requirements.txt
```

Créer un fichier local `.env` à partir de `.env.example`, puis adapter les valeurs à l'environnement. Pour un poste local, définir notamment `DJANGO_DEBUG=true`, une clé secrète locale et les hôtes locaux autorisés.

Appliquer les migrations et démarrer :

```bash
python manage.py migrate
python manage.py runserver
```

API locale : `http://127.0.0.1:8000/api/`

### 2. Frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

Vite affiche l'adresse locale de l'interface, généralement `http://localhost:5173/`.

Pour vérifier la compilation frontend :

```bash
npm run build
```

## API : routes principales

| Route | Fonction |
|---|---|
| `GET /api/status/` | Vérification simple de disponibilité de l'API |
| `/api/auth/register/` | Inscription d'un porteur de projet |
| `/api/auth/token/` | Obtention d'un JWT |
| `/api/auth/token/refresh/` | Renouvellement du JWT |
| `/api/auth/me/` | Profil de l'utilisateur connecté |
| `/api/projects/` | Gestion des projets |
| `/api/evaluations/` | Évaluations |
| `/api/appointments/` | Rendez-vous |
| `/api/mentors/` | Liste des mentors selon les permissions |

Les routes métier exigent une authentification. Les autorisations sont appliquées selon les rôles et l'appartenance aux projets ; elles doivent néanmoins faire l'objet de tests complets avant un déploiement.

## Sécurité : points à respecter

- Définir `DJANGO_SECRET_KEY` avec une valeur longue, aléatoire et privée.
- En production, définir explicitement `DJANGO_DEBUG=false`, `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` et, si nécessaire, `CSRF_TRUSTED_ORIGINS`.
- Ne jamais publier le fichier `.env`, des identifiants, des jetons ou des données réelles.
- Les inscriptions publiques créent un profil porteur ; les rôles privilégiés doivent être attribués par un administrateur.
- Les comptes de démonstration et données de test ne doivent pas être réutilisés en production.
- Vérifier les permissions par rôle et les accès aux objets avec des tests dédiés.

La configuration Django a été durcie pour refuser le démarrage en mode production si la clé secrète ou les hôtes autorisés ne sont pas correctement configurés.

## Limites connues

- Plusieurs modules frontend (porteurs, mentors, activités, rapports et paramètres) restent partiellement prototypes.
- Les tableaux de démonstration ne représentent pas nécessairement les données enregistrées dans l'API.
- Le formulaire de contact n'est pas relié à un service d'envoi côté serveur.
- Les parcours d'inscription, de récupération de mot de passe, de reporting et de paramétrage nécessitent encore des validations fonctionnelles.
- Le comportement réel doit être vérifié avec les commandes de test et une exécution locale ; ce README ne constitue pas un rapport de tests réussis.

## Vérifications recommandées

Backend :

```bash
python manage.py check
python manage.py test
```

Frontend :

```bash
npm run build
```

## Auteur

**Thérèse Dibor Faye** · [GitHub](https://github.com/faye84508-hub)
