"""
Updates HTML files to use WebP-only responsive <img> elements with
responsive srcset, sizes, explicit width/height (CLS prevention), and blur-up loading.
"""

import os
import re
import json

with open("images/image-manifest.json", "r", encoding="utf-8") as f:
    manifest = json.load(f)

def build_srcset(base_no_ext, ext, info):
    parts = []
    if info.get("has_400w"):
        parts.append(f"{base_no_ext}-400w.{ext} 400w")
    if info.get("has_800w"):
        parts.append(f"{base_no_ext}-800w.{ext} 800w")
    parts.append(f"{base_no_ext}.{ext} {info['width']}w")
    return ", ".join(parts)

def build_picture_tag(orig_src, alt_text, sizes_attr, extra_img_classes="nd-blur-up"):
    norm_src = orig_src.replace("\\", "/")
    info = manifest.get(norm_src)
    if not info:
        # Fallback if not in manifest
        base_no_ext, _ = os.path.splitext(norm_src)
        return f'<img src="{base_no_ext}.webp" alt="{alt_text}" loading="lazy" decoding="async" class="{extra_img_classes}">'

    base_no_ext, _ = os.path.splitext(norm_src)
    w = info["width"]
    h = info["height"]

    webp_srcset = build_srcset(base_no_ext, "webp", info)

    return (
        f'<img src="{base_no_ext}.webp" srcset="{webp_srcset}" sizes="{sizes_attr}" '
        f'alt="{alt_text}" loading="lazy" decoding="async" width="{w}" height="{h}" class="{extra_img_classes}">'
    )

def process_html_file(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    orig_content = content

    # 0. Convert existing <picture class="nd-responsive-pic">...</picture> to WebP-only <img>
    def replace_existing_picture(match):
        block = match.group(0)
        webp_match = re.search(r'<source\s+type="image/webp"\s+srcset="([^"]+)"\s+sizes="([^"]+)"', block)
        img_match = re.search(r'<img\s+([^>]+)>', block)
        if not webp_match or not img_match:
            return block
        webp_srcset = webp_match.group(1)
        sizes = webp_match.group(2)
        img_attrs = img_match.group(1)
        src_m = re.search(r'src="([^"]+)"', img_attrs)
        alt_m = re.search(r'alt="([^"]*)"', img_attrs)
        w_m = re.search(r'width="([^"]+)"', img_attrs)
        h_m = re.search(r'height="([^"]+)"', img_attrs)
        cls_m = re.search(r'class="([^"]*)"', img_attrs)
        src = src_m.group(1) if src_m else ""
        alt = alt_m.group(1) if alt_m else ""
        w_attr = f' width="{w_m.group(1)}"' if w_m else ""
        h_attr = f' height="{h_m.group(1)}"' if h_m else ""
        cls_attr = f' class="{cls_m.group(1)}"' if cls_m else ""
        return (
            f'<img src="{src}" srcset="{webp_srcset}" sizes="{sizes}" '
            f'alt="{alt}" loading="lazy" decoding="async"{w_attr}{h_attr}{cls_attr}>'
        )

    content = re.sub(
        r'<picture\s+class="nd-responsive-pic">.*?</picture>',
        replace_existing_picture,
        content,
        flags=re.DOTALL
    )

    # 1. Update style="background-image: url('images/...')" to .webp
    def replace_bg(match):
        prefix = match.group(1)
        url = match.group(2)
        suffix = match.group(3)
        norm_url = url.replace("\\", "/")
        if norm_url in manifest:
            base, _ = os.path.splitext(norm_url)
            return f"{prefix}{base}.webp{suffix}"
        return match.group(0)

    content = re.sub(r'(background-image:\s*url\([\'"]?)(images/[^\'")]+)(\'?"?\))', replace_bg, content)

    # 2. Update gallery item data-src
    def replace_data_src(match):
        prefix = match.group(1)
        url = match.group(2)
        suffix = match.group(3)
        norm_url = url.replace("\\", "/")
        if norm_url in manifest:
            base, _ = os.path.splitext(norm_url)
            return f'{prefix}{base}.webp{suffix}'
        return match.group(0)

    content = re.sub(r'(data-src=["\'])(images/[^"\']+)(["\'])', replace_data_src, content)

    # 3. Update Gallery Grid Images
    # Pattern: <div class="nd-gallery-item" ...>\s*<img src="(images/[^"]+)" alt="([^"]*)"[^>]*>
    def replace_gallery_img(match):
        item_prefix = match.group(1)
        src = match.group(2)
        alt = match.group(3)
        sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        pic = build_picture_tag(src, alt, sizes, extra_img_classes="nd-blur-up")
        return f'{item_prefix}\n        {pic}'

    content = re.sub(
        r'(<div class="nd-gallery-item"[^>]*>)\s*<img src=["\'](images/projects_lux/[^"\']+)["\'] alt=["\']([^"\']*)["\'][^>]*>',
        replace_gallery_img,
        content
    )

    # 4. Update Preview Images in Category Hubs (.nd-preview-img-wrap)
    def replace_preview_img(match):
        wrap_prefix = match.group(1)
        src = match.group(2)
        alt = match.group(3)
        sizes = "(max-width: 768px) 100vw, 50vw"
        pic = build_picture_tag(src, alt, sizes, extra_img_classes="nd-blur-up")
        return f'{wrap_prefix}\n                    {pic}'

    content = re.sub(
        r'(<div class="nd-preview-img-wrap">)\s*<img src=["\'](images/[^"\']+)["\'] alt=["\']([^"\']*)["\'][^>]*>',
        replace_preview_img,
        content
    )

    # 5. Update Project Cards on Landing Page (.nd-proj-card)
    def replace_proj_card_img(match):
        card_prefix = match.group(1)
        src = match.group(2)
        alt = match.group(3)
        sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        pic = build_picture_tag(src, alt, sizes, extra_img_classes="nd-blur-up")
        return f'{card_prefix}\n                    {pic}'

    content = re.sub(
        r'(<a [^>]*class="nd-proj-card"[^>]*>)\s*<img src=["\'](images/project/[^"\']+)["\'] alt=["\']([^"\']*)["\'][^>]*>',
        replace_proj_card_img,
        content
    )

    # 6. Update Service Items on Landing Page (.nd-service-img-wrap)
    def replace_service_img(match):
        wrap_prefix = match.group(1)
        src = match.group(2)
        alt = match.group(3)
        sizes = "(max-width: 768px) 100vw, 33vw"
        pic = build_picture_tag(src, alt, sizes, extra_img_classes="nd-blur-up")
        return f'{wrap_prefix}\n                            {pic}'

    content = re.sub(
        r'(<div class="nd-service-img-wrap">)\s*<img src=["\'](images/background/[^"\']+)["\'] alt=["\']([^"\']*)["\'][^>]*>',
        replace_service_img,
        content
    )

    # 7. Update Radio Cards on Renovation Form (.nd-radio-card)
    def replace_radio_img(match):
        input_tag = match.group(1)
        src = match.group(2)
        alt = match.group(3)
        norm_src = src.replace("\\", "/")
        base, _ = os.path.splitext(norm_src)
        return f'{input_tag}\n                        <img src="{base}.webp" alt="{alt}" loading="lazy" class="nd-blur-up">'

    content = re.sub(
        r'(<input type="radio"[^>]*>)\s*<img src=["\'](images/[^"\']+)["\'] alt=["\']([^"\']*)["\'][^>]*>',
        replace_radio_img,
        content
    )

    if content != orig_content:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        return True
    return False

# Run over all HTML files across root, category-hubs, and case-studies
updated = 0
for html_dir in [".", "category-hubs", "case-studies"]:
    if not os.path.isdir(html_dir):
        continue
    for f in sorted(os.listdir(html_dir)):
        if f.endswith(".html"):
            path = f if html_dir == "." else os.path.join(html_dir, f)
            if process_html_file(path):
                print(f"Updated responsive images in: {path}")
                updated += 1

print(f"\nDone! Updated {updated} HTML files with WebP-only responsive <img> & blur-up markup.")
