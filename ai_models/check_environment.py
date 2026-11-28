# S1-2: Prepare Python and YOLOv11s AI/ML model environment
# Verifies the AI environment: libraries, model weight files, dry-run prediction.
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

try:
    from config import RGB_MODEL_PATH, THERMAL_MODEL_PATH
except ImportError:
    from ai_models.config import RGB_MODEL_PATH, THERMAL_MODEL_PATH


def check_library(name):
    try:
        module = __import__(name)
        version = getattr(module, "__version__", "unknown")
        print(f"[OK]   {name} {version}")
        return True
    except ImportError:
        print(f"[FAIL] {name} is not installed - run: pip install -r requirements_ai.txt")
        return False


def check_model_file(path):
    if os.path.isfile(path) and os.path.getsize(path) > 0:
        size_mb = os.path.getsize(path) / (1024 * 1024)
        print(f"[OK]   model file found: {os.path.basename(path)} ({size_mb:.1f} MB)")
        return True
    print(f"[FAIL] model file missing: {path}")
    return False


def dry_run_prediction():
    sample = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sample.jpg")
    if not os.path.isfile(sample):
        print("[SKIP] no sample.jpg next to this script, dry-run prediction skipped")
        return True
    if not os.path.isfile(RGB_MODEL_PATH):
        print("[SKIP] RGB model missing, dry-run prediction skipped")
        return True
    try:
        from ultralytics import YOLO
        model = YOLO(RGB_MODEL_PATH)
        results = model.predict(sample, conf=0.25, verbose=False)
        count = len(results[0].boxes)
        print(f"[OK]   dry-run prediction worked on sample.jpg ({count} detections)")
        return True
    except Exception as exc:
        print(f"[FAIL] dry-run prediction failed: {exc}")
        return False


def main():
    print("SolarScan AI environment check")
    print("------------------------------")
    ok = True
    ok = check_library("torch") and ok
    ok = check_library("ultralytics") and ok
    ok = check_library("PIL") and ok
    ok = check_library("cv2") and ok

    try:
        import torch
        device = "cuda" if torch.cuda.is_available() else "cpu"
        print(f"[INFO] torch device available: {device}")
    except ImportError:
        pass

    ok = check_model_file(RGB_MODEL_PATH) and ok
    ok = check_model_file(THERMAL_MODEL_PATH) and ok
    ok = dry_run_prediction() and ok

    print("------------------------------")
    print("Environment ready." if ok else "Environment NOT ready, fix the FAIL items above.")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
