from rest_framework import serializers
from .models import Project, Evaluation, Appointment
from accounts.permissions import role_of

class ProjectSerializer(serializers.ModelSerializer):
    owner_name = serializers.CharField(required=False)
    mentor_name = serializers.SerializerMethodField()
    class Meta:
        model=Project
        fields=['id','title','owner','owner_name','domain','description','solution','status','progress','mentor','mentor_name','created_at','updated_at']
        read_only_fields=['id','owner','created_at','updated_at','mentor_name']
    def get_mentor_name(self,obj):
        return obj.mentor.get_full_name() or obj.mentor.username if obj.mentor else ''
    def validate_progress(self,value):
        if value>100: raise serializers.ValidationError('La progression doit être comprise entre 0 et 100.')
        return value
    def create(self, validated_data):
        request=self.context['request']; user=request.user
        role=role_of(user)
        if role not in ('ADMIN','COORDINATOR'):
            validated_data['owner']=user
            validated_data['owner_name']=user.get_full_name() or user.username
            validated_data['status']='Candidature'; validated_data['progress']=10
        return super().create(validated_data)

class EvaluationSerializer(serializers.ModelSerializer):
    evaluator_name=serializers.SerializerMethodField()
    class Meta:
        model=Evaluation
        fields=['id','project','evaluator','evaluator_name','score','comments','decision','created_at']
        read_only_fields=['id','evaluator','evaluator_name','created_at']
    def get_evaluator_name(self,obj): return obj.evaluator.get_full_name() or obj.evaluator.username
    def validate_score(self,value):
        if value>100: raise serializers.ValidationError('Le score doit être compris entre 0 et 100.')
        return value

class AppointmentSerializer(serializers.ModelSerializer):
    mentor_name=serializers.SerializerMethodField()
    class Meta:
        model=Appointment
        fields=['id','project','mentor','mentor_name','title','starts_at','ends_at','notes','created_at']
        read_only_fields=['id','created_at','mentor_name']
    def get_mentor_name(self,obj): return obj.mentor.get_full_name() or obj.mentor.username
