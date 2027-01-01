# S3-9: Analyze endpoint - runs the AI pipeline per image and persists detections
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models_detection import Detection
from .models_inspection import Inspection
from .permissions import IsOwnerOrAdmin
from .state_machine import mark_completed, mark_failed, mark_processing
from .views_consent import require_consent


class AnalyzeView(APIView):
    permission_classes = [IsAuthenticated, IsOwnerOrAdmin]

    def post(self, request, reference):
        inspection = get_object_or_404(Inspection, reference=reference)
        self.check_object_permissions(request, inspection)
        require_consent(inspection)  # 403 until consent exists (PB-056)

        if not inspection.images.exists():
            return Response({'detail': 'Please upload at least one image before analysis.'},
                            status=status.HTTP_400_BAD_REQUEST)

        try:
            from ai_models.pipeline import route_image
        except ImportError:
            mark_failed(inspection)
            return Response({'detail': 'AI pipeline is not available right now.'},
                            status=status.HTTP_503_SERVICE_UNAVAILABLE)

        mark_processing(inspection)
        total = 0
        try:
            for image in inspection.images.all():
                # Old detections are replaced so a re-run never duplicates rows.
                image.detections.all().delete()
                for det in route_image(image):
                    Detection.objects.create(
                        image=image,
                        class_name=det['class_name'],
                        confidence=det['confidence'],
                        box=det['box'],
                        coverage_pct=det.get('coverage_pct', 0.0),
                    )
                    total += 1
        except Exception:
            mark_failed(inspection)
            return Response({'detail': 'Analysis failed. Please try again.'},
                            status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        mark_completed(inspection)
        return Response({'reference': inspection.reference, 'status': inspection.status,
                         'detections_saved': total}, status=status.HTTP_200_OK)