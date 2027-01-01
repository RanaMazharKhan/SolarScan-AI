# S3-3: Multi-image RGB upload with per-image indexing (PB-019)
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .image_validation import validate_image_file
from .models_inspection import Inspection, InspectionImage
from .permissions import IsOwnerOrAdmin
from .serializers_inspection import InspectionImageSerializer
from .views_upload import ALLOWED_MODALITIES


class BulkImageUploadView(APIView):
    permission_classes = [IsAuthenticated, IsOwnerOrAdmin]

    def post(self, request, reference):
        inspection = get_object_or_404(Inspection, reference=reference)
        self.check_object_permissions(request, inspection)

        files = request.FILES.getlist('files')
        modality = (request.data.get('modality') or 'RGB').upper()
        if not files:
            return Response({'files': ['Please choose at least one image.']},
                            status=status.HTTP_400_BAD_REQUEST)
        if modality not in ALLOWED_MODALITIES[inspection.pathway]:
            return Response({'modality': [f'A {modality} image cannot be added to a '
                                           f'{inspection.pathway} inspection.']},
                            status=status.HTTP_400_BAD_REQUEST)

        created = []
        errors = []
        next_index = inspection.images.filter(modality=modality).count()
        for uploaded_file in files:
            error = validate_image_file(uploaded_file)
            if error:
                errors.append({'file': uploaded_file.name, 'error': error})
                continue
            image = InspectionImage.objects.create(
                inspection=inspection,
                file=uploaded_file,
                modality=modality,
                index_number=next_index,
            )
            next_index += 1
            created.append(InspectionImageSerializer(image).data)

        if not created:
            return Response({'detail': 'No image could be uploaded.', 'errors': errors},
                            status=status.HTTP_400_BAD_REQUEST)
        return Response({'created': created, 'errors': errors},
                        status=status.HTTP_201_CREATED)