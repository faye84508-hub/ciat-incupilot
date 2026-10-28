from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    initial = True

    dependencies = [
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name='Project',
            fields=[
                ('id', models.BigAutoField(
                    auto_created=True,
                    primary_key=True,
                    serialize=False,
                    verbose_name='ID',
                )),
                ('title', models.CharField(max_length=180)),
                ('owner_name', models.CharField(max_length=180)),
                ('domain', models.CharField(max_length=100)),
                ('description', models.TextField()),
                ('solution', models.TextField(blank=True)),
                ('status', models.CharField(
                    choices=[
                        ('Candidature', 'Candidature'),
                        ('En évaluation', 'En évaluation'),
                        ('Sélectionné', 'Sélectionné'),
                        ('Accompagnement', 'Accompagnement'),
                        ('Terminé', 'Terminé'),
                        ('Refusé', 'Refusé'),
                    ],
                    default='Candidature',
                    max_length=40,
                )),
                ('progress', models.PositiveSmallIntegerField(default=10)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
            options={
                'ordering': ['-created_at'],
            },
        ),
    ]