from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from accounts.views import RegisterView, me, mentors_list
from projects.views import ProjectViewSet, EvaluationViewSet, AppointmentViewSet, api_status
router=DefaultRouter()
router.register('projects',ProjectViewSet,basename='project')
router.register('evaluations',EvaluationViewSet,basename='evaluation')
router.register('appointments',AppointmentViewSet,basename='appointment')
urlpatterns=[
 path('admin/',admin.site.urls), path('api/',include(router.urls)),
 path('api/status/',api_status,name='api-status'),
 path('api/auth/register/',RegisterView.as_view(),name='register'),
 path('api/auth/token/',TokenObtainPairView.as_view(),name='token_obtain_pair'),
 path('api/auth/token/refresh/',TokenRefreshView.as_view(),name='token_refresh'),
 path('api/auth/me/',me,name='me'),
path('api/mentors/', mentors_list, name='mentors-list'),
]
