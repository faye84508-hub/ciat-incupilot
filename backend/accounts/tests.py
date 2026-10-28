from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from rest_framework import status
from .models import Profile
User=get_user_model()
class AuthTests(APITestCase):
 def test_registration_creates_entrepreneur_not_admin(self):
  response=self.client.post('/api/auth/register/',{'username':'testporteur','email':'test@example.com','first_name':'Test','last_name':'Porteur','password':'CorrectHorseBattery9!','password_confirm':'CorrectHorseBattery9!'},format='json')
  self.assertEqual(response.status_code,status.HTTP_201_CREATED)
  user=User.objects.get(username='testporteur')
  self.assertEqual(user.profile.role,Profile.Role.ENTREPRENEUR)
  self.assertFalse(user.is_staff)
 def test_projects_require_authentication(self):
  response=self.client.get('/api/projects/')
  self.assertEqual(response.status_code,status.HTTP_401_UNAUTHORIZED)
