#!/usr/bin/env python3
"""
Incremental WebP image optimizer for PDN-website.
Reads original source images from pdnelevators-assets/images/
and outputs optimized WebP assets to public/images/.
Follows global image optimization rules:
- Preserves original source files separately (never deletes originals)
- Skips unchanged files via incremental manifest
- Protects logos/favicons/SVGs
- Resizes down to role-appropriate max widths without upscaling
- Targets <250KB (hero), <150KB (section), <100KB (cards) at WebP quality 82-85
"""

import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "pdnelevators-assets" / "images"
CATALOG_PATH = ROOT / "pdnelevators-assets" / "catalog.json"
OUT_PRODUCTS = ROOT / "public" / "images" / "products"
OUT_SHOWCASE = ROOT / "public" / "images" / "showcase"
MANIFEST_PATH = ROOT / "scripts" / ".image-opt-manifest.json"

# Logos / favicons / brand marks protected from lossy recompression
PROTECTED_FILES = {
    "Gu4lvks7wh4JdzXn0Q2mN.png",
    "wB_Wwy9_-SCnmwjQs9qJn.png",
}

HERO_MAX_WIDTH = 1920
SECTION_MAX_WIDTH = 1200
CARD_MAX_WIDTH = 800

HERO_TARGET_BYTES = 250 * 1024
SECTION_TARGET_BYTES = 150 * 1024
CARD_TARGET_BYTES = 100 * 1024


def file_hash(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def encode_webp(img, ImageOpsModule, ImageModule, dest: Path, max_width: int, target_bytes: int) -> tuple[int, int, int]:
    """Resize if wider than max_width and save as WebP aiming for target_bytes."""
    img = ImageOpsModule.exif_transpose(img)
    if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
        img = img.convert("RGBA")
    else:
        img = img.convert("RGB")

    w, h = img.size
    if w > max_width:
        new_h = max(1, round(h * (max_width / w)))
        img = img.resize((max_width, new_h), ImageModule.Resampling.LANCZOS)
        w, h = img.size

    # Start at quality 84 (within 82-85 rule), step down gently only if above target
    for q in (84, 82, 78, 74):
        img.save(dest, format="WEBP", quality=q, method=6)
        if dest.stat().st_size <= target_bytes or q == 74:
            break

    return w, h, dest.stat().st_size


def main() -> None:
    if not SRC_DIR.exists():
        print("No source images directory found; using pre-optimized assets in public/images/.")
        return

    try:
        from PIL import Image, ImageOps
    except ImportError:
        print("Pillow not installed in this environment; using pre-optimized assets in public/images/.")
        return

    OUT_PRODUCTS.mkdir(parents=True, exist_ok=True)
    OUT_SHOWCASE.mkdir(parents=True, exist_ok=True)

    manifest = {}
    if MANIFEST_PATH.exists():
        try:
            manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            manifest = {}

    product_imgs = set()
    if CATALOG_PATH.exists():
        catalog = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
        for p in catalog.get("products", []):
            for im in p.get("productImage", []):
                src = im.get("src", "")
                if src:
                    product_imgs.add(src.split("/")[-1])

    optimized_count = 0
    skipped_unchanged = 0
    skipped_protected = []
    orig_total_bytes = 0
    opt_total_bytes = 0

    for src_path in sorted(SRC_DIR.iterdir()):
        if not src_path.is_file():
            continue
        name = src_path.name
        ext = src_path.suffix.lower()

        if ext == ".svg" or name in PROTECTED_FILES:
            skipped_protected.append((name, "Protected brand logo/icon"))
            continue

        if ext not in {".jpg", ".jpeg", ".png", ".webp", ".avif"}:
            skipped_protected.append((name, f"Unsupported extension {ext}"))
            continue

        is_product = name in product_imgs
        out_dir = OUT_PRODUCTS if is_product else OUT_SHOWCASE
        dest_name = f"{src_path.stem}.webp"
        dest_path = out_dir / dest_name

        src_size = src_path.stat().st_size
        src_sha = file_hash(src_path)

        prev = manifest.get(name)
        if prev and prev.get("sha256") == src_sha and dest_path.exists():
            skipped_unchanged += 1
            orig_total_bytes += src_size
            opt_total_bytes += dest_path.stat().st_size
            continue

        with Image.open(src_path) as im:
            w, _ = im.size
            if is_product:
                max_w, target_b = CARD_MAX_WIDTH, CARD_TARGET_BYTES
            elif w >= 1920:
                max_w, target_b = HERO_MAX_WIDTH, HERO_TARGET_BYTES
            else:
                max_w, target_b = SECTION_MAX_WIDTH, SECTION_TARGET_BYTES

            out_w, out_h, out_size = encode_webp(im, ImageOps, Image, dest_path, max_w, target_b)

        manifest[name] = {
            "sha256": src_sha,
            "dest": str(dest_path.relative_to(ROOT)),
            "width": out_w,
            "height": out_h,
            "origBytes": src_size,
            "optBytes": out_size,
        }
        optimized_count += 1
        orig_total_bytes += src_size
        opt_total_bytes += out_size

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    saved_pct = (
        ((orig_total_bytes - opt_total_bytes) / orig_total_bytes) * 100
        if orig_total_bytes > 0
        else 0.0
    )
    print(f"Optimized now: {optimized_count}")
    print(f"Skipped unchanged: {skipped_unchanged}")
    print(f"Skipped protected: {len(skipped_protected)}")
    for n, reason in skipped_protected:
        print(f"  - {n}: {reason}")
    print(f"Original total size: {orig_total_bytes / (1024 * 1024):.2f} MB ({orig_total_bytes} bytes)")
    print(f"Optimized total size: {opt_total_bytes / (1024 * 1024):.2f} MB ({opt_total_bytes} bytes)")
    print(f"Storage saved: {saved_pct:.1f}%")


if __name__ == "__main__":
    main()
