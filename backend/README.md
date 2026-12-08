# Backend INNOVIA

API REST du prototype CIAT IncuPilot, développée avec Django et Django REST Framework.

## Installation sous Windows

Depuis le dossier `backend/` :

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Créer un fichier `.env` local à partir de `.env.example`. Pour le développement local, configurer une clé secrète locale, `DJANGO_DEBUG=true` et `DJANGO_ALLOWED_HOSTS=127.0.0.1,localhost`.

Puis exécuter :

```powershell
python manage.py check
python manage.py migrate
python manage.py seed_demo
python manage.py test
python manage.py runserver
```

## Routes principales

- `GET /api/status/` — état de l'API.
- `POST /api/auth/register/` — inscription publique d'un porteur de projet.
- `POST /api/auth/token/` — obtention des jetons JWT.
- `POST /api/auth/token/refresh/` — renouvellement du jeton.
- `GET /api/auth/me/` — profil connecté.
- `/api/projects/` — projets.
- `/api/evaluations/` — évaluations.
- `/api/appointments/` — rendez-vous.
- `GET /api/mentors/` — liste des mentors selon les permissions.

## Authentification et autorisations

Les endpoints métier exigent une authentification JWT. Les permissions dépendent du rôle (administrateur, coordinateur, mentor ou porteur) et de l'appartenance au projet. L'inscription publique crée un compte porteur ; elle ne permet pas de choisir un rôle privilégié.

Les tests automatisés présents couvrent certains scénarios d'accès aux projets et d'inscription. Ils ne remplacent pas une campagne complète de tests de sécurité.

## Configuration de production

Le mode DEBUG est désactivé par défaut. En production, le backend refuse de démarrer si `DJANGO_SECRET_KEY` ou une liste explicite de `DJANGO_ALLOWED_HOSTS` n'est pas configurée.

Définir également les origines CORS et CSRF autorisées, une base de données adaptée et HTTPS. Ne jamais committer de fichier `.env`, de clé secrète, de jeton ou de données personnelles.

## Limites

Ce backend fait partie d'un prototype. Les parcours frontend, la gestion des rôles et les opérations métier doivent être testés de bout en bout avant toute mise en production.
