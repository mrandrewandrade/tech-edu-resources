(() => {
  "use strict";

  const root = document.getElementById("bw-laser-tool");
  if (!root) return;

  const $ = (id) => document.getElementById(id);
  const ui = {
    source: $("bw-source"), threshold: $("bw-threshold"), thresholdValue: $("bw-threshold-value"),
    speckle: $("bw-speckle"), speckleValue: $("bw-speckle-value"), size: $("bw-size"),
    holeX: $("bw-hole-x"), holeXValue: $("bw-hole-x-value"), holeY: $("bw-hole-y"), holeYValue: $("bw-hole-y-value"),
    hatch: $("bw-hatch"), hatchSpace: $("bw-hatch-space"), hatchValue: $("bw-hatch-value"),
    filename: $("bw-filename"), download: $("bw-download"), reset: $("bw-reset"),
    status: $("bw-status"), original: $("bw-original"), preview: $("bw-svg-preview"), cutNote: $("bw-cut-note")
  };

  const state = { pixels: null, width: 0, height: 0, svg: "", hasTransparency: false };
  const RED = "#ff0000";
  const BLUE = "#0066ff";

  const today = new Date();
  const stamp = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
  ui.filename.value = `${stamp}-design-1.svg`;

  function status(message, kind = "") {
    ui.status.textContent = message;
    ui.status.dataset.kind = kind;
  }

  function cleanFilename(value) {
    const base = (value || `${stamp}-design-1.svg`).trim().replace(/[^a-zA-Z0-9._-]+/g, "-");
    return base.toLowerCase().endsWith(".svg") ? base : `${base}.svg`;
  }

  function indexOf(x, y, width) { return y * width + x; }

  function makeMasks() {
    const { pixels, width, height } = state;
    const black = new Uint8Array(width * height);
    const alpha = new Uint8Array(width * height);
    const threshold = Number(ui.threshold.value);
    let transparent = 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const i = indexOf(x, y, width);
        const p = i * 4;
        const a = pixels[p + 3];
        const lum = .2126 * pixels[p] + .7152 * pixels[p + 1] + .0722 * pixels[p + 2];
        alpha[i] = a > 20 ? 1 : 0;
        black[i] = a > 20 && lum < threshold ? 1 : 0;
        if (a < 245) transparent += 1;
      }
    }
    state.hasTransparency = transparent > width * height * .02;
    removeSmallComponents(black, width, height, Number(ui.speckle.value));
    return { black, alpha };
  }

  function removeSmallComponents(mask, width, height, minimum) {
    if (minimum <= 1) return;
    const visited = new Uint8Array(mask.length);
    const queue = new Int32Array(mask.length);
    for (let start = 0; start < mask.length; start += 1) {
      if (!mask[start] || visited[start]) continue;
      let head = 0, tail = 0;
      const component = [];
      queue[tail++] = start;
      visited[start] = 1;
      while (head < tail) {
        const i = queue[head++];
        component.push(i);
        const x = i % width, y = Math.floor(i / width);
        const neighbours = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
        for (const [nx, ny] of neighbours) {
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const ni = indexOf(nx, ny, width);
          if (mask[ni] && !visited[ni]) { visited[ni] = 1; queue[tail++] = ni; }
        }
      }
      if (component.length < minimum) for (const i of component) mask[i] = 0;
    }
  }

  function traceMask(mask, width, height) {
    const edges = [];
    const add = (a, b) => edges.push({ a, b, used: false });
    const direction = (a, b) => {
      if (b[0] > a[0]) return 0;
      if (b[1] > a[1]) return 1;
      if (b[0] < a[0]) return 2;
      return 3;
    };
    const chooseNext = (edge, candidates) => {
      const incoming = direction(edge.a, edge.b);
      const preference = [1, 0, 3, 2]; // right, straight, left, reverse
      return candidates
        .filter((candidate) => !edges[candidate].used)
        .sort((a, b) => {
          const turnA = (direction(edges[a].a, edges[a].b) - incoming + 4) % 4;
          const turnB = (direction(edges[b].a, edges[b].b) - incoming + 4) % 4;
          return preference.indexOf(turnA) - preference.indexOf(turnB);
        })[0];
    };
    const on = (x, y) => x >= 0 && y >= 0 && x < width && y < height && mask[indexOf(x, y, width)];
    for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) if (on(x, y)) {
      if (!on(x, y - 1)) add([x, y], [x + 1, y]);
      if (!on(x + 1, y)) add([x + 1, y], [x + 1, y + 1]);
      if (!on(x, y + 1)) add([x + 1, y + 1], [x, y + 1]);
      if (!on(x - 1, y)) add([x, y + 1], [x, y]);
    }
    const starts = new Map();
    edges.forEach((edge, i) => {
      const key = `${edge.a[0]},${edge.a[1]}`;
      if (!starts.has(key)) starts.set(key, []);
      starts.get(key).push(i);
    });
    const loops = [];
    for (let i = 0; i < edges.length; i += 1) {
      if (edges[i].used) continue;
      const first = edges[i].a;
      const loop = [first];
      let edgeIndex = i;
      let guard = 0;
      while (guard++ < edges.length + 1) {
        const edge = edges[edgeIndex];
        edge.used = true;
        loop.push(edge.b);
        if (edge.b[0] === first[0] && edge.b[1] === first[1]) break;
        const candidates = starts.get(`${edge.b[0]},${edge.b[1]}`) || [];
        const next = chooseNext(edge, candidates);
        if (next === undefined) break;
        edgeIndex = next;
      }
      if (loop.length > 4) loops.push(simplifyClosed(loop, 1.25));
    }
    return loops.filter((loop) => Math.abs(area(loop)) > 3);
  }

  function area(points) {
    let total = 0;
    for (let i = 0; i < points.length; i += 1) {
      const a = points[i], b = points[(i + 1) % points.length];
      total += a[0] * b[1] - b[0] * a[1];
    }
    return total / 2;
  }

  function simplifyClosed(points, epsilon) {
    const unique = points.slice(0, -1);
    if (unique.length < 5) return unique;
    let anchor = 0;
    for (let i = 1; i < unique.length; i += 1) {
      if (unique[i][0] < unique[anchor][0] || (unique[i][0] === unique[anchor][0] && unique[i][1] < unique[anchor][1])) anchor = i;
    }
    let opposite = anchor;
    let farthest = -1;
    for (let i = 0; i < unique.length; i += 1) {
      const distance = Math.hypot(unique[i][0] - unique[anchor][0], unique[i][1] - unique[anchor][1]);
      if (distance > farthest) { farthest = distance; opposite = i; }
    }
    const chain = (from, to) => {
      const result = [unique[from]];
      let i = from;
      while (i !== to) { i = (i + 1) % unique.length; result.push(unique[i]); }
      return result;
    };
    const first = simplifyOpen(chain(anchor, opposite), epsilon);
    const second = simplifyOpen(chain(opposite, anchor), epsilon);
    const simplified = first.slice(0, -1).concat(second.slice(0, -1));
    return simplified.length >= 4 ? simplified : unique;
  }

  function simplifyOpen(points, epsilon) {
    if (points.length <= 2) return points.slice();
    let maxDistance = -1;
    let split = -1;
    for (let i = 1; i < points.length - 1; i += 1) {
      const distance = pointLineDistance(points[i], points[0], points[points.length - 1]);
      if (distance > maxDistance) { maxDistance = distance; split = i; }
    }
    if (maxDistance <= epsilon) return [points[0], points[points.length - 1]];
    const left = simplifyOpen(points.slice(0, split + 1), epsilon);
    const right = simplifyOpen(points.slice(split), epsilon);
    return left.slice(0, -1).concat(right);
  }

  function pointLineDistance(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    if (dx === 0 && dy === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
    return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / Math.hypot(dx, dy);
  }

  function bounds(mask, width, height) {
    let minX = width, minY = height, maxX = 0, maxY = 0, count = 0;
    for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) if (mask[indexOf(x, y, width)]) {
      minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x + 1); maxY = Math.max(maxY, y + 1); count += 1;
    }
    return count ? { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY } : null;
  }

  function transformFor(mask, size, margin) {
    const b = bounds(mask, state.width, state.height);
    if (!b) return null;
    const scale = Math.min((size - margin * 2) / b.width, (size - margin * 2) / b.height);
    const tx = (size - b.width * scale) / 2 - b.minX * scale;
    const ty = (size - b.height * scale) / 2 - b.minY * scale + size * .025;
    return { scale, tx, ty, bounds: b };
  }

  function pathData(points, t) {
    if (!points.length) return "";
    const mapped = points.map(([x, y]) => [x * t.scale + t.tx, y * t.scale + t.ty]);
    return `M${mapped.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join(" L")} Z`;
  }

  function dilate(mask, width, height, radius) {
    if (radius <= 0) return mask.slice();
    const out = new Uint8Array(mask.length);
    for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) if (mask[indexOf(x, y, width)]) {
      for (let dy = -radius; dy <= radius; dy += 1) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        const span = Math.floor(Math.sqrt(radius * radius - dy * dy));
        for (let dx = -span; dx <= span; dx += 1) {
          const nx = x + dx;
          if (nx >= 0 && nx < width) out[indexOf(nx, ny, width)] = 1;
        }
      }
    }
    return out;
  }

  function hatchPaths(mask, t, spacingMm) {
    const step = Math.max(2, Math.round(spacingMm / t.scale));
    const paths = [];
    for (let offset = -state.height; offset < state.width; offset += step) {
      let start = null, last = null;
      for (let x = 0; x < state.width; x += 1) {
        const y = x - offset;
        const inside = y >= 0 && y < state.height && mask[indexOf(x, y, state.width)];
        if (inside && !start) start = [x, y];
        if (inside) last = [x, y];
        if ((!inside || x === state.width - 1) && start && last) {
          if (Math.hypot(last[0] - start[0], last[1] - start[1]) > 2) {
            paths.push(`M${(start[0] * t.scale + t.tx).toFixed(3)} ${(start[1] * t.scale + t.ty).toFixed(3)} L${(last[0] * t.scale + t.tx).toFixed(3)} ${(last[1] * t.scale + t.ty).toFixed(3)}`);
          }
          start = null; last = null;
        }
      }
    }
    return paths;
  }

  function selectedCut() { return root.querySelector('input[name="bw-cut"]:checked').value; }

  function buildSvg() {
    if (!state.pixels) return;
    const size = Math.min(100, Math.max(40, Number(ui.size.value) || 95));
    ui.size.value = size;
    const { black, alpha } = makeMasks();
    const t = transformFor(black, size, 11);
    if (!t) { status("No black artwork was detected. Move the threshold to the right.", "error"); ui.download.disabled = true; return; }
    const loops = traceMask(black, state.width, state.height);
    if (!loops.length) { status("No usable outlines were found.", "error"); ui.download.disabled = true; return; }
    const scorePaths = loops.map((loop, i) => `<path id="score-${i + 1}" d="${pathData(loop, t)}"/>`).join("\n      ");

    let outside;
    let cutMode = selectedCut();
    if (cutMode === "silhouette" && !state.hasTransparency) {
      cutMode = "circle";
      ui.cutNote.textContent = "This image has no transparent background, so the preview uses a circle cut.";
    } else {
      ui.cutNote.textContent = "Use Follow artwork only when the PNG has a transparent background.";
    }
    if (cutMode === "silhouette") {
      const silhouetteTransform = transformFor(alpha, size, 4.5);
      const radiusPx = Math.max(1, Math.round(2.6 / silhouetteTransform.scale));
      const expanded = dilate(alpha, state.width, state.height, radiusPx);
      const outerLoops = traceMask(expanded, state.width, state.height).sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
      outside = `<path id="outside-cut" d="${pathData(outerLoops[0], silhouetteTransform)}"/>`;
    } else {
      outside = `<circle id="outside-cut" cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 1.5}"/>`;
    }

    const holeX = size * Number(ui.holeX.value) / 100;
    const holeY = size * Number(ui.holeY.value) / 100;
    const hatch = ui.hatch.checked ? hatchPaths(black, t, Number(ui.hatchSpace.value)).map((d, i) => `<path id="hatch-${i + 1}" d="${d}"/>`).join("\n      ") : "";
    const description = `Generated from a clean black-and-white image. Red cuts; blue scores. ${loops.length} score contours.`;
    state.svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${size}mm" height="${size}mm" viewBox="0 0 ${size} ${size}">
  <title>Editable black-and-white laser ornament</title>
  <desc>${description}</desc>
  <g inkscape:groupmode="layer" inkscape:label="CUT - OUTSIDE" id="CUT_OUTSIDE" fill="none" stroke="${RED}" stroke-width="0.15" vector-effect="non-scaling-stroke">
    ${outside}
  </g>
  <g inkscape:groupmode="layer" inkscape:label="CUT - HOLE" id="CUT_HOLE" fill="none" stroke="${RED}" stroke-width="0.15" vector-effect="non-scaling-stroke">
    <circle id="hanging-hole" cx="${holeX.toFixed(3)}" cy="${holeY.toFixed(3)}" r="2.5"/>
  </g>
  <g inkscape:groupmode="layer" inkscape:label="SCORE - ARTWORK" id="SCORE_ARTWORK" fill="none" stroke="${BLUE}" stroke-width="0.25" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">
      ${scorePaths}
  </g>
  <g inkscape:groupmode="layer" inkscape:label="SCORE - OPTIONAL HATCH" id="SCORE_HATCH" fill="none" stroke="${BLUE}" stroke-width="0.2" stroke-linecap="round" vector-effect="non-scaling-stroke">
      ${hatch}
  </g>
</svg>`;
    ui.preview.innerHTML = state.svg;
    ui.download.disabled = false;
    status(`Ready: ${loops.length} editable score outlines${hatch ? " plus optional hatch lines" : ""}. Red paths cut; blue paths score.`, "ok");
  }

  function scheduleBuild() {
    ui.thresholdValue.value = ui.threshold.value;
    ui.speckleValue.value = `${ui.speckle.value} px`;
    ui.holeXValue.value = `${ui.holeX.value}%`;
    ui.holeYValue.value = `${ui.holeY.value}%`;
    ui.hatchValue.value = `${ui.hatchSpace.value} mm`;
    ui.hatchSpace.disabled = !ui.hatch.checked;
    window.clearTimeout(scheduleBuild.timer);
    scheduleBuild.timer = window.setTimeout(buildSvg, 80);
  }

  async function loadImage(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { status("Choose a PNG, JPG or WebP image.", "error"); return; }
    try {
      const bitmap = await createImageBitmap(file);
      const max = 700;
      const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const work = document.createElement("canvas");
      work.width = width; work.height = height;
      const context = work.getContext("2d", { willReadFrequently: true });
      context.clearRect(0, 0, width, height);
      context.drawImage(bitmap, 0, 0, width, height);
      const imageData = context.getImageData(0, 0, width, height);
      state.pixels = imageData.data; state.width = width; state.height = height;
      ui.original.width = width; ui.original.height = height;
      ui.original.getContext("2d").putImageData(imageData, 0, 0);
      status("Image loaded. Adjust the threshold if any artwork is missing.");
      buildSvg();
    } catch (error) {
      console.error(error);
      status("The browser could not read that image. Try exporting it as PNG first.", "error");
    }
  }

  ui.source.addEventListener("change", () => loadImage(ui.source.files[0]));
  [ui.threshold, ui.speckle, ui.size, ui.holeX, ui.holeY, ui.hatch, ui.hatchSpace].forEach((control) => control.addEventListener("input", scheduleBuild));
  root.querySelectorAll('input[name="bw-cut"]').forEach((control) => control.addEventListener("change", scheduleBuild));
  ui.download.addEventListener("click", () => {
    if (!state.svg) return;
    const blob = new Blob([state.svg], { type: "image/svg+xml;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = cleanFilename(ui.filename.value);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
  ui.reset.addEventListener("click", () => {
    state.pixels = null; state.svg = ""; state.width = 0; state.height = 0;
    ui.source.value = ""; ui.threshold.value = 145; ui.speckle.value = 12; ui.size.value = 95;
    ui.holeX.value = 50; ui.holeY.value = 9; ui.hatch.checked = false; ui.hatchSpace.value = 2.5;
    root.querySelector('input[name="bw-cut"][value="circle"]').checked = true;
    ui.original.width = 640; ui.original.height = 480; ui.original.getContext("2d").clearRect(0, 0, 640, 480);
    ui.preview.innerHTML = "<p>Upload an image to see red cuts and blue scores.</p>";
    ui.download.disabled = true; scheduleBuild(); status("Choose an image to begin.");
  });
  scheduleBuild();
})();
