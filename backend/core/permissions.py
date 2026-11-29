# S1-12: RBAC permission classes and ownership helpers (PB-009/010)
from rest_framework.permissions import BasePermission


def is_admin(user):
    return user.is_authenticated and (user.role == 'ADMIN' or user.is_staff)


class IsAdminRole(BasePermission):
    message = 'Only admins can perform this action.'

    def has_permission(self, request, view):
        return is_admin(request.user)


class IsOwnerOrAdmin(BasePermission):
    message = 'You can only access your own records.'

    def has_object_permission(self, request, view, obj):
        if is_admin(request.user):
            return True
        owner = getattr(obj, 'owner', None)
        if owner is None:
            owner = getattr(obj, 'user', None)
        return owner == request.user


class OwnershipQuerysetMixin:
    # Views use this so list endpoints only ever return the user's own records.
    owner_field = 'owner'

    def get_queryset(self):
        queryset = super().get_queryset()
        if is_admin(self.request.user):
            return queryset
        return queryset.filter(**{self.owner_field: self.request.user})
