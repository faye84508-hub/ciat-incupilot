from rest_framework import viewsets, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from accounts.permissions import role_of
from .models import Project, Evaluation, Appointment
from .serializers import ProjectSerializer, EvaluationSerializer, AppointmentSerializer

class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class=ProjectSerializer
    def get_queryset(self):
        user=self.request.user
        if not user.is_authenticated: return Project.objects.none()
        role=role_of(user)
        qs=Project.objects.select_related('owner','mentor')
        if role in ('ADMIN','COORDINATOR'): return qs
        if role=='MENTOR': return qs.filter(mentor=user)
        return qs.filter(owner=user)
    def get_permissions(self):
        return [permissions.IsAuthenticated()]
    def perform_create(self, serializer):
        if role_of(self.request.user) == 'MENTOR':
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Les mentors ne peuvent pas créer de projet.')
        serializer.save()
    def perform_update(self,serializer):
        user=self.request.user; role=role_of(user); obj=self.get_object()
        if role not in ('ADMIN','COORDINATOR') and not (role=='MENTOR' and obj.mentor_id==user.id):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Vous ne pouvez pas modifier ce projet.')
        serializer.save()
    def perform_destroy(self,instance):
        if role_of(self.request.user) not in ('ADMIN','COORDINATOR'):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Seuls les administrateurs et coordinateurs peuvent supprimer un projet.')
        instance.delete()

class EvaluationViewSet(viewsets.ModelViewSet):
    serializer_class=EvaluationSerializer
    def get_queryset(self):
        u=self.request.user; role=role_of(u)
        qs=Evaluation.objects.select_related('project','evaluator')
        if role in ('ADMIN','COORDINATOR'): return qs
        if role=='MENTOR': return qs.filter(project__mentor=u)
        return qs.filter(project__owner=u)
    def perform_create(self,serializer):
        u=self.request.user
        if role_of(u) not in ('ADMIN','COORDINATOR','MENTOR'):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Seuls les mentors et coordinateurs peuvent évaluer les projets.')
        project=serializer.validated_data['project']
        if role_of(u)=='MENTOR' and project.mentor_id != u.id:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Ce projet ne vous est pas affecté.')
        serializer.save(evaluator=u)
    def perform_update(self,serializer):
        if role_of(self.request.user) not in ('ADMIN','COORDINATOR'):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Seuls les coordinateurs peuvent modifier une évaluation.')
        serializer.save()
    def perform_destroy(self,instance):
        if role_of(self.request.user) not in ('ADMIN','COORDINATOR'):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Action réservée aux coordinateurs.')
        instance.delete()

class AppointmentViewSet(viewsets.ModelViewSet):
    serializer_class=AppointmentSerializer
    def get_queryset(self):
        u=self.request.user; role=role_of(u)
        qs=Appointment.objects.select_related('project','mentor')
        if role in ('ADMIN','COORDINATOR'): return qs
        if role=='MENTOR': return qs.filter(mentor=u)
        return qs.filter(project__owner=u)
    def perform_create(self,serializer):
        if role_of(self.request.user) not in ('ADMIN','COORDINATOR'):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Seuls les coordinateurs peuvent planifier un rendez-vous.')
        serializer.save()
    def perform_update(self,serializer):
        if role_of(self.request.user) not in ('ADMIN','COORDINATOR'):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Seuls les coordinateurs peuvent modifier un rendez-vous.')
        serializer.save()
    def perform_destroy(self,instance):
        if role_of(self.request.user) not in ('ADMIN','COORDINATOR'):
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied('Action réservée aux coordinateurs.')
        instance.delete()

@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def api_status(request):
    return Response({
        'status': 'ok',
        'application': 'INNOVIA API',
        'version': '0.2.0'
    })