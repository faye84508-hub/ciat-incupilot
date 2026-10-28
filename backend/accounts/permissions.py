from rest_framework.permissions import BasePermission, SAFE_METHODS

def role_of(user):
    if not user or not user.is_authenticated: return None
    if user.is_superuser or user.is_staff: return 'ADMIN'
    try: return user.profile.role
    except Exception: return None

class IsAdminOrCoordinator(BasePermission):
    def has_permission(self, request, view):
        return role_of(request.user) in ('ADMIN', 'COORDINATOR')

class IsAdminCoordinatorOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated) and (request.method in SAFE_METHODS or role_of(request.user) in ('ADMIN','COORDINATOR'))
