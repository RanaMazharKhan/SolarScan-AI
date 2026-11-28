# S1-2: Prepare Python and YOLOv11s AI/ML model environment
# Central config for the SolarScan AI models: paths, classes, thresholds.
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

RGB_MODEL_PATH = os.path.join(BASE_DIR, "solarscan_rgb_model.pt")
THERMAL_MODEL_PATH = os.path.join(BASE_DIR, "solarscan_thermal_model.pt")

RGB_CLASSES = {
    0: "dust_soiling",
    1: "bird_droppings",
    2: "crack_physical_damage",
    3: "electrical_damage",
}

THERMAL_CLASSES = {
    0: "hotspot",
    1: "diode_fault",
}

MODALITY_RGB = "RGB"
MODALITY_THERMAL = "THERMAL"

CONFIDENCE_THRESHOLD = 0.25
LOW_CONFIDENCE_LIMIT = 0.40
INFERENCE_IMAGE_SIZE = 800

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}
MAX_IMAGE_SIZE_MB = 10
