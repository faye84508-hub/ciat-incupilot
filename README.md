# INNOVIA — dossier complet amélioré (prototype)

Plateforme de démonstration pour le suivi de l’incubateur d’innovation INNOVIA / CIAT.

## Contenu
- `frontend/` : interface React + Vite, pages publiques À propos, Incubateur, Actualités, Contact, tableau de bord, projets et interfaces de préparation des modules Porteurs, Mentors, Activités, Rapports et Paramètres.
- `backend/` : code Django REST Framework repris de l’archive de base.
- `docs/` : conception, déploiement et maquettes visuelles de référence.
- `DEMARRER_FRONTEND.bat` et `DEMARRER_BACKEND.bat` : scripts de lancement fournis avec le projet.

## Démarrer le frontend
Dans un terminal :
```cmd
cd frontend
npm install
npm run dev
```
Puis ouvrir l’adresse locale affichée par Vite, généralement `http://localhost:5173/`.
Pour vérifier la compilation :
```cmd
npm run build
```

## Démarrer le backend
Consulter `backend/README.md` et `docs/DEPLOIEMENT_PRODUCTION.md`. Vérifier les variables d’environnement avant de démarrer Django.

## Important — état fonctionnel
Cette archive constitue une base de travail améliorée, pas une certification de mise en production.
- Les pages publiques sont structurées et les coordonnées de contact indiquées sont `contact@isepat.edu.sn`, `+221 77 445 89 07`, `Diamniadio, Pôle urbain, Cité du savoir`.
- Le formulaire de contact affiche explicitement que l’envoi n’est pas connecté au serveur.
- Les pages Porteurs, Mentors, Activités, Rapports et Paramètres sont des prototypes visuels. Les tableaux et indicateurs d’exemple ne proviennent pas de Django et ne doivent pas être présentés comme des données réelles.
- L’inscription, la réinitialisation du mot de passe, les permissions métier détaillées, la génération de rapports et l’enregistrement des paramètres restent à connecter et à tester.
- Les maquettes sous `docs/maquettes/` sont des références visuelles, pas des pages web fonctionnelles.
- Les dépendances doivent être installées dans l’environnement local et le build doit être exécuté avant utilisation.

## Protection des données existantes
Extraire cette archive dans un nouveau dossier. Ne pas écraser le projet local existant, sa base de données, ses comptes, ses fichiers `.env` ou ses migrations. Pour intégrer une partie du frontend dans un projet existant, sauvegarder les fichiers concernés et conserver `src/api.js` local, sauf changement nécessaire et vérifié.
