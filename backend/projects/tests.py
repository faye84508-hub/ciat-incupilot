from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from rest_framework import status
from accounts.models import Profile
from .models import Project
User=get_user_model()
class ProjectPermissionTests(APITestCase):
 def setUp(self):
  self.owner=User.objects.create_user(username='owner',password='A-strong-password-123!')
  Profile.objects.create(user=self.owner,role=Profile.Role.ENTREPRENEUR)
  self.other=User.objects.create_user(username='other',password='A-strong-password-123!')
  Profile.objects.create(user=self.other,role=Profile.Role.ENTREPRENEUR)
  self.project=Project.objects.create(title='Projet privé',owner=self.owner,owner_name='Owner',domain='Agri',description='Description')
 def test_owner_sees_own_project(self):
  self.client.force_authenticate(self.owner)
  r=self.client.get('/api/projects/')
  self.assertEqual(r.status_code,status.HTTP_200_OK)
  self.assertEqual(len(r.data),1)
 def test_other_user_does_not_see_project(self):
  self.client.force_authenticate(self.other)
  r=self.client.get('/api/projects/')
  self.assertEqual(r.status_code,status.HTTP_200_OK)
  self.assertEqual(len(r.data),0)
 def test_entrepreneur_cannot_delete_project(self):
  self.client.force_authenticate(self.owner)
  r=self.client.delete(f'/api/projects/{self.project.id}/')
  self.assertEqual(r.status_code,status.HTTP_403_FORBIDDEN)
