# S3-4: Inspection status endpoint for polling progress (PB-060)
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models_inspection import Inspection
from .permissions import IsOwnerOrAdmin


class InspectionStatusView(APIView):
    permission_classes = [IsAuthenticated, IsOwnerOrAdmin]

    def get(self, request, reference):
        inspection = get_object_or_404(Inspection, reference=reference)
        self.check_object_permissions(request, inspection)
        return Response({
            'reference': inspection.reference,
            'status': inspection.status,
            'images': inspection.images.count(),
            'updated_at': inspection.updated_at,
        })