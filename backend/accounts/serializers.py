from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from .models import Profile
User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password], min_length=10)
    password_confirm = serializers.CharField(write_only=True)
    first_name = serializers.CharField(required=True, max_length=150)
    last_name = serializers.CharField(required=True, max_length=150)
    class Meta:
        model = User
        fields = ('username','email','first_name','last_name','password','password_confirm')
    def validate(self, attrs):
        if attrs['password'] != attrs.pop('password_confirm'):
            raise serializers.ValidationError({'password_confirm':'Les mots de passe ne correspondent pas.'})
        return attrs
    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User.objects.create_user(password=password, **validated_data)
        # Le registre public crée uniquement des porteurs. Les rôles élevés sont attribués par un administrateur.
        Profile.objects.create(user=user, role=Profile.Role.ENTREPRENEUR)
        return user

class MeSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()
    phone = serializers.SerializerMethodField()
    organization = serializers.SerializerMethodField()
    class Meta:
        model = User
        fields = ('id','username','email','first_name','last_name','role','phone','organization')
    def get_role(self, obj):
        if obj.is_superuser or obj.is_staff: return 'ADMIN'
        return getattr(getattr(obj,'profile',None),'role','ENTREPRENEUR')
    def get_phone(self,obj): return getattr(getattr(obj,'profile',None),'phone','')
    def get_organization(self,obj): return getattr(getattr(obj,'profile',None),'organization','')
