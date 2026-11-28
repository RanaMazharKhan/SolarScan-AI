# S1-3: WSGI entry point for deployment
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'solarscan_backend.settings')

application = get_wsgi_application()
