from django.contrib import admin
from .models import Project, Evaluation, Appointment
@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
 list_display=('title','owner_name','domain','status','progress','mentor','created_at')
 list_filter=('status','domain'); search_fields=('title','owner_name','domain')
@admin.register(Evaluation)
class EvaluationAdmin(admin.ModelAdmin):
 list_display=('project','evaluator','score','decision','created_at'); list_filter=('decision',)
@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
 list_display=('title','project','mentor','starts_at'); list_filter=('starts_at',)
