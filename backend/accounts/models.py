from django.conf import settings
from django.db import models

class Profile(models.Model):
    class Role(models.TextChoices):
        ADMIN = 'ADMIN', 'Administrateur'
        COORDINATOR = 'COORDINATOR', 'Coordinateur'
        MENTOR = 'MENTOR', 'Mentor'
        ENTREPRENEUR = 'ENTREPRENEUR', 'Porteur de projet'
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='profile')
    role = models.CharField(max_length=20, choices=Role.choices, default=Role.ENTREPRENEUR)
    phone = models.CharField(max_length=30, blank=True)
    organization = models.CharField(max_length=180, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return f'{self.user.username} — {self.get_role_display()}'
