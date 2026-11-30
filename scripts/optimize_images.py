"""
Bee Hive Design Studio - Next-Gen Image Optimization Pipeline
Generates WebP, AVIF, and responsive srcset variants (1200w, 800w, 400w) + LQIP placeholders.
"""

import os
import json
import base64
import io
from PIL import Image
import pillow_heif

pillow_heif.register_heif_opener()

TARGET_DIRS = [
    os.path.join("images", "slider"),
    os.path.join("images", "background"),
    os.path.join("images", "project"),
    os.path.join("images", "projects_lux"),
]

manifest = {}
total_original_bytes = 0
total_webp_bytes = 0
total_avif_bytes = 0
processed_count = 0

print("Starting Next-Gen Image Optimization Pipeline...")

for target_dir in TARGET_DIRS:
    for root, dirs, files in os.walk(target_dir):
        for f in sorted(files):
            # Skip already generated variants or non-raster files
            if "-800w" in f or "-400w" in f or f.endswith(".webp") or f.endswith(".avif"):
                continue
            if not f.lower().endswith((".jpg", ".jpeg", ".png")):
                continue

            file_path = os.path.join(root, f)
            rel_path = os.path.normpath(file_path).replace("\\", "/")
            orig_size = os.path.getsize(file_path)
            total_original_bytes += orig_size

            try:
                with Image.open(file_path) as im:
                    im_format = im.format
                    orig_w, orig_h = im.size

                    # Ensure RGB mode for JPEG/WebP/AVIF
                    rgb_im = im.convert("RGB") if im.mode in ("RGBA", "P", "LA") else im

                    base_no_ext, _ = os.path.splitext(rel_path)

                    # 1. Full-res WebP
                    webp_path = base_no_ext + ".webp"
                    rgb_im.save(webp_path, "WEBP", quality=82, method=4)
                    w_size = os.path.getsize(webp_path)
                    total_webp_bytes += w_size

                    # 2. Full-res AVIF
                    avif_path = base_no_ext + ".avif"
                    rgb_im.save(avif_path, "AVIF", quality=75)
                    a_size = os.path.getsize(avif_path)
                    total_avif_bytes += a_size

                    # 3. Responsive 800w variants
                    has_800w = orig_w > 800
                    if has_800w:
                        h800 = max(1, int(orig_h * 800 / orig_w))
                        im800 = rgb_im.resize((800, h800), Image.Resampling.LANCZOS)
                        im800.save(base_no_ext + "-800w.webp", "WEBP", quality=80)
                        im800.save(base_no_ext + "-800w.avif", "AVIF", quality=72)
                        im800.save(base_no_ext + "-800w.jpg", "JPEG", quality=80, optimize=True)

                    # 4. Responsive 400w variants
                    has_400w = orig_w > 400
                    if has_400w:
                        h400 = max(1, int(orig_h * 400 / orig_w))
                        im400 = rgb_im.resize((400, h400), Image.Resampling.LANCZOS)
                        im400.save(base_no_ext + "-400w.webp", "WEBP", quality=80)
                        im400.save(base_no_ext + "-400w.avif", "AVIF", quality=72)
                        im400.save(base_no_ext + "-400w.jpg", "JPEG", quality=80, optimize=True)

                    # 5. Low Quality Image Placeholder (LQIP - 20px wide base64 data URI)
                    lqip_w = 20
                    lqip_h = max(1, int(orig_h * lqip_w / orig_w))
                    lqip_im = rgb_im.resize((lqip_w, lqip_h), Image.Resampling.BILINEAR)
                    buf = io.BytesIO()
                    lqip_im.save(buf, format="WEBP", quality=20)
                    lqip_b64 = "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("utf-8")

                    manifest[rel_path] = {
                        "width": orig_w,
                        "height": orig_h,
                        "aspect_ratio": round(orig_w / orig_h, 3),
                        "webp": webp_path,
                        "avif": avif_path,
                        "has_800w": has_800w,
                        "has_400w": has_400w,
                        "lqip": lqip_b64,
                    }

                    processed_count += 1
                    if processed_count % 15 == 0:
                        print(f"  Processed {processed_count} images...")

            except Exception as e:
                print(f"Error processing {file_path}: {e}")

manifest_path = os.path.join("images", "image-manifest.json")
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print("\n=== Image Optimization Complete ===")
print(f"Total images processed: {processed_count}")
print(f"Original total size:   {total_original_bytes / (1024*1024):.2f} MB")
print(f"WebP total size:       {total_webp_bytes / (1024*1024):.2f} MB ({(1 - total_webp_bytes/total_original_bytes)*100:.1f}% reduction)")
print(f"AVIF total size:       {total_avif_bytes / (1024*1024):.2f} MB ({(1 - total_avif_bytes/total_original_bytes)*100:.1f}% reduction)")
print(f"Manifest generated at: {manifest_path}")
