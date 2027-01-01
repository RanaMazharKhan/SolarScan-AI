# S3-9: Results API - detections grouped by image and modality (PB-031..035)
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models_inspection import Inspection
from .permissions import IsOwnerOrAdmin


def detection_dict(det):
    return {
        'class_name': det.class_name,
        'confidence': round(det.confidence, 4),
        'box': det.box,
        'coverage_pct': round(det.coverage_pct, 2),
    }


class ResultsView(APIView):
    permission_classes = [IsAuthenticated, IsOwnerOrAdmin]

    def get(self, request, reference):
        inspection = get_object_or_404(Inspection, reference=reference)
        self.check_object_permissions(request, inspection)

        images = []
        for image in inspection.images.all():
            images.append({
                'image_id': image.id,
                'file': image.file.url if image.file else None,
                'modality': image.modality,
                'index_number': image.index_number,
                'detections': [detection_dict(d) for d in image.detections.all()],
            })
        return Response({
            'reference': inspection.reference,
            'status': inspection.status,
            'images': images,
        })