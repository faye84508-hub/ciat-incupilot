from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from accounts.models import Profile
class Command(BaseCommand):
 help='Crée un profil porteur par défaut pour les comptes qui n’en ont pas.'
 def handle(self,*args,**kwargs):
  count=0
  for user in get_user_model().objects.all():
   if not hasattr(user,'profile'):
    Profile.objects.create(user=user,role=Profile.Role.ADMIN if user.is_superuser or user.is_staff else Profile.Role.ENTREPRENEUR); count+=1
  self.stdout.write(self.style.SUCCESS(f'{count} profil(s) créé(s).'))
