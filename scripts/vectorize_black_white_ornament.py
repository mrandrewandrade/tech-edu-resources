"""Convert a high-contrast transparent PNG into a faithful vector engraving ornament."""

from pathlib import Path
import html

import cv2
import numpy as np


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "site/assets/personal-logo-photopea/black-white-vectorize/jd-bot-christmas-source.png"
OUTPUTS = [
    ROOT / "site/assets/personal-logo-photopea/black-white-vectorize/jd-bot-faithful-black-engrave.svg",
    ROOT / "site/assets/personal-logo-photopea/black-white-vectorize/jd-bot-cut-score-example.svg",
]


def contour_path(contour: np.ndarray, scale: float, x0: float, y0: float) -> str:
    points = contour.reshape(-1, 2)
    commands = [f"M{x0 + points[0, 0] * scale:.3f} {y0 + points[0, 1] * scale:.3f}"]
    commands.extend(
        f"L{x0 + x * scale:.3f} {y0 + y * scale:.3f}" for x, y in points[1:]
    )
    commands.append("Z")
    return " ".join(commands)


image = cv2.imread(str(SOURCE), cv2.IMREAD_UNCHANGED)
if image is None or image.shape[2] != 4:
    raise SystemExit(f"Expected an RGBA PNG: {SOURCE}")

gray = cv2.cvtColor(image[:, :, :3], cv2.COLOR_BGR2GRAY)
alpha = image[:, :, 3]
black = np.where((alpha > 0) & (gray < 128), 255, 0).astype(np.uint8)

contours, _ = cv2.findContours(black, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
contours = [
    cv2.approxPolyDP(contour, epsilon=0.55, closed=True)
    for contour in contours
    if abs(cv2.contourArea(contour)) >= 2
]

canvas = 95.0
art_height = 78.0
scale = art_height / image.shape[0]
art_width = image.shape[1] * scale
x0 = (canvas - art_width) / 2
y0 = 9.0
path_data = " ".join(contour_path(c, scale, x0, y0) for c in contours)

# Make one smooth outside cut that follows the actual character silhouette.
border_mm = 3.5
border_px = max(3, round(border_mm / scale))
kernel_size = border_px * 2 + 1
kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kernel_size, kernel_size))
silhouette = cv2.dilate(np.where(alpha > 0, 255, 0).astype(np.uint8), kernel)
outside, _ = cv2.findContours(silhouette, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
outside_contour = cv2.approxPolyDP(max(outside, key=cv2.contourArea), epsilon=1.2, closed=True)
cut_path = contour_path(outside_contour, scale, x0, y0)
hole_x = x0 + 660 * scale
hole_y = y0 + 150 * scale

svg = f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="95mm" height="95mm" viewBox="0 0 95 95">
  <title>JD Bot Christmas — faithful black vector ornament</title>
  <desc>Faithful vectorization of the student artwork. Red paths cut; the black filled path engraves.</desc>
  <g inkscape:groupmode="layer" inkscape:label="CUT — red" id="CUT" fill="none" stroke="#ff0000" stroke-width="0.15" vector-effect="non-scaling-stroke">
    <path d="{html.escape(cut_path, quote=True)}"/>
    <circle cx="{hole_x:.3f}" cy="{hole_y:.3f}" r="2.5"/>
  </g>
  <g inkscape:groupmode="layer" inkscape:label="ENGRAVE — black — faithful student artwork" id="ENGRAVE">
    <path fill="#000000" fill-rule="evenodd" d="{html.escape(path_data, quote=True)}"/>
  </g>
</svg>
'''

for output in OUTPUTS:
    output.write_text(svg, encoding="utf-8", newline="\n")
    print(f"Wrote {output} with {len(contours)} contours")
