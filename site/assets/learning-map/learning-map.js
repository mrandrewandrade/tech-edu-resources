(function () {
  "use strict";

  const root = document.querySelector("[data-learning-worlds]");
  if (!root) return;

  const $ = (selector) => root.querySelector(selector);
  const stage = $("[data-cytoscape]");
  const detail = $("[data-node-detail]");
  const status = $("[data-map-status]");
  const list = $("[data-map-list]");
  const search = $("[data-map-search]");
  const searchResults = $("[data-search-results]");
  const viewButton = $("[data-view='list']");
  const backButton = $("[data-map-back]");
  const levelLabel = $("[data-map-level]");

  const state = {
    data: window.TECHNOLOGY_COMMONS_LEARNING_GRAPH,
    nodes: new Map(),
    children: new Map(),
    parent: new Map(),
    strands: new Map(),
    currentRootId: "commons-hub",
    stack: [],
    selectedId: "commons-hub",
    visited: new Set(["commons-hub"]),
    cy: null,
    view: "map",
  };

  const strandIcons = {
    circuits: "⚡",
    programming: "{ }",
    linux: ">_",
    systems: "▦",
    portfolio: "★",
    "design-process": "✦",
    "visual-design": "◉",
    fabrication: "⚒",
    culture: "☾",
  };

  function announce(message) {
    status.textContent = message;
  }

  function escapeText(value) {
    const span = document.createElement("span");
    span.textContent = String(value ?? "");
    return span.innerHTML;
  }

  function indexGraph() {
    state.nodes = new Map(state.data.nodes.map((node) => [node.id, node]));
    state.strands = new Map(state.data.strands.map((strand) => [strand.id, strand]));
    state.children = new Map(state.data.nodes.map((node) => [node.id, []]));
    for (const edge of state.data.edges) {
      if (edge.type !== "contains") continue;
      state.children.get(edge.from).push(edge.to);
      state.parent.set(edge.to, edge.from);
    }
    for (const children of state.children.values()) {
      children.sort((a, b) => {
        const left = state.nodes.get(a);
        const right = state.nodes.get(b);
        return (left.order ?? left.sequence_index ?? 0) - (right.order ?? right.sequence_index ?? 0);
      });
    }
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(state.data.storage_key));
      if (Array.isArray(saved?.visited)) {
        state.visited = new Set(saved.visited.filter((id) => state.nodes.has(id)));
        state.visited.add("commons-hub");
      }
    } catch (_) {
      // Storage is optional.
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(state.data.storage_key, JSON.stringify({visited: [...state.visited]}));
    } catch (_) {
      // The campaign remains usable without storage.
    }
  }

  function ancestors(id) {
    const result = [];
    let current = id;
    while (current) {
      result.unshift(current);
      current = state.parent.get(current);
    }
    return result;
  }

  function breadcrumb(node) {
    return ancestors(node.id).map((id) => state.nodes.get(id)?.title).filter(Boolean).join(" / ");
  }

  function mapNodeIds() {
    return [state.currentRootId, ...(state.children.get(state.currentRootId) || [])];
  }

  function nodeIcon(node, index) {
    if (node.kind === "hub") return "⌂";
    if (node.kind === "course") return node.id.includes("tej") ? "⚡" : "⚒";
    if (node.kind === "track") return strandIcons[node.strands?.[0]] || "◆";
    return String(index);
  }

  function graphElements() {
    const ids = mapNodeIds();
    const visible = new Set(ids);
    const graphNodes = ids.map((id, index) => {
      const node = state.nodes.get(id);
      return {
        group: "nodes",
        data: {id, icon: nodeIcon(node, Math.max(1, index)), kind: node.kind},
        classes: [
          node.kind,
          id === state.currentRootId ? "map-root" : "",
          id === state.selectedId ? "selected" : "",
          state.visited.has(id) ? "explored" : "",
          (state.children.get(id) || []).length ? "portal" : "",
        ].filter(Boolean).join(" "),
      };
    });

    const currentRoot = state.nodes.get(state.currentRootId);
    const graphEdges = state.data.edges
      .filter((edge) => {
        if (!visible.has(edge.from) || !visible.has(edge.to)) return false;
        if (currentRoot.kind === "track") {
          if (edge.type === "sequence") return true;
          return edge.type === "contains" && state.children.get(state.currentRootId)?.[0] === edge.to;
        }
        return edge.type === "contains" && edge.from === state.currentRootId;
      })
      .map((edge, index) => ({
        group: "edges",
        data: {
          id: `${edge.type}-${edge.from}-${edge.to}-${index}`,
          source: edge.from,
          target: edge.to,
        },
        classes: edge.type,
      }));
    return [...graphNodes, ...graphEdges];
  }

  const graphStyle = [
    {
      selector: "node",
      style: {
        "background-color": "#fff5d8",
        "border-color": "#4b3b26",
        "border-width": 4,
        color: "#211c15",
        label: "data(icon)",
        "font-family": "Source Sans 3, system-ui, sans-serif",
        "font-size": 26,
        "font-weight": 850,
        "text-valign": "center",
        "text-halign": "center",
        shape: "ellipse",
        width: 76,
        height: 76,
        "overlay-opacity": 0,
      },
    },
    {
      selector: "node.hub",
      style: {
        "background-color": "#f2bd48",
        "border-color": "#fff1b8",
        width: 94,
        height: 94,
        "font-size": 38,
      },
    },
    {
      selector: "node.course",
      style: {
        "background-color": "#3e7555",
        "border-color": "#d9f0c8",
        color: "#ffffff",
        width: 92,
        height: 92,
        "font-size": 34,
      },
    },
    {
      selector: "node.track",
      style: {
        "background-color": "#315b70",
        "border-color": "#c3e4e8",
        color: "#ffffff",
        width: 82,
        height: 82,
        "font-size": 27,
      },
    },
    {
      selector: "node.lesson",
      style: {
        "background-color": "#fff8df",
        "border-color": "#9a7a3f",
        width: 72,
        height: 72,
        "font-size": 24,
      },
    },
    {
      selector: "node.portal",
      style: {
        "border-style": "double",
        "border-width": 8,
      },
    },
    {
      selector: "node.explored",
      style: {
        "background-blacken": -0.04,
      },
    },
    {
      selector: "node.selected",
      style: {
        "border-color": "#ff6b35",
        "border-width": 8,
        "underlay-color": "#ffca62",
        "underlay-opacity": 0.35,
        "underlay-padding": 12,
      },
    },
    {
      selector: "edge",
      style: {
        width: 7,
        "line-color": "#719467",
        "target-arrow-color": "#719467",
        "target-arrow-shape": "triangle",
        "arrow-scale": 1.25,
        "curve-style": "taxi",
        "taxi-direction": "upward",
        "taxi-turn": 38,
        "taxi-turn-min-distance": 12,
        opacity: 0.96,
      },
    },
    {
      selector: "edge.sequence",
      style: {
        width: 9,
        "line-color": "#e2ad42",
        "target-arrow-color": "#e2ad42",
        "line-outline-color": "#4c3b22",
        "line-outline-width": 2,
      },
    },
  ];

  function runLayout() {
    const count = mapNodeIds().length;
    const shouldFit = count <= 11;
    const layout = state.cy.layout({
      name: "dagre",
      rankDir: "BT",
      ranker: "network-simplex",
      nodeSep: 46,
      edgeSep: 24,
      rankSep: 105,
      padding: 70,
      animate: true,
      animationDuration: 260,
      fit: shouldFit,
    });
    layout.on("layoutstop", () => {
      if (shouldFit) return;
      state.cy.zoom(0.9);
      const selected = state.cy.$id(state.selectedId);
      state.cy.center(selected.length ? selected : state.cy.$id(state.currentRootId));
    });
    layout.run();
  }

  function updateLevelLabel() {
    const current = state.nodes.get(state.currentRootId);
    levelLabel.textContent = breadcrumb(current);
    backButton.disabled = state.stack.length === 0;
  }

  function renderGraph() {
    if (state.cy) state.cy.destroy();
    state.cy = window.cytoscape({
      container: stage,
      elements: graphElements(),
      style: graphStyle,
      minZoom: 0.45,
      maxZoom: 1.8,
      wheelSensitivity: 0.18,
      boxSelectionEnabled: false,
      autoungrabify: true,
      layout: {name: "preset"},
    });

    state.cy.on("tap", "node", (event) => {
      state.selectedId = event.target.id();
      state.visited.add(state.selectedId);
      saveProgress();
      showDetail(state.nodes.get(state.selectedId));
      state.cy.nodes().removeClass("selected");
      state.cy.$id(state.selectedId).addClass("selected explored");
      announce(`${state.nodes.get(state.selectedId).title} selected. Read the quest card for details.`);
    });

    runLayout();
    updateLevelLabel();
    announce(`Map ready. ${mapNodeIds().length - 1} routes are available.`);
  }

  function enterMap(id) {
    if (!(state.children.get(id) || []).length) return;
    state.stack.push(state.currentRootId);
    state.currentRootId = id;
    state.selectedId = id;
    state.visited.add(id);
    saveProgress();
    showDetail(state.nodes.get(id));
    renderGraph();
  }

  function backMap() {
    if (!state.stack.length) return;
    state.currentRootId = state.stack.pop();
    state.selectedId = state.currentRootId;
    showDetail(state.nodes.get(state.currentRootId));
    renderGraph();
  }

  function navigateToNode(id) {
    const node = state.nodes.get(id);
    if (!node) return;
    const path = ancestors(id);
    if (node.kind === "hub" || node.kind === "course") {
      state.currentRootId = "commons-hub";
      state.stack = [];
    } else if (node.kind === "track") {
      state.currentRootId = state.parent.get(id);
      state.stack = ["commons-hub"];
    } else {
      state.currentRootId = state.parent.get(id);
      state.stack = path.slice(0, -2);
    }
    state.selectedId = id;
    state.visited.add(id);
    saveProgress();
    setView("map");
    showDetail(node);
    renderGraph();
  }

  function showDetail(node) {
    if (!node) return;
    const childCount = (state.children.get(node.id) || []).length;
    const canEnter = childCount > 0 && node.id !== state.currentRootId;
    const enterLabel = node.kind === "course" ? "Enter course map" : "Enter this path";
    detail.innerHTML = `
      <p class="map-detail__eyebrow">${escapeText(node.kind)} ${childCount ? "portal" : "stop"}</p>
      <h2>${escapeText(node.title)}</h2>
      <p class="map-detail__path">${escapeText(breadcrumb(node))}</p>
      <p>${escapeText(node.summary)}</p>
      <dl>
        <div><dt>Routes beyond</dt><dd>${childCount || "Final stop"}</dd></div>
        <div><dt>Status</dt><dd>${state.visited.has(node.id) ? "Explored" : "New"}</dd></div>
      </dl>
      <div class="map-detail__actions">
        ${canEnter ? `<button class="map-action map-action--primary" type="button" data-enter-map>${enterLabel}</button>` : ""}
        ${node.href ? `<a class="map-action" href="${escapeText(node.href)}">Open lesson page</a>` : ""}
        ${state.stack.length ? `<button class="map-action" type="button" data-detail-back>Back one map</button>` : ""}
      </div>
      <p class="map-detail__note">Map symbols stay short. The complete title and explanation always appear here.</p>
    `;
    detail.querySelector("[data-enter-map]")?.addEventListener("click", () => enterMap(node.id));
    detail.querySelector("[data-detail-back]")?.addEventListener("click", backMap);
  }

  function renderList() {
    const lessons = state.data.nodes.filter((node) => node.kind === "lesson");
    const byCourse = new Map();
    for (const lesson of lessons) {
      if (!byCourse.has(lesson.course)) byCourse.set(lesson.course, []);
      byCourse.get(lesson.course).push(lesson);
    }
    list.innerHTML = [...byCourse.entries()].map(([courseId, courseLessons]) => {
      const course = state.nodes.get(courseId);
      const items = courseLessons
        .sort((a, b) => a.sequence_index - b.sequence_index)
        .map((lesson) => `<li><a href="${escapeText(lesson.href)}">${escapeText(lesson.title)}</a></li>`)
        .join("");
      return `<section><h2>${escapeText(course?.title || courseId)}</h2><ol>${items}</ol></section>`;
    }).join("");
  }

  function setView(view) {
    state.view = view;
    root.dataset.view = view;
    viewButton.textContent = view === "map" ? "All lessons" : "Campaign map";
    viewButton.setAttribute("aria-pressed", String(view === "list"));
    if (view === "map") requestAnimationFrame(() => {
      state.cy?.resize();
      if (!state.cy) return;
      if (mapNodeIds().length <= 11) state.cy.fit(undefined, 70);
      else {
        state.cy.zoom(0.9);
        state.cy.center(state.cy.$id(state.selectedId));
      }
    });
  }

  function renderSearchResults(query) {
    const term = query.trim().toLowerCase();
    if (term.length < 2) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }
    const matches = state.data.nodes
      .filter((node) => `${node.title} ${node.summary}`.toLowerCase().includes(term))
      .slice(0, 9);
    searchResults.innerHTML = matches.length
      ? matches.map((node) => `<button type="button" data-search-id="${escapeText(node.id)}"><strong>${escapeText(node.title)}</strong><span>${escapeText(node.kind)}</span></button>`).join("")
      : "<p>No campaign stops found.</p>";
    searchResults.hidden = false;
    searchResults.querySelectorAll("[data-search-id]").forEach((button) => {
      button.addEventListener("click", () => {
        navigateToNode(button.dataset.searchId);
        searchResults.hidden = true;
      });
    });
  }

  function installControls() {
    $("[data-map-home]").addEventListener("click", () => {
      state.currentRootId = "commons-hub";
      state.stack = [];
      state.selectedId = "commons-hub";
      setView("map");
      showDetail(state.nodes.get("commons-hub"));
      renderGraph();
    });
    backButton.addEventListener("click", backMap);
    $("[data-fit-map]").addEventListener("click", () => state.cy?.fit(undefined, 70));
    viewButton.addEventListener("click", () => setView(state.view === "map" ? "list" : "map"));
    search.addEventListener("input", () => renderSearchResults(search.value));
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".map-search-wrap")) searchResults.hidden = true;
    });
  }

  function init() {
    try {
      if (!state.data) throw new Error("Learning graph data did not load.");
      if (!window.cytoscape || !window.dagre || !window.cytoscapeDagre) {
        throw new Error("Cytoscape or Dagre did not load.");
      }
      window.cytoscape.use(window.cytoscapeDagre);
      indexGraph();
      loadProgress();
      renderList();
      installControls();
      const query = new URLSearchParams(window.location.search);
      const requestedMap = query.get("map");
      const requestedFocus = query.get("focus");
      if (requestedMap && state.nodes.has(requestedMap) && (state.children.get(requestedMap) || []).length) {
        state.currentRootId = requestedMap;
        state.stack = ancestors(requestedMap).slice(0, -1);
        state.selectedId = requestedFocus && state.parent.get(requestedFocus) === requestedMap
          ? requestedFocus
          : requestedMap;
        showDetail(state.nodes.get(state.selectedId));
        renderGraph();
      } else if (requestedFocus && state.nodes.has(requestedFocus)) navigateToNode(requestedFocus);
      else {
        showDetail(state.nodes.get(state.selectedId));
        renderGraph();
      }
      setView(window.matchMedia("(max-width: 760px)").matches ? "list" : "map");
      root.classList.add("is-ready");
    } catch (error) {
      root.classList.add("has-error");
      announce("The campaign map could not load. Use the lesson list or normal course navigation.");
      if (state.data) {
        indexGraph();
        renderList();
      }
      root.dataset.view = "list";
      console.error("Campaign map failed to load", error);
    }
  }

  init();
})();
