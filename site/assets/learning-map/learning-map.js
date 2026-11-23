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

  const state = {
    data: window.TECHNOLOGY_COMMONS_LEARNING_GRAPH,
    nodes: new Map(),
    children: new Map(),
    parent: new Map(),
    selectedId: "commons-hub",
    expanded: new Set(["commons-hub"]),
    visited: new Set(["commons-hub"]),
    cy: null,
    view: "map",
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
      if (saved?.selectedId && state.nodes.has(saved.selectedId)) state.selectedId = saved.selectedId;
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
      localStorage.setItem(state.data.storage_key, JSON.stringify({
        selectedId: state.selectedId,
        visited: [...state.visited],
      }));
    } catch (_) {
      // The campaign remains usable without storage.
    }
  }

  function collapseBranch(id) {
    state.expanded.delete(id);
    for (const child of state.children.get(id) || []) collapseBranch(child);
  }

  function expandExclusive(id) {
    const parentId = state.parent.get(id);
    if (parentId) {
      for (const sibling of state.children.get(parentId) || []) {
        if (sibling !== id) collapseBranch(sibling);
      }
    }
    state.expanded.add(id);
  }

  function revealPath(id) {
    let current = id;
    const ancestors = [];
    while (current) {
      ancestors.unshift(current);
      current = state.parent.get(current);
    }
    for (const ancestor of ancestors.slice(0, -1)) expandExclusive(ancestor);
  }

  function visibleIds() {
    const visible = new Set(["commons-hub"]);
    const visit = (id) => {
      if (!state.expanded.has(id)) return;
      const children = state.children.get(id) || [];
      const activeChildren = children.filter((child) => state.expanded.has(child));
      const childrenToShow = activeChildren.length ? activeChildren : children;
      for (const child of childrenToShow) {
        visible.add(child);
        visit(child);
      }
    };
    visit("commons-hub");
    return visible;
  }

  function nodeLabel(node) {
    const mark = state.visited.has(node.id) ? "✓  " : "";
    return `${mark}${node.title}`;
  }

  function graphElements() {
    const visible = visibleIds();
    const nodes = [...visible].map((id) => {
      const node = state.nodes.get(id);
      return {
        group: "nodes",
        data: {id, label: nodeLabel(node), kind: node.kind},
        classes: [
          node.kind,
          state.selectedId === id ? "selected" : "",
          state.visited.has(id) ? "explored" : "",
          state.expanded.has(id) ? "expanded" : "",
        ].filter(Boolean).join(" "),
      };
    });

    const edges = state.data.edges
      .filter((edge) => {
        if (edge.type === "related" || !visible.has(edge.from) || !visible.has(edge.to)) return false;
        const source = state.nodes.get(edge.from);
        if (edge.type === "contains" && source?.kind === "track") {
          return state.children.get(edge.from)?.[0] === edge.to;
        }
        return true;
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
    return [...nodes, ...edges];
  }

  const graphStyle = [
    {
      selector: "node",
      style: {
        "background-color": "#fff4cf",
        "border-color": "#493a24",
        "border-width": 3,
        color: "#211c15",
        label: "data(label)",
        "font-family": "Source Sans 3, system-ui, sans-serif",
        "font-size": 16,
        "font-weight": 750,
        "text-wrap": "wrap",
        "text-max-width": 160,
        "text-valign": "center",
        "text-halign": "center",
        shape: "round-rectangle",
        width: 178,
        height: 68,
        padding: 5,
        "overlay-opacity": 0,
      },
    },
    {
      selector: "node.hub",
      style: {
        "background-color": "#f2bd48",
        "border-color": "#fff1b8",
        "border-width": 5,
        width: 190,
        height: 82,
        "font-size": 18,
      },
    },
    {
      selector: "node.course",
      style: {
        "background-color": "#3e7555",
        "border-color": "#d9f0c8",
        color: "#ffffff",
        width: 205,
        height: 80,
        "font-size": 17,
      },
    },
    {
      selector: "node.track",
      style: {
        "background-color": "#315b70",
        "border-color": "#c3e4e8",
        color: "#ffffff",
        width: 190,
      },
    },
    {
      selector: "node.lesson",
      style: {
        "background-color": "#fff8df",
        "border-color": "#9a7a3f",
        width: 185,
      },
    },
    {
      selector: "node.selected",
      style: {
        "border-color": "#ff6b35",
        "border-width": 7,
        "underlay-color": "#ffca62",
        "underlay-opacity": 0.22,
        "underlay-padding": 10,
      },
    },
    {
      selector: "edge",
      style: {
        width: 5,
        "line-color": "#7fa272",
        "target-arrow-color": "#7fa272",
        "target-arrow-shape": "triangle",
        "arrow-scale": 1.2,
        "curve-style": "taxi",
        "taxi-direction": "rightward",
        "taxi-turn": 36,
        "taxi-turn-min-distance": 10,
        opacity: 0.9,
      },
    },
    {
      selector: "edge.sequence",
      style: {
        width: 8,
        "line-color": "#e2ad42",
        "target-arrow-color": "#e2ad42",
        "line-outline-color": "#4c3b22",
        "line-outline-width": 2,
      },
    },
  ];

  function runLayout(fit = true) {
    if (!state.cy) return;
    const shouldFit = fit && visibleIds().size <= 5;
    const layout = state.cy.layout({
      name: "dagre",
      rankDir: "LR",
      ranker: "network-simplex",
      nodeSep: 34,
      edgeSep: 20,
      rankSep: 115,
      padding: 70,
      animate: true,
      animationDuration: 280,
      fit: shouldFit,
    });
    layout.on("layoutstop", () => {
      if (shouldFit) return;
      state.cy.zoom(0.82);
      const selected = state.cy.$id(state.selectedId);
      if (selected.length) state.cy.center(selected);
    });
    layout.run();
  }

  function renderGraph({fit = true} = {}) {
    if (state.cy) state.cy.destroy();
    state.cy = window.cytoscape({
      container: stage,
      elements: graphElements(),
      style: graphStyle,
      minZoom: 0.35,
      maxZoom: 1.8,
      wheelSensitivity: 0.18,
      boxSelectionEnabled: false,
      autoungrabify: true,
      layout: {name: "preset"},
    });

    state.cy.on("tap", "node", (event) => {
      const id = event.target.id();
      const hasChildren = (state.children.get(id) || []).length > 0;
      state.selectedId = id;
      state.visited.add(id);
      if (hasChildren) {
        if (state.expanded.has(id) && id !== "commons-hub") collapseBranch(id);
        else expandExclusive(id);
      }
      saveProgress();
      showDetail(state.nodes.get(id));
      renderGraph({fit: true});
    });

    runLayout(fit);
    announce(`Campaign ready. ${visibleIds().size} stops are visible.`);
  }

  function breadcrumb(node) {
    const names = [];
    let current = node?.id;
    while (current) {
      names.unshift(state.nodes.get(current)?.title);
      current = state.parent.get(current);
    }
    return names.filter(Boolean).join(" / ");
  }

  function showDetail(node) {
    if (!node) return;
    const childCount = (state.children.get(node.id) || []).length;
    const canExpand = childCount > 0;
    const expanded = state.expanded.has(node.id);
    detail.innerHTML = `
      <p class="map-detail__eyebrow">${escapeText(node.kind)} stop</p>
      <h2>${escapeText(node.title)}</h2>
      <p class="map-detail__path">${escapeText(breadcrumb(node))}</p>
      <p>${escapeText(node.summary)}</p>
      <dl>
        <div><dt>Next stage</dt><dd>${childCount || "Lesson"}</dd></div>
        <div><dt>Status</dt><dd>${state.visited.has(node.id) ? "Explored" : "New"}</dd></div>
      </dl>
      <div class="map-detail__actions">
        ${node.href ? `<a class="map-action" href="${escapeText(node.href)}">Open lesson</a>` : ""}
        ${canExpand ? `<button class="map-action" type="button" data-detail-expand>${expanded ? "Collapse stage" : "Reveal next stage"}</button>` : ""}
      </div>
      <p class="map-detail__note">The map records exploration only. It does not lock lessons or assign grades.</p>
    `;
    detail.querySelector("[data-detail-expand]")?.addEventListener("click", () => {
      if (state.expanded.has(node.id) && node.id !== "commons-hub") collapseBranch(node.id);
      else expandExclusive(node.id);
      renderGraph({fit: true});
      showDetail(node);
    });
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
      state.cy?.fit(undefined, 70);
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
        const id = button.dataset.searchId;
        revealPath(id);
        state.selectedId = id;
        state.visited.add(id);
        saveProgress();
        setView("map");
        renderGraph({fit: true});
        showDetail(state.nodes.get(id));
        searchResults.hidden = true;
      });
    });
  }

  function installControls() {
    $("[data-map-home]").addEventListener("click", () => {
      state.expanded = new Set(["commons-hub"]);
      state.selectedId = "commons-hub";
      setView("map");
      showDetail(state.nodes.get("commons-hub"));
      renderGraph({fit: true});
    });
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
      const requestedFocus = new URLSearchParams(window.location.search).get("focus");
      if (requestedFocus && state.nodes.has(requestedFocus)) state.selectedId = requestedFocus;
      revealPath(state.selectedId);
      renderList();
      installControls();
      showDetail(state.nodes.get(state.selectedId));
      renderGraph({fit: true});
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
