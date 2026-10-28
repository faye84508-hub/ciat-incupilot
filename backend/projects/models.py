from django.conf import settings
from django.db import models

class Project(models.Model):
    STATUS_CHOICES=[('Candidature','Candidature'),('En évaluation','En évaluation'),('Sélectionné','Sélectionné'),('Accompagnement','Accompagnement'),('Terminé','Terminé'),('Refusé','Refusé')]
    title=models.CharField(max_length=180)
    owner=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT,related_name='projects',null=True,blank=True)
    owner_name=models.CharField(max_length=180)
    domain=models.CharField(max_length=100)
    description=models.TextField()
    solution=models.TextField(blank=True)
    status=models.CharField(max_length=40,choices=STATUS_CHOICES,default='Candidature')
    progress=models.PositiveSmallIntegerField(default=10)
    mentor=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.SET_NULL,related_name='mentored_projects',null=True,blank=True)
    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)
    class Meta: ordering=['-created_at']
    def __str__(self): return self.title

class Evaluation(models.Model):
    project=models.ForeignKey(Project,on_delete=models.CASCADE,related_name='evaluations')
    evaluator=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT,related_name='evaluations')
    score=models.PositiveSmallIntegerField()
    comments=models.TextField(blank=True)
    decision=models.CharField(max_length=30,choices=[('PENDING','En attente'),('ACCEPTED','Accepté'),('REJECTED','Refusé'),('REVISE','À réviser')],default='PENDING')
    created_at=models.DateTimeField(auto_now_add=True)
    class Meta: ordering=['-created_at']
    def __str__(self): return f'{self.project} — {self.score}/100'

class Appointment(models.Model):
    project=models.ForeignKey(Project,on_delete=models.CASCADE,related_name='appointments')
    mentor=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT,related_name='appointments')
    title=models.CharField(max_length=180)
    starts_at=models.DateTimeField()
    ends_at=models.DateTimeField(null=True,blank=True)
    notes=models.TextField(blank=True)
    created_at=models.DateTimeField(auto_now_add=True)
    class Meta: ordering=['starts_at']
    def __str__(self): return f'{self.title} — {self.starts_at}'
