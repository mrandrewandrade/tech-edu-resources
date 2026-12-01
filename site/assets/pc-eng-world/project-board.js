(() => {
  "use strict";

  const root = document.querySelector("[data-project-board]");
  if (!root) return;

  const pathwayUrl = "../assets/pc-eng-world/classroom-learning-paths.json";
  const catalogueUrl = "../assets/missions/mission-catalog.json";
  const grid = document.querySelector("#project-grid");
  const count = document.querySelector("#project-count");
  const empty = document.querySelector("#project-empty");
  const error = document.querySelector("#project-board-error");
  const dialog = document.querySelector("#project-route-dialog");
  const routeContent = document.querySelector("#project-route-content");
  const controls = {
    search: document.querySelector("#project-search"),
    course: document.querySelector("#project-course"),
    role: document.querySelector("#project-role"),
    interest: document.querySelector("#project-interest"),
    availability: document.querySelector("#project-availability")
  };

  const roleLabels = {
    core: "Main mission",
    gateway: "Gateway",
    side_quest: "Side quest",
    terminal_project: "Portfolio project"
  };
  const effortLabels = {1: "1 class", 2: "2–3 classes", 3: "3–5 classes", 4: "5–7 classes", 5: "Extended project"};
  const defaultEvidence = [
    "final photograph or exported visual",
    "diagram, schematic, storyboard, or design drawing",
    "test, measurement, or feedback evidence",
    "one useful problem and the response to it",
    "short reflection and next step"
  ];

  let projects = [];
  let nodeById = new Map();

  const escapeHtml = value => String(value ?? "").replace(/[&<>"]/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
  })[character]);
  const sentenceCase = value => String(value ?? "").replaceAll("_", " ").replaceAll("-", " ");

  function normalizeClassroomMission(mission) {
    return {
      ...mission,
      mission_role: mission.mission_role || "terminal_project",
      role_label: roleLabels[mission.mission_role] || "Portfolio project",
      interests: mission.interests || [],
      duration: mission.duration || "Flexible",
      difficulty: mission.difficulty || "Open",
      readiness_label: mission.readiness || "See teacher",
      teacher_gate: false,
      featured: true,
      portfolio_evidence: mission.portfolio_evidence || defaultEvidence,
      route_source: "classroom"
    };
  }

  function normalizeCatalogueMission(mission) {
    const difficulty = mission.effort <= 2 ? "Beginner" : mission.effort === 3 ? "Intermediate" : "Advanced";
    const interests = [...new Set([mission.group, ...(mission.learns || [])])].filter(Boolean);
    return {
      ...mission,
      pathway: "tej",
      mission_role: mission.mission_role || "terminal_project",
      role_label: roleLabels[mission.mission_role] || "Portfolio project",
      interests,
      duration: effortLabels[mission.effort] || "Flexible",
      difficulty,
      readiness_label: mission.readiness_label || sentenceCase(mission.readiness),
      featured: Boolean(mission.pilot),
      requires: mission.prerequisites || [],
      portfolio_evidence: defaultEvidence,
      region: mission.group,
      route_source: "catalogue"
    };
  }

  function imageMarkup(project) {
    if (!project.image) {
      return `<div class="project-card-image project-card-image--pending"><span>Add the real build photograph when this mission is completed.</span></div>`;
    }
    return `<div class="project-card-image"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.image_alt || "Project visual")}" loading="lazy"></div>`;
  }

  function projectCard(project) {
    const tags = project.interests.slice(0, 5).map(interest => `<span>${escapeHtml(interest)}</span>`).join("");
    const gameHref = `pc-eng-pilot.html?mission=${encodeURIComponent(project.id)}`;
    return `
      <article class="project-card" data-course="${escapeHtml(project.pathway)}" data-role="${escapeHtml(project.mission_role)}" data-project-id="${escapeHtml(project.id)}">
        ${imageMarkup(project)}
        <div class="project-card-top">
          <span class="project-course">${escapeHtml(project.pathway.toUpperCase())}</span>
          <span class="project-type">${escapeHtml(project.role_label)}</span>
        </div>
        <div class="project-card-body">
          <h3>${escapeHtml(project.title)}</h3>
          <p class="project-card-summary">${escapeHtml(project.summary)}</p>
          <div class="project-meta">
            <span><strong>Time</strong><br>${escapeHtml(project.duration)}</span>
            <span><strong>Difficulty</strong><br>${escapeHtml(project.difficulty)}</span>
            <span><strong>Area</strong><br>${escapeHtml(project.region || "Open works")}</span>
            <span><strong>Availability</strong><br>${escapeHtml(project.readiness_label)}</span>
          </div>
          <p class="project-game-code"><strong>Mission code</strong> <code>${escapeHtml(project.game_code)}</code></p>
          <div class="project-tags">${tags}</div>
          <div class="project-card-actions">
            <button type="button" data-route="${escapeHtml(project.id)}">See learning route and evidence</button>
            <a class="project-play-link" href="${escapeHtml(gameHref)}">Play this route</a>
            <a href="${escapeHtml(project.href)}">Open mission</a>
          </div>
        </div>
      </article>`;
  }

  function matches(project) {
    const search = controls.search.value.trim().toLowerCase();
    const searchable = [project.title, project.summary, project.region, project.role_label, ...project.interests].join(" ").toLowerCase();
    const availability = controls.availability.value;
    return (!search || searchable.includes(search))
      && (controls.course.value === "all" || project.pathway === controls.course.value)
      && (controls.role.value === "all" || project.mission_role === controls.role.value)
      && (controls.interest.value === "all" || project.interests.some(value => value.toLowerCase() === controls.interest.value))
      && (availability === "all" || (availability === "featured" && project.featured) || (availability === "ready" && !project.teacher_gate));
  }

  function render() {
    const filtered = projects.filter(matches);
    grid.innerHTML = filtered.map(projectCard).join("");
    count.textContent = `${filtered.length} of ${projects.length} missions shown`;
    empty.hidden = filtered.length !== 0;
  }

  function collectRoute(project) {
    const ordered = [];
    const visited = new Set();
    function visit(id) {
      if (visited.has(id)) return;
      visited.add(id);
      const item = nodeById.get(id);
      if (!item) return;
      (item.requires || item.prerequisites || []).forEach(visit);
      ordered.push(item);
    }
    (project.requires || []).forEach(visit);
    return ordered;
  }

  function routeLink(item) {
    const notes = item.notes || [];
    if (notes.length) return notes.map(note => `<a href="${escapeHtml(note.href)}">Open notes</a>`).join("");
    if (item.href) return `<a href="${escapeHtml(item.href)}">Open mission</a>`;
    return "";
  }

  function openRoute(projectId) {
    const project = projects.find(item => item.id === projectId);
    if (!project) return;
    const steps = collectRoute(project);
    const items = steps.length ? steps.map(step => `
      <li>
        <span class="project-route-role">${escapeHtml(roleLabels[step.mission_role] || "Foundation")}</span>
        <strong>${escapeHtml(step.title)}</strong>
        <span>${escapeHtml(step.summary || step.classroom || "Complete this preparation before starting the project.")}</span>
        ${routeLink(step)}
      </li>`).join("") : `<li><strong>No formal prerequisite</strong><span>Check the mission page and confirm the required parts, tools, and safety limits with your teacher.</span></li>`;
    const evidence = (project.portfolio_evidence || defaultEvidence).map(item => `<li>${escapeHtml(item)}</li>`).join("");
    const gameHref = `pc-eng-pilot.html?mission=${encodeURIComponent(project.id)}`;
    routeContent.innerHTML = `
      <p class="project-board-kicker">${escapeHtml(project.role_label.toUpperCase())}</p>
      <h2>${escapeHtml(project.title)}</h2>
      <p class="project-route-code">Mission code <code>${escapeHtml(project.game_code)}</code></p>
      <p class="project-route-intro">Follow the preparation in order, complete the mission, then keep only the clearest evidence for your final portfolio.</p>
      <ol class="project-route-list">${items}<li class="project-route-destination"><span class="project-route-role">Mission</span><strong>${escapeHtml(project.title)}</strong><span>${escapeHtml(project.summary)}</span><a href="${escapeHtml(project.href)}">Open mission</a></li></ol>
      <section class="project-evidence-list"><h3>Evidence to collect while you work</h3><ul>${evidence}</ul></section>
      <p><a class="project-route-play" href="${escapeHtml(gameHref)}">Load this route in the playable world</a></p>`;
    dialog.showModal();
  }

  root.addEventListener("click", event => {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton) openRoute(routeButton.dataset.route);
  });
  Object.values(controls).forEach(control => control.addEventListener("input", render));

  Promise.all([
    fetch(pathwayUrl).then(response => {
      if (!response.ok) throw new Error(`Pathways returned ${response.status}`);
      return response.json();
    }),
    fetch(catalogueUrl).then(response => {
      if (!response.ok) throw new Error(`Catalogue returned ${response.status}`);
      return response.json();
    })
  ]).then(([pathwayData, catalogueData]) => {
    const tasProjects = (pathwayData.open_missions || [])
      .filter(mission => mission.pathway === "tas")
      .map(normalizeClassroomMission);
    const tejProjects = (catalogueData.missions || []).map(normalizeCatalogueMission);
    projects = [...tasProjects, ...tejProjects];

    const routeNodes = [...(pathwayData.nodes || []), ...tasProjects, ...tejProjects];
    nodeById = new Map(routeNodes.map(node => [node.id, node]));

    const interests = [...new Set(projects.flatMap(project => project.interests || []))]
      .sort((a, b) => a.localeCompare(b));
    controls.interest.insertAdjacentHTML("beforeend", interests.map(interest => `<option value="${escapeHtml(interest.toLowerCase())}">${escapeHtml(interest)}</option>`).join(""));
    render();
  }).catch(() => {
    error.hidden = false;
    count.textContent = "Mission catalogue unavailable";
  });
})();
