# S3-9: Detection model - one row per defect found in an image (PB-031..035)
# Import this module from core/models.py so Django registers the model.
from django.db import models

from .models_inspection import InspectionImage


class Detection(models.Model):
    image = models.ForeignKey(InspectionImage, on_delete=models.CASCADE,
                              related_name='detections')
    class_name = models.CharField(max_length=50)
    confidence = models.FloatField()
    box = models.JSONField(default=list)  # [x1, y1, x2, y2] in pixels
    coverage_pct = models.FloatField(default=0.0)
    modality = models.CharField(max_length=10)  # copied from the image, keeps RGB/thermal separate
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        app_label = 'core'
        ordering = ['image_id', '-confidence']

    def save(self, *args, **kwargs):
        # Modality always follows the image it belongs to, never the request.
        if self.image_id:
            self.modality = self.image.modality
        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.class_name} {self.confidence:.2f} on image {self.image_id}'
