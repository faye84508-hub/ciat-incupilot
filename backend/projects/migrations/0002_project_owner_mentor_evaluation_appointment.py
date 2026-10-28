from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion
class Migration(migrations.Migration):
    dependencies=[('projects','0001_initial'),('accounts','0001_initial'),migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations=[
      migrations.AddField(model_name='project',name='owner',field=models.ForeignKey(blank=True,null=True,on_delete=django.db.models.deletion.PROTECT,related_name='projects',to=settings.AUTH_USER_MODEL)),
      migrations.AddField(model_name='project',name='mentor',field=models.ForeignKey(blank=True,null=True,on_delete=django.db.models.deletion.SET_NULL,related_name='mentored_projects',to=settings.AUTH_USER_MODEL)),
      migrations.CreateModel(name='Evaluation',fields=[('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),('score',models.PositiveSmallIntegerField()),('comments',models.TextField(blank=True)),('decision',models.CharField(choices=[('PENDING','En attente'),('ACCEPTED','Accepté'),('REJECTED','Refusé'),('REVISE','À réviser')],default='PENDING',max_length=30)),('created_at',models.DateTimeField(auto_now_add=True)),('evaluator',models.ForeignKey(on_delete=django.db.models.deletion.PROTECT,related_name='evaluations',to=settings.AUTH_USER_MODEL)),('project',models.ForeignKey(on_delete=django.db.models.deletion.CASCADE,related_name='evaluations',to='projects.project'))],options={'ordering':['-created_at']}),
      migrations.CreateModel(name='Appointment',fields=[('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),('title',models.CharField(max_length=180)),('starts_at',models.DateTimeField()),('ends_at',models.DateTimeField(blank=True,null=True)),('notes',models.TextField(blank=True)),('created_at',models.DateTimeField(auto_now_add=True)),('mentor',models.ForeignKey(on_delete=django.db.models.deletion.PROTECT,related_name='appointments',to=settings.AUTH_USER_MODEL)),('project',models.ForeignKey(on_delete=django.db.models.deletion.CASCADE,related_name='appointments',to='projects.project'))],options={'ordering':['starts_at']}),
    ]
