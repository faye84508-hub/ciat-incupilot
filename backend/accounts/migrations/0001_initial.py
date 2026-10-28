from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion
class Migration(migrations.Migration):
    initial = True
    dependencies = [('auth','0012_alter_user_first_name_max_length')]
    operations = [migrations.CreateModel(name='Profile', fields=[('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),('role',models.CharField(choices=[('ADMIN','Administrateur'),('COORDINATOR','Coordinateur'),('MENTOR','Mentor'),('ENTREPRENEUR','Porteur de projet')],default='ENTREPRENEUR',max_length=20)),('phone',models.CharField(blank=True,max_length=30)),('organization',models.CharField(blank=True,max_length=180)),('created_at',models.DateTimeField(auto_now_add=True)),('user',models.OneToOneField(on_delete=django.db.models.deletion.CASCADE,related_name='profile',to=settings.AUTH_USER_MODEL))])]
