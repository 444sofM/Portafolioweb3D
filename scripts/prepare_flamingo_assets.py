"""Prepare the imported OBJ for the web and record UV/topology evidence."""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import trimesh
from PIL import Image, ImageDraw
from trimesh.visual.material import PBRMaterial


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src" / "assets" / "models" / "flamingo_balloon.obj"
MODEL_OUT = ROOT / "src" / "assets" / "models" / "flamingo_balloon.glb"
TEXTURE_DIR = ROOT / "src" / "assets" / "textures"
REPORT_OUT = ROOT / "docs" / "flamingo-asset-report.json"
SIZE = 1024


def uv_polygon(uvs: np.ndarray, face: np.ndarray) -> list[tuple[int, int]]:
    points = uvs[face]
    return [(round(float(x) * (SIZE - 1)), round((1.0 - float(y)) * (SIZE - 1))) for x, y in points]


def main() -> None:
    mesh = trimesh.load(SOURCE, force="mesh", process=False)
    if mesh.visual.uv is None or len(mesh.visual.uv) != len(mesh.vertices):
        raise RuntimeError("The model must have one UV coordinate per vertex.")

    base = Image.new("RGB", (SIZE, SIZE), "#f7b6d2")
    roughness = Image.new("L", (SIZE, SIZE), 105)
    base_draw = ImageDraw.Draw(base)
    roughness_draw = ImageDraw.Draw(roughness)
    normals = mesh.face_normals
    centroids = mesh.triangles_center
    y_range = max(float(np.ptp(mesh.vertices[:, 1])), 1.0)

    for face, normal, center in zip(mesh.faces, normals, centroids):
        polygon = uv_polygon(mesh.visual.uv, face)
        if len(set(polygon)) < 3:
            continue
        key_light = max(float(np.dot(normal, np.array([0.35, 0.75, 0.45]))), 0.0)
        ambient = 0.42 + key_light * 0.38
        height = (float(center[1]) - float(mesh.bounds[0][1])) / y_range
        color = (
            int(min(255, 232 * ambient + 26 * height)),
            int(min(255, 70 + 54 * ambient + 36 * height)),
            int(min(255, 150 + 62 * ambient + 18 * height)),
        )
        base_draw.polygon(polygon, fill=color)
        roughness_draw.polygon(polygon, fill=int(72 + key_light * 72))

    TEXTURE_DIR.mkdir(parents=True, exist_ok=True)
    base_path = TEXTURE_DIR / "flamingo_baked_color.png"
    roughness_path = TEXTURE_DIR / "flamingo_baked_roughness.png"
    base.save(base_path, optimize=True)
    roughness.save(roughness_path, optimize=True)

    material = PBRMaterial(
        name="Flamingo_Balloon_PBR",
        baseColorTexture=base,
        roughnessFactor=1.0,
        metallicFactor=0.02,
    )
    mesh.visual.material = material
    mesh.export(MODEL_OUT, file_type="glb")

    zero_uv_faces = 0
    for face in mesh.faces:
        triangle = mesh.visual.uv[face]
        if abs(float(np.cross(triangle[1] - triangle[0], triangle[2] - triangle[0]))) < 1e-8:
            zero_uv_faces += 1

    report = {
        "asset": MODEL_OUT.relative_to(ROOT).as_posix(),
        "source": SOURCE.relative_to(ROOT).as_posix(),
        "vertices": int(len(mesh.vertices)),
        "triangles": int(len(mesh.faces)),
        "uv_channels": 1,
        "uv_coordinates": int(len(mesh.visual.uv)),
        "zero_area_uv_triangles": zero_uv_faces,
        "watertight": bool(mesh.is_watertight),
        "source_size_bytes": SOURCE.stat().st_size,
        "glb_size_bytes": MODEL_OUT.stat().st_size,
        "textures": [
            base_path.relative_to(ROOT).as_posix(),
            roughness_path.relative_to(ROOT).as_posix(),
        ],
        "baking": "Directional key-light and height color variation baked into the 1024px PBR base-color UV map.",
    }
    REPORT_OUT.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
