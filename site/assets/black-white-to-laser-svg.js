(() => {
  "use strict";

  const root = document.getElementById("bw-laser-tool");
  if (!root) return;

  const $ = (id) => document.getElementById(id);
  const ui = {
    source: $("bw-source"),
    example: $("bw-example"),
    threshold: $("bw-threshold"),
    thresholdValue: $("bw-threshold-value"),
    speckle: $("bw-speckle"),
    speckleValue: $("bw-speckle-value"),
    size: $("bw-size"),
    holeX: $("bw-hole-x"),
    holeXValue: $("bw-hole-x-value"),
    holeY: $("bw-hole-y"),
    holeYValue: $("bw-hole-y-value"),
    filename: $("bw-filename"),
    download: $("bw-download"),
    reset: $("bw-reset"),
    status: $("bw-status"),
    original: $("bw-original"),
    preview: $("bw-svg-preview")
  };

  const state = { pixels: null, width: 0, height: 0, svg: "" };
  const RED = "#ff0000";
  const BLUE = "#0066ff";
  const BLACK = "#111111";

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

  function makeMask() {
    const { pixels, width, height } = state;
    const black = new Uint8Array(width * height);
    const threshold = Number(ui.threshold.value);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const i = indexOf(x, y, width);
        const p = i * 4;
        const alpha = pixels[p + 3];
        const luminance = .2126 * pixels[p] + .7152 * pixels[p + 1] + .0722 * pixels[p + 2];
        black[i] = alpha > 20 && luminance < threshold ? 1 : 0;
      }
    }
    removeSmallComponents(black, width, height, Number(ui.speckle.value));
    return black;
  }

  function removeSmallComponents(mask, width, height, minimum) {
    if (minimum <= 1) return;
    const visited = new Uint8Array(mask.length);
    const queue = new Int32Array(mask.length);
    for (let start = 0; start < mask.length; start += 1) {
      if (!mask[start] || visited[start]) continue;
      let head = 0;
      let tail = 0;
      const component = [];
      queue[tail++] = start;
      visited[start] = 1;
      while (head < tail) {
        const i = queue[head++];
        component.push(i);
        const x = i % width;
        const y = Math.floor(i / width);
        const neighbours = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
        for (const [nx, ny] of neighbours) {
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const ni = indexOf(nx, ny, width);
          if (mask[ni] && !visited[ni]) {
            visited[ni] = 1;
            queue[tail++] = ni;
          }
        }
      }
      if (component.length < minimum) {
        for (const i of component) mask[i] = 0;
      }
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
      const preference = [1, 0, 3, 2];
      return candidates
        .filter((candidate) => !edges[candidate].used)
        .sort((a, b) => {
          const turnA = (direction(edges[a].a, edges[a].b) - incoming + 4) % 4;
          const turnB = (direction(edges[b].a, edges[b].b) - incoming + 4) % 4;
          return preference.indexOf(turnA) - preference.indexOf(turnB);
        })[0];
    };
    const on = (x, y) => x >= 0 && y >= 0 && x < width && y < height && mask[indexOf(x, y, width)];

    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (!on(x, y)) continue;
        if (!on(x, y - 1)) add([x, y], [x + 1, y]);
        if (!on(x + 1, y)) add([x + 1, y], [x + 1, y + 1]);
        if (!on(x, y + 1)) add([x + 1, y + 1], [x, y + 1]);
        if (!on(x - 1, y)) add([x, y + 1], [x, y]);
      }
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
      const a = points[i];
      const b = points[(i + 1) % points.length];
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
      if (distance > farthest) {
        farthest = distance;
        opposite = i;
      }
    }
    const chain = (from, to) => {
      const result = [unique[from]];
      let i = from;
      while (i !== to) {
        i = (i + 1) % unique.length;
        result.push(unique[i]);
      }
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
      if (distance > maxDistance) {
        maxDistance = distance;
        split = i;
      }
    }
    if (maxDistance <= epsilon) return [points[0], points[points.length - 1]];
    const left = simplifyOpen(points.slice(0, split + 1), epsilon);
    const right = simplifyOpen(points.slice(split), epsilon);
    return left.slice(0, -1).concat(right);
  }

  function pointLineDistance(p, a, b) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    if (dx === 0 && dy === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
    return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / Math.hypot(dx, dy);
  }

  function bounds(mask, width, height) {
    let minX = width;
    let minY = height;
    let maxX = 0;
    let maxY = 0;
    let count = 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (!mask[indexOf(x, y, width)]) continue;
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x + 1);
        maxY = Math.max(maxY, y + 1);
        count += 1;
      }
    }
    return count ? { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY } : null;
  }

  function transformFor(mask, size, margin) {
    const b = bounds(mask, state.width, state.height);
    if (!b) return null;
    const scale = Math.min((size - margin * 2) / b.width, (size - margin * 2) / b.height);
    const tx = (size - b.width * scale) / 2 - b.minX * scale;
    const ty = (size - b.height * scale) / 2 - b.minY * scale + size * .025;
    return { scale, tx, ty };
  }

  function pathData(points, transform) {
    if (!points.length) return "";
    const mapped = points.map(([x, y]) => [x * transform.scale + transform.tx, y * transform.scale + transform.ty]);
    return `M${mapped.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join(" L")} Z`;
  }

  function selectedOperation() {
    return root.querySelector('input[name="bw-operation"]:checked').value;
  }

  function buildSvg() {
    if (!state.pixels) return;
    const size = Math.min(100, Math.max(40, Number(ui.size.value) || 95));
    ui.size.value = size;
    const black = makeMask();
    const transform = transformFor(black, size, 12);
    if (!transform) {
      status("No black marker lines were found. Move the first slider to the right.", "error");
      ui.download.disabled = true;
      return;
    }

    const loops = traceMask(black, state.width, state.height);
    if (!loops.length) {
      status("No usable artwork was found. Try a clearer photograph.", "error");
      ui.download.disabled = true;
      return;
    }

    const paths = loops.map((loop) => pathData(loop, transform));
    const operation = selectedOperation();
    const artwork = operation === "engrave"
      ? `<g inkscape:groupmode="layer" inkscape:label="ENGRAVE - ARTWORK" id="ENGRAVE_ARTWORK" fill="${BLACK}" fill-rule="evenodd" stroke="none">\n    <path id="engrave-artwork" fill-rule="evenodd" d="${paths.join(" ")}"/>\n  </g>`
      : `<g inkscape:groupmode="layer" inkscape:label="SCORE - OUTLINES" id="SCORE_OUTLINES" fill="none" stroke="${BLUE}" stroke-width="0.25" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">\n    ${paths.map((d, i) => `<path id="score-${i + 1}" d="${d}"/>`).join("\n    ")}\n  </g>`;

    const holeX = size * Number(ui.holeX.value) / 100;
    const holeY = size * Number(ui.holeY.value) / 100;
    const operationText = operation === "engrave" ? "Black artwork engraves." : "Blue outlines score both edges of each black mark.";
    state.svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${size}mm" height="${size}mm" viewBox="0 0 ${size} ${size}">
  <title>Editable marker-drawing laser ornament</title>
  <desc>Red paths cut. ${operationText}</desc>
  <g inkscape:groupmode="layer" inkscape:label="CUT - OUTSIDE" id="CUT_OUTSIDE" fill="none" stroke="${RED}" stroke-width="0.15" vector-effect="non-scaling-stroke">
    <circle id="outside-cut" cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 1.5}"/>
  </g>
  <g inkscape:groupmode="layer" inkscape:label="CUT - HOLE" id="CUT_HOLE" fill="none" stroke="${RED}" stroke-width="0.15" vector-effect="non-scaling-stroke">
    <circle id="hanging-hole" cx="${holeX.toFixed(3)}" cy="${holeY.toFixed(3)}" r="2.5"/>
  </g>
  ${artwork}
</svg>`;

    ui.preview.innerHTML = state.svg;
    ui.download.disabled = false;
    status(operation === "engrave"
      ? "Ready: black artwork engraves; the two red paths cut."
      : `Ready: ${loops.length} blue score contours; the two red paths cut.`, "ok");
  }

  function scheduleBuild() {
    ui.thresholdValue.value = ui.threshold.value;
    ui.speckleValue.value = `${ui.speckle.value} px`;
    ui.holeXValue.value = `${ui.holeX.value}%`;
    ui.holeYValue.value = `${ui.holeY.value}%`;
    window.clearTimeout(scheduleBuild.timer);
    scheduleBuild.timer = window.setTimeout(buildSvg, 80);
  }

  async function loadImage(file, label = "Image") {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      status("Choose a PNG, JPG or WebP image.", "error");
      return;
    }
    try {
      const bitmap = await createImageBitmap(file);
      const max = 700;
      const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const work = document.createElement("canvas");
      work.width = width;
      work.height = height;
      const context = work.getContext("2d", { willReadFrequently: true });
      context.clearRect(0, 0, width, height);
      context.drawImage(bitmap, 0, 0, width, height);
      const imageData = context.getImageData(0, 0, width, height);
      state.pixels = imageData.data;
      state.width = width;
      state.height = height;
      ui.original.width = width;
      ui.original.height = height;
      ui.original.getContext("2d").putImageData(imageData, 0, 0);
      status(`${label} loaded. Adjust the two sliders only if needed.`);
      buildSvg();
    } catch (error) {
      console.error(error);
      status("The browser could not read that image. Try exporting it as PNG first.", "error");
    }
  }

  ui.source.addEventListener("change", () => loadImage(ui.source.files[0], "Photograph"));
  ui.example.addEventListener("click", async () => {
    ui.example.disabled = true;
    status("Loading the reindeer example…");
    try {
      const response = await fetch(root.dataset.exampleSrc);
      if (!response.ok) throw new Error(`Example request failed: ${response.status}`);
      await loadImage(await response.blob(), "Reindeer example");
    } catch (error) {
      console.error(error);
      status("The example could not be loaded. Try refreshing the page.", "error");
    } finally {
      ui.example.disabled = false;
    }
  });

  [ui.threshold, ui.speckle, ui.size, ui.holeX, ui.holeY].forEach((control) => control.addEventListener("input", scheduleBuild));
  root.querySelectorAll('input[name="bw-operation"]').forEach((control) => control.addEventListener("change", scheduleBuild));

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
    state.pixels = null;
    state.svg = "";
    state.width = 0;
    state.height = 0;
    ui.source.value = "";
    ui.threshold.value = 145;
    ui.speckle.value = 12;
    ui.size.value = 95;
    ui.holeX.value = 50;
    ui.holeY.value = 9;
    root.querySelector('input[name="bw-operation"][value="engrave"]').checked = true;
    ui.original.width = 640;
    ui.original.height = 480;
    ui.original.getContext("2d").clearRect(0, 0, 640, 480);
    ui.preview.innerHTML = "<p>Choose a photograph or try the example to see the result.</p>";
    ui.download.disabled = true;
    scheduleBuild();
    status("Choose a photograph or try the reindeer example.");
  });

  scheduleBuild();
})();
