from django.core.management.base import BaseCommand
from projects.models import Project

class Command(BaseCommand):
    help = 'Ajoute quelques projets fictifs de démonstration si la base est vide.'

    def handle(self, *args, **options):
        if Project.objects.exists():
            self.stdout.write(self.style.WARNING('La base contient déjà des projets ; aucune donnée ajoutée.'))
            return
        demo = [
            {'title':'Teranga Food','owner_name':'Aminata Diallo','domain':'Agroalimentaire','description':'Valorisation de produits locaux et réduction des pertes post-récolte.','solution':'Solution de transformation et de mise en marché.','status':'Accompagnement','progress':65},
            {'title':'AgriNova','owner_name':'Moussa Ndiaye','domain':'Agriculture','description':'Solutions numériques au service des producteurs.','solution':'Outils de suivi et de conseil agricole.','status':'En évaluation','progress':40},
            {'title':'SunuTech','owner_name':'Ibrahima Sarr','domain':'Technologie','description':'Outils numériques accessibles pour les petites entreprises.','solution':'Plateforme numérique de services.','status':'Sélectionné','progress':80},
            {'title':'EduConnect','owner_name':'Fatou Cissé','domain':'Éducation','description':'Accompagnement pédagogique et ressources numériques.','solution':'Service numérique éducatif.','status':'Candidature','progress':20},
        ]
        for item in demo:
            Project.objects.create(**item)
        self.stdout.write(self.style.SUCCESS('4 projets fictifs ont été créés.'))
