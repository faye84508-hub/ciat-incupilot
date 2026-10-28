# Backend INNOVIA
API Django REST Framework pour gérer les projets.

## Installation Windows
```bat
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

Endpoints principaux :
- `GET /api/status/`
- `GET /api/projects/`
- `POST /api/projects/`
- `GET /api/projects/{id}/`
- `PATCH /api/projects/{id}/`
- `DELETE /api/projects/{id}/`

Prototype local : les permissions sont ouvertes pour faciliter la démonstration. Ne pas déployer tel quel. Ajouter authentification et autorisations par rôle avant toute utilisation réelle.
