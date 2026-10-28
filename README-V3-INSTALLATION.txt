INNOVIA — DOSSIER COMPLET AMÉLIORÉ V3

Cette archive contient le frontend React/Vite et le backend Django repris de la version de base, avec des améliorations visuelles intégrées aux pages À propos, Incubateur, Actualités et Contact. Les pages de gestion Porteurs, Mentors, Activités, Rapports et Paramètres sont également incluses dans le frontend.

IMPORTANT : ouvrir le dossier INNOVIA dans VS Code. Pour lancer le frontend, le terminal doit être dans INNOVIA/frontend, là où se trouve package.json.

Commandes :
  cd frontend
  npm install
  npm run build
  npm run dev

L'adresse Vite est généralement http://localhost:5173/.

Les images de hero sont dans frontend/public : hero-about.jpg, hero-incubator.jpg, hero-news.jpg et hero-contact.jpg. Elles sont référencées dans le code React. Pour voir les changements, il faut lancer cette version extraite ou copier App.jsx, public-info.css et les quatre images dans le projet local aux mêmes emplacements.

PROTECTION : ne pas remplacer la base de données existante, les migrations appliquées ou les comptes du projet local. Conserver frontend/src/api.js local si tu veux préserver tes réglages d'API.

Certaines statistiques de démonstration et certains modules de gestion restent visuels et ne sont pas reliés à des endpoints Django. Le formulaire de contact affiche clairement que l'envoi serveur reste à connecter. Ne pas utiliser comme déploiement production sans tests et revue de sécurité.
