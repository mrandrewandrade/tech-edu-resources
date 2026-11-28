(() => {
  "use strict";

  const root = document.querySelector("[data-project-board]");
  if (!root) return;

  const catalogueUrl = "../assets/pc-eng-world/classroom-learning-paths.json";
  const grid = document.querySelector("#project-grid");
  const count = document.querySelector("#project-count");
  const empty = document.querySelector("#project-empty");
  const error = document.querySelector("#project-board-error");
  const boardView = document.querySelector("#project-board-view");
  const mapView = document.querySelector("#project-map-view");
  const mapMarkers = document.querySelector("#project-map-markers");
  const mapSummary = document.querySelector("#project-map-summary");
  const dialog = document.querySelector("#project-route-dialog");
  const routeContent = document.querySelector("#project-route-content");
  const controls = {
    search: document.querySelector("#project-search"),
    course: document.querySelector("#project-course"),
    interest: document.querySelector("#project-interest"),
    duration: document.querySelector("#project-duration"),
    difficulty: document.querySelector("#project-difficulty")
  };

  let payload;
  let projects = [];
  let nodeById = new Map();
  let filtered = [];
  let selectedProjectId = null;

  const escapeHtml = value => String(value ?? "").replace(/[&<>"]/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
  })[character]);

  const label = value => String(value ?? "").replaceAll("-", " ");

  function projectCard(project) {
    const tags = project.interests.map(interest => `<span>${escapeHtml(interest)}</span>`).join("");
    return `
      <article class="project-card" data-course="${escapeHtml(project.pathway)}" data-project-id="${escapeHtml(project.id)}">
        <div class="project-card-top">
          <span class="project-course">${escapeHtml(project.pathway.toUpperCase())}</span>
          <span class="project-type">${escapeHtml(label(project.project_type))}</span>
        </div>
        <div class="project-card-body">
          <h3>${escapeHtml(project.title)}</h3>
          <p class="project-card-summary">${escapeHtml(project.summary)}</p>
          <div class="project-meta">
            <span><strong>Time</strong><br>${escapeHtml(project.duration)}</span>
            <span><strong>Difficulty</strong><br>${escapeHtml(project.difficulty)}</span>
            <span><strong>Region</strong><br>${escapeHtml(project.region)}</span>
            <span><strong>Readiness</strong><br>${escapeHtml(project.readiness)}</span>
          </div>
          <div class="project-tags">${tags}</div>
          <div class="project-card-actions">
            <button type="button" data-route="${escapeHtml(project.id)}">See learning route</button>
            <button type="button" data-show-map="${escapeHtml(project.id)}">Show on map</button>
            <a href="${escapeHtml(project.href)}">Open project</a>
          </div>
        </div>
      </article>`;
  }

  function matches(project) {
    const search = controls.search.value.trim().toLowerCase();
    const searchable = [project.title, project.summary, project.region, ...project.interests].join(" ").toLowerCase();
    return (!search || searchable.includes(search))
      && (controls.course.value === "all" || project.pathway === controls.course.value)
      && (controls.interest.value === "all" || project.interests.some(value => value.toLowerCase() === controls.interest.value))
      && (controls.duration.value === "all" || project.duration_band === controls.duration.value)
      && (controls.difficulty.value === "all" || project.difficulty === controls.difficulty.value);
  }

  function render() {
    filtered = projects.filter(matches);
    grid.innerHTML = filtered.map(projectCard).join("");
    count.textContent = `${filtered.length} of ${projects.length} destinations shown`;
    empty.hidden = filtered.length !== 0;
    renderMap();
  }

  function mapMarker(project, index) {
    const map = project.map || {x: 50, y: 50};
    return `<button type="button" class="project-map-marker${selectedProjectId === project.id ? " is-selected" : ""}" data-map-project="${escapeHtml(project.id)}" data-course="${escapeHtml(project.pathway)}" style="left:${Number(map.x)}%;top:${Number(map.y)}%" aria-label="${escapeHtml(project.title)}">${index + 1}</button>`;
  }

  function renderMap() {
    if (filtered.length && !filtered.some(project => project.id === selectedProjectId)) {
      selectedProjectId = filtered[0].id;
    }
    if (!filtered.length) selectedProjectId = null;
    mapMarkers.innerHTML = filtered.map(mapMarker).join("");
    renderMapSummary();
  }

  function renderMapSummary() {
    const project = projects.find(item => item.id === selectedProjectId);
    if (!project) {
      mapSummary.innerHTML = "<p>No destinations match the current filters.</p>";
      return;
    }
    mapSummary.innerHTML = `
      <span class="project-course">${escapeHtml(project.pathway.toUpperCase())} · ${escapeHtml(project.region)}</span>
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.summary)}</p>
      <p><strong>${escapeHtml(project.duration)}</strong> · ${escapeHtml(project.difficulty)}</p>
      <div class="project-tags">${project.interests.map(item => `<span>${escapeHtml(item)}</span>`).join("")}</div>
      <button type="button" data-route="${escapeHtml(project.id)}">See learning route</button>
      <a href="${escapeHtml(project.href)}">Open project</a>`;
  }

  function collectRoute(project) {
    const ordered = [];
    const visited = new Set();
    function visit(id) {
      if (visited.has(id)) return;
      visited.add(id);
      const item = nodeById.get(id);
      if (!item) return;
      (item.requires || []).forEach(visit);
      ordered.push(item);
    }
    (project.requires || []).forEach(visit);
    return ordered;
  }

  function openRoute(projectId) {
    const project = projects.find(item => item.id === projectId);
    if (!project) return;
    const steps = collectRoute(project);
    const items = steps.map(step => {
      const notes = (step.notes || []).map(note => `<a href="${escapeHtml(note.href)}">Open notes</a>`).join("");
      return `<li><strong>${escapeHtml(step.title)}</strong><span>${escapeHtml(step.classroom)}</span>${notes}</li>`;
    }).join("");
    routeContent.innerHTML = `
      <p class="project-board-kicker">ROUTE TO DESTINATION</p>
      <h2>${escapeHtml(project.title)}</h2>
      <p class="project-route-intro">These are the foundations connected to this project. Use the notes to learn or review a step; Classroom assignments provide the evidence that it is complete.</p>
      <ol class="project-route-list">${items}<li><strong>${escapeHtml(project.title)}</strong><span>${escapeHtml(project.summary)}</span><a href="${escapeHtml(project.href)}">Open project</a></li></ol>`;
    dialog.showModal();
  }

  function switchView(view) {
    const showMap = view === "map";
    boardView.hidden = showMap;
    mapView.hidden = !showMap;
    document.querySelectorAll("[data-view]").forEach(button => {
      const active = button.dataset.view === view;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (showMap) renderMap();
  }

  root.addEventListener("click", event => {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton) openRoute(routeButton.dataset.route);

    const mapButton = event.target.closest("[data-show-map]");
    if (mapButton) {
      selectedProjectId = mapButton.dataset.showMap;
      switchView("map");
      mapView.scrollIntoView({behavior: "smooth", block: "start"});
    }

    const marker = event.target.closest("[data-map-project]");
    if (marker) {
      selectedProjectId = marker.dataset.mapProject;
      renderMap();
    }

    const viewButton = event.target.closest("[data-view]");
    if (viewButton) switchView(viewButton.dataset.view);
  });

  Object.values(controls).forEach(control => control.addEventListener("input", render));

  fetch(catalogueUrl)
    .then(response => {
      if (!response.ok) throw new Error(`Catalogue returned ${response.status}`);
      return response.json();
    })
    .then(data => {
      payload = data;
      projects = data.open_missions || [];
      nodeById = new Map((data.nodes || []).map(node => [node.id, node]));
      const interests = [...new Set(projects.flatMap(project => project.interests || []))]
        .sort((a, b) => a.localeCompare(b));
      controls.interest.insertAdjacentHTML("beforeend", interests.map(interest => `<option value="${escapeHtml(interest.toLowerCase())}">${escapeHtml(interest)}</option>`).join(""));
      selectedProjectId = projects[0]?.id || null;
      render();
    })
    .catch(() => {
      error.hidden = false;
      count.textContent = "Project catalogue unavailable";
    });
})();
