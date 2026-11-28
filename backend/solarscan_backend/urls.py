# S1-3: Root URL config - auth routes wired in sprint 1, full api routes in core.urls (sprint 7)
from django.contrib import admin
from django.urls import path

from core import views_auth

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/register/', views_auth.RegisterView.as_view(), name='register'),
    path('api/auth/login/', views_auth.LoginView.as_view(), name='login'),
    path('api/auth/logout/', views_auth.LogoutView.as_view(), name='logout'),
    path('api/auth/me/', views_auth.MeView.as_view(), name='me'),
]
