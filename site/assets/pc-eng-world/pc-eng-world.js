(function () {
  "use strict";

  const root = document.querySelector("[data-pc-world]");
  if (!root) return;

  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const status = $("[data-world-status]");

  const state = {
    data: null,
    completed: {},
    achievements: [],
    selectedMissionId: null,
    selectedStep: 0,
  };

  function announce(message) {
    status.textContent = message;
  }

  function escapeText(value) {
    const span = document.createElement("span");
    span.textContent = String(value ?? "");
    return span.innerHTML;
  }

  function mission(id) {
    return state.data.missions.find((item) => item.id === id);
  }

  function completedSet(id) {
    if (!state.completed[id]) state.completed[id] = [];
    return new Set(state.completed[id]);
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(state.data.storage_key));
      state.completed = saved?.completed && typeof saved.completed === "object" ? saved.completed : {};
      state.achievements = Array.isArray(saved?.achievements) ? saved.achievements : [];
    } catch (_) {
      state.completed = {};
      state.achievements = [];
    }
  }

  function saveProgress() {
    localStorage.setItem(state.data.storage_key, JSON.stringify({
      completed: state.completed,
      achievements: state.achievements,
    }));
  }

  function showScreen(name) {
    $$("[data-screen]").forEach((screen) => {
      screen.hidden = screen.dataset.screen !== name;
    });
  }

  function progressFor(item) {
    const done = completedSet(item.id).size;
    return {done, total: item.steps.length, ratio: done / item.steps.length};
  }

  function constructionStage(item) {
    const {ratio} = progressFor(item);
    if (ratio === 0) return {id: "surveyed", label: "Site surveyed"};
    if (ratio < 0.35) return {id: "foundation", label: "Foundation laid"};
    if (ratio < 0.7) return {id: "framing", label: "Structure rising"};
    if (ratio < 1) return {id: "commissioning", label: "Commissioning"};
    return {id: "online", label: "ONLINE"};
  }

  function renderLandmarks() {
    const holder = $("[data-world-landmarks]");
    const fallbackSlots = [
      {x: 3, y: 43, width: 31, height: 45},
      {x: 64, y: 39, width: 35, height: 46},
      {x: 35, y: 12, width: 26, height: 30},
      {x: 36, y: 62, width: 25, height: 30},
    ];
    holder.innerHTML = state.data.missions.map((item, index) => `
      <button class="pc-landmark" type="button" data-mission-id="${escapeText(item.id)}" data-stage="surveyed">
        <span class="pc-landmark__flag">${escapeText(item.map?.flag || item.course.split("|")[0].trim())}</span>
        <strong>${escapeText(item.landmark)}</strong>
        <span data-landmark-state>Site surveyed</span>
        <span class="pc-landmark__meter"><i data-landmark-meter></i></span>
      </button>
    `).join("");
    $$('[data-mission-id]').forEach((button, index) => {
      const item = state.data.missions[index];
      const slot = {...fallbackSlots[index % fallbackSlots.length], ...(item.map || {})};
      button.style.left = `${Number(slot.x)}%`;
      button.style.top = `${Number(slot.y)}%`;
      button.style.width = `${Number(slot.width)}%`;
      button.style.height = `${Number(slot.height)}%`;
    });
  }

  function renderOverworld() {
    for (const item of state.data.missions) {
      const landmark = $(`[data-mission-id="${item.id}"]`);
      const progress = progressFor(item);
      const stage = constructionStage(item);
      landmark.dataset.stage = stage.id;
      landmark.querySelector("[data-landmark-state]").textContent = `${stage.label} · ${progress.done}/${progress.total}`;
      landmark.querySelector("[data-landmark-meter]").style.width = `${Math.round(progress.ratio * 100)}%`;
      landmark.setAttribute("aria-label", `${item.landmark}: ${stage.label}, ${progress.done} of ${progress.total} steps completed`);
    }

    const completedWorlds = state.data.missions.filter((item) => progressFor(item).ratio === 1).length;
    const portal = $("[data-world-portal]");
    portal.classList.toggle("is-revealed", completedWorlds > 0);
    portal.querySelector("strong").textContent = completedWorlds > 0 ? "New route detected" : "Next world";
    portal.querySelector("small").textContent = completedWorlds > 0
      ? "A completed project has revealed another edge of PC ENG World."
      : "Complete a project to reveal a new route.";

    $("[data-achievement-count]").textContent = state.achievements.length;
    $("[data-latest-achievement]").textContent = state.achievements.at(-1)?.title || "No accomplishments recorded yet.";
  }

  function inspectMission(id) {
    const item = mission(id);
    const progress = progressFor(item);
    const stage = constructionStage(item);
    state.selectedMissionId = id;
    $("[data-world-heading]").textContent = item.landmark;
    $("[data-world-summary]").textContent = `${item.summary} Current stage: ${stage.label}.`;
    $("[data-world-actions]").innerHTML = `
      <button type="button" data-enter-mission="${escapeText(item.id)}">Enter mission route</button>
      <span>${progress.done} of ${progress.total} steps complete</span>
    `;
    $("[data-enter-mission]").addEventListener("click", () => openMission(id));
    announce(`${item.landmark} selected. ${stage.label}.`);
  }

  function stepState(item, index) {
    const done = completedSet(item.id);
    if (done.has(item.steps[index].id)) return "complete";
    if (index === 0 || done.has(item.steps[index - 1].id)) return "current";
    return "locked";
  }

  function characterFor(item, index) {
    const characterId = item.characters[Math.min(index, item.characters.length - 1)];
    return state.data.characters[characterId];
  }

  function openMission(id) {
    const item = mission(id);
    state.selectedMissionId = id;
    const firstIncomplete = item.steps.findIndex((_, index) => stepState(item, index) === "current");
    state.selectedStep = firstIncomplete >= 0 ? firstIncomplete : item.steps.length - 1;
    showScreen("mission");
    renderMission();
    announce(`${item.title} opened. Step ${state.selectedStep + 1} selected.`);
  }

  function renderMission() {
    const item = mission(state.selectedMissionId);
    const progress = progressFor(item);
    const art = $("[data-mission-art]");
    if (item.art?.src) {
      $("[data-mission-art-image]").src = item.art.src;
      $("[data-mission-art-image]").alt = item.art.alt || `${item.landmark} mission graphic`;
      art.hidden = false;
    } else {
      art.hidden = true;
    }
    $("[data-mission-course]").textContent = item.course;
    $("[data-mission-title]").textContent = item.title;
    $("[data-mission-summary]").textContent = item.summary;
    $("[data-mission-fraction]").textContent = `${progress.done} / ${progress.total}`;

    let previousPhase = null;
    $("[data-step-route]").innerHTML = item.steps.map((step, index) => {
      const currentState = stepState(item, index);
      const phaseHeading = step.phase !== previousPhase
        ? `<li class="pc-route-phase"><span>${escapeText(step.phase)}</span></li>`
        : "";
      previousPhase = step.phase;
      return `
        ${phaseHeading}
        <li>
          <button type="button" data-step-index="${index}" data-state="${currentState}" ${currentState === "locked" ? "disabled" : ""} aria-current="${index === state.selectedStep ? "step" : "false"}">
            <span class="pc-step-number">${index + 1}</span>
            <span class="pc-step-copy">
              <small>${escapeText(step.classroom)}</small>
              <strong>${escapeText(step.title)}</strong>
              <span>${escapeText(step.description)}</span>
            </span>
            <span class="pc-step-state">${currentState === "complete" ? "Open again" : currentState === "current" ? "Open lesson" : "Locked"}</span>
          </button>
        </li>`;
    }).join("");

    $$("[data-step-index]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedStep = Number(button.dataset.stepIndex);
        window.location.assign(item.steps[state.selectedStep].href);
      });
    });
    renderComms();
  }

  function renderComms() {
    const item = mission(state.selectedMissionId);
    const step = item.steps[state.selectedStep];
    const currentState = stepState(item, state.selectedStep);
    const character = characterFor(item, state.selectedStep);
    $("[data-character-avatar]").textContent = character.avatar;
    $("[data-character-name]").textContent = character.name;
    $("[data-character-role]").textContent = character.role;
    $("[data-character-line]").textContent = character.line;

    const completeButton = currentState === "current"
      ? `<button type="button" data-complete-step>Simulate accomplishment</button>`
      : currentState === "complete"
        ? `<span class="pc-complete-label">Accomplishment recorded</span>`
        : `<span>Complete the previous step first.</span>`;

    $("[data-step-actions]").innerHTML = `
      <a href="${escapeText(step.href)}">Open lesson</a>
      ${completeButton}
    `;
    $("[data-complete-step]")?.addEventListener("click", completeSelectedStep);
  }

  function completeSelectedStep() {
    const item = mission(state.selectedMissionId);
    const step = item.steps[state.selectedStep];
    if (stepState(item, state.selectedStep) !== "current") return;
    const done = completedSet(item.id);
    done.add(step.id);
    state.completed[item.id] = [...done];
    state.achievements.push({
      id: `${item.id}-${step.id}`,
      title: step.title,
      world: item.landmark,
      detail: step.classroom,
    });
    saveProgress();
    renderOverworld();

    if (done.size === item.steps.length) {
      showCutscene(item);
      renderMission();
      return;
    }
    state.selectedStep += 1;
    renderMission();
    announce(`${step.title} recorded. Step ${state.selectedStep + 1} is now available.`);
  }

  function showCutscene(item) {
    const cutscene = $("[data-cutscene]");
    $("[data-cutscene-title]").textContent = `${item.landmark} online`;
    $("[data-cutscene-copy]").textContent = item.completion_line;
    $("[data-cutscene-reward]").textContent = `Achievement unlocked: ${item.achievement}`;
    cutscene.hidden = false;
    announce(`${item.title} completed. ${item.achievement} unlocked.`);
  }

  function renderAchievements() {
    const grid = $("[data-achievement-grid]");
    grid.innerHTML = state.achievements.length
      ? state.achievements.slice().reverse().map((item) => `
          <article>
            <span aria-hidden="true">◆</span>
            <div><strong>${escapeText(item.title)}</strong><small>${escapeText(item.world)} · ${escapeText(item.detail)}</small></div>
          </article>`).join("")
      : "<p>No accomplishments recorded. Enter a mission and complete the first available step.</p>";
  }

  function installControls() {
    $$("[data-mission-id]").forEach((button) => button.addEventListener("click", () => inspectMission(button.dataset.missionId)));
    $("[data-overworld-home]").addEventListener("click", () => {
      showScreen("overworld");
      renderOverworld();
      inspectMission(state.selectedMissionId || state.data.missions[0].id);
      announce("Returned to PC ENG World.");
    });
    $("[data-achievement-log]").addEventListener("click", () => {
      renderAchievements();
      showScreen("log");
      announce(`${state.achievements.length} accomplishments recorded in this browser.`);
    });
    $("[data-close-cutscene]").addEventListener("click", () => {
      $("[data-cutscene]").hidden = true;
      showScreen("overworld");
      renderOverworld();
      inspectMission(state.selectedMissionId || state.data.missions[0].id);
    });
    $("[data-reset-pilot]").addEventListener("click", () => {
      if (!window.confirm("Reset this browser-local pilot progress?")) return;
      state.completed = {};
      state.achievements = [];
      saveProgress();
      showScreen("overworld");
      renderOverworld();
      inspectMission(state.data.missions[0].id);
      announce("Pilot progress reset.");
    });
  }

  async function init() {
    try {
      const response = await fetch(root.dataset.manifest);
      if (!response.ok) throw new Error(`Manifest returned ${response.status}`);
      state.data = await response.json();
      loadProgress();
      renderLandmarks();
      installControls();
      renderOverworld();
      inspectMission(state.data.missions[0].id);
      root.classList.add("is-ready");
    } catch (error) {
      root.classList.add("has-error");
      announce("PC ENG World could not load. Use the normal course links instead.");
      console.error("PC ENG World pilot failed", error);
    }
  }

  init();
})();
