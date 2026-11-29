# S1-3: Register the custom user in Django admin
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ('email', 'name', 'role', 'is_active', 'date_joined')
    list_filter = ('role', 'is_active')
    search_fields = ('email', 'name')
    fieldsets = UserAdmin.fieldsets + (
        ('SolarScan', {'fields': ('name', 'role')}),
    )
