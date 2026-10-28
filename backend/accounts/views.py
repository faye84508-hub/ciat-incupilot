
from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .serializers import RegisterSerializer, MeSerializer
from .models import Profile
from .permissions import IsAdminOrCoordinator


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def me(request):
    return Response(MeSerializer(request.user).data)


@api_view(['GET'])
@permission_classes([IsAdminOrCoordinator])
def mentors_list(request):
    mentors = Profile.objects.filter(
        role=Profile.Role.MENTOR
    ).select_related('user')

    data = [
        {
            'id': profile.user.id,
            'username': profile.user.username,
            'first_name': profile.user.first_name,
            'last_name': profile.user.last_name,
            'email': profile.user.email,
        }
        for profile in mentors
    ]

    return Response(data)

