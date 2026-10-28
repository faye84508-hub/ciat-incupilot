# Déploiement — liste de contrôle

Cette application n'est pas déployée par la génération de ce ZIP. Les étapes suivantes nécessitent un hébergeur et des secrets fournis par l'équipe.

- [ ] Choisir un hébergeur compatible Django et PostgreSQL.
- [ ] Créer une base PostgreSQL et un utilisateur à privilèges minimaux.
- [ ] Définir `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=false`, `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `DATABASE_URL` dans le gestionnaire de secrets.
- [ ] Construire le frontend avec `npm run build` et servir `frontend/dist` via un serveur statique/CDN.
- [ ] Déployer le backend avec Gunicorn et HTTPS derrière un reverse proxy.
- [ ] Exécuter `python manage.py migrate`, `python manage.py collectstatic --noinput`, `python manage.py check --deploy`.
- [ ] Créer un superutilisateur, puis affecter les rôles depuis Django Admin.
- [ ] Exécuter les tests automatisés et une recette utilisateur.
- [ ] Vérifier isolation entre comptes, permissions, expiration/renouvellement JWT, limitation des tentatives et validation des entrées.
- [ ] Tester sauvegarde et restauration PostgreSQL ; activer logs et alertes.
- [ ] Valider le traitement des données personnelles avec les responsables.
