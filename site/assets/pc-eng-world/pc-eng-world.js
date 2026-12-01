(function () {
  "use strict";

  const root = document.querySelector("[data-pc-world]");
  if (!root) return;

  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const state = {
    data: null,
    mission: null,
    selected: 0,
    explored: {},
    achievements: [],
    worldGame: null,
    worldMarkers: new Map(),
  };

  function text(value) {
    const element = document.createElement("span");
    element.textContent = String(value ?? "");
    return element.innerHTML;
  }

  function say(message) { $("[data-world-status]").textContent = message; }
  function show(name) { $$('[data-screen]').forEach((element) => { element.hidden = element.dataset.screen !== name; }); }
  function mission(id) { return state.data.missions.find((item) => item.id === id); }
  function exploredSet(id) {
    if (!state.explored[id]) state.explored[id] = [];
    return new Set(state.explored[id]);
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(state.data.storage_key));
      state.explored = saved?.explored || {};
      state.achievements = saved?.achievements || [];
    } catch (_) {
      state.explored = {};
      state.achievements = [];
    }
  }

  function save() {
    localStorage.setItem(state.data.storage_key, JSON.stringify({
      explored: state.explored,
      achievements: state.achievements,
    }));
  }

  function progress(item) {
    const done = exploredSet(item.id).size;
    return {done, total: item.steps.length, ratio: item.steps.length ? done / item.steps.length : 0};
  }

  function stage(item) {
    const ratio = progress(item).ratio;
    return ratio === 1 ? "MASTERED" : ratio > 0 ? "IN PROGRESS" : "READY";
  }

  function openWorld() {
    const world = state.data.world;
    root.style.setProperty("--world-accent", world.colour);
    $("[data-overworld-title]").textContent = world.title;
    $("[data-overworld-summary]").textContent = world.summary;
    show("overworld");
    $("[data-phaser-stage]").setAttribute("aria-label", world.art.alt);
    renderRegions();
    ensureWorldGame();
    inspectRegion(world.regions[0].id);
    say(`${world.title} route directory opened.`);
  }

  function renderRegions() {
    const regions = state.data.world.regions;
    $("[data-region-menu]").innerHTML = regions.map((region) => {
      const item = mission(region.mission_id);
      const p = progress(item);
      return `<button type="button" data-region="${text(region.id)}" aria-label="${text(region.title)}, ${region.note_count} route steps">
        <strong>${text(region.title)}</strong> <small>${p.done}/${p.total}</small>
      </button>`;
    }).join("");
    $$('[data-region]').forEach((button) => button.addEventListener("click", () => inspectRegion(button.dataset.region)));
  }

  function ensureWorldGame() {
    const parent = $("[data-phaser-stage]");
    if (state.worldGame) {
      requestAnimationFrame(() => state.worldGame.scale.resize(parent.clientWidth, parent.clientHeight));
      return;
    }
    if (!window.Phaser) {
      parent.innerHTML = "<p>The interactive map could not load. Choose a route below.</p>";
      return;
    }

    class WorldScene extends Phaser.Scene {
      constructor() { super("PCENGOverworld"); }
      preload() { this.load.image("pc-overworld", state.data.world.art.src); }
      create() {
        this.background = this.add.image(0, 0, "pc-overworld").setOrigin(0.5);
        for (const region of state.data.world.regions) {
          const marker = this.add.circle(0, 0, 25, 0xe2a143).setStrokeStyle(4, 0xffe8a3);
          const label = this.add.text(0, 34, region.title, {
            fontFamily: "Arial, sans-serif",
            fontSize: "16px",
            color: "#fff3bd",
            backgroundColor: "#101923ed",
            padding: {x: 8, y: 5},
            align: "center",
          }).setOrigin(0.5, 0).setResolution(2);
          const group = this.add.container(0, 0, [marker, label]).setSize(142, 82)
            .setInteractive(new Phaser.Geom.Rectangle(-71, -32, 142, 82), Phaser.Geom.Rectangle.Contains);
          group.on("pointerdown", () => inspectRegion(region.id));
          group.on("pointerover", () => group.setScale(1.06));
          group.on("pointerout", () => group.setScale(1));
          state.worldMarkers.set(region.id, {group, marker, label, region});
        }
        this.scale.on("resize", this.layout, this);
        this.layout(this.scale.gameSize);
      }
      layout(gameSize) {
        const width = Number(gameSize.width);
        const height = Number(gameSize.height);
        const imageWidth = 1600;
        const imageHeight = 900;
        const scale = Math.min(width / imageWidth, height / imageHeight);
        const drawnWidth = imageWidth * scale;
        const drawnHeight = imageHeight * scale;
        const left = (width - drawnWidth) / 2;
        const top = (height - drawnHeight) / 2;
        this.background.setPosition(width / 2, height / 2).setDisplaySize(drawnWidth, drawnHeight);
        const compact = width < 650;
        for (const {group, label, region} of state.worldMarkers.values()) {
          group.setPosition(left + (Number(region.x) / 100) * drawnWidth, top + (Number(region.y) / 100) * drawnHeight);
          label.setVisible(!compact);
        }
      }
    }

    state.worldGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent,
      transparent: true,
      render: {antialias: true, roundPixels: true},
      scale: {mode: Phaser.Scale.RESIZE, width: parent.clientWidth, height: parent.clientHeight},
      scene: WorldScene,
    });
  }

  function inspectRegion(track) {
    const region = state.data.world.regions.find((item) => item.id === track);
    const item = mission(region.mission_id);
    state.mission = item;
    $$('[data-region]').forEach((button) => button.classList.toggle("is-selected", button.dataset.region === track));
    for (const [id, marker] of state.worldMarkers) {
      const active = id === track;
      marker.marker.setFillStyle(active ? 0xffe795 : 0xe2a143);
      marker.group.setScale(active ? 1.06 : 1);
    }
    $("[data-region-title]").textContent = region.title;
    $("[data-region-summary]").textContent = item.summary;
    $("[data-region-count]").textContent = item.steps.length;
    $("[data-region-status]").textContent = stage(item);
    const featured = state.data.missions.find((candidate) => candidate.featured && candidate.region_id === track);
    $("[data-region-actions]").innerHTML = `<button type="button" data-enter-route="${text(item.id)}">Open ${text(item.title)} route</button>${featured ? `<button class="pc-secondary" type="button" data-enter-route="${text(featured.id)}">Featured mission: ${text(featured.title)}</button>` : ""}`;
    $$('[data-enter-route]').forEach((button) => button.addEventListener("click", () => openMission(button.dataset.enterRoute)));
  }

  function openMission(id) {
    state.mission = mission(id);
    const done = exploredSet(id);
    const next = state.mission.steps.findIndex((step) => !done.has(step.id));
    state.selected = next >= 0 ? next : Math.max(0, state.mission.steps.length - 1);
    show("mission");
    renderMission();
    say(`${state.mission.title} mission brief opened.`);
  }

  function renderPrerequisites(item) {
    const requirements = item.brief?.prerequisites?.length
      ? item.brief.prerequisites
      : ["Review the mission brief and bring a real situation you can observe."];
    $("[data-prerequisite-list]").innerHTML = requirements.map((requirement) => {
      const entry = typeof requirement === "string" ? {label: requirement} : requirement;
      return `<li>${entry.href ? `<a href="${text(entry.href)}">${text(entry.label)}</a>` : text(entry.label)}</li>`;
    }).join("");
  }

  function renderResources(item) {
    const resources = [item.brief?.notes, item.brief?.assignment].filter(Boolean);
    if (!resources.length && item.steps.length) {
      resources.push({label: "Open route notes", detail: item.steps[0].title, href: item.steps[0].href});
    }
    $("[data-mission-resources]").innerHTML = resources.map((resource) => `<a href="${text(resource.href)}"><strong>${text(resource.label)}</strong><span>${text(resource.detail || "Open the real course page")}</span></a>`).join("");
  }

  function renderRoute(item) {
    const done = exploredSet(item.id);
    $("[data-route-list]").innerHTML = item.steps.map((step, index) => {
      const complete = done.has(step.id);
      const current = index === state.selected;
      const className = complete ? "is-complete" : current ? "is-current" : "is-future";
      const status = complete ? "COMPLETE" : current ? "CURRENT STEP" : "UP NEXT";
      return `<li><a class="pc-route-step ${className}" href="${text(step.href)}" ${current ? 'aria-current="step"' : ""}>
        <span class="pc-route-step-number">${complete ? "✓" : String(index + 1).padStart(2, "0")}</span>
        <span class="pc-route-step-copy"><strong>${text(step.title)}</strong><span>${text(step.phase)}</span></span>
        <span class="pc-route-step-state">${status}</span>
      </a></li>`;
    }).join("");
  }

  function renderMission() {
    const item = state.mission;
    const p = progress(item);
    const brief = item.brief || {};
    $("[data-mission-course]").textContent = `${item.course} // ${item.featured ? "FOUNDRY MISSION" : "ACTIVE ROUTE"}`;
    $("[data-mission-title]").textContent = item.title;
    $("[data-mission-landmark]").textContent = item.landmark || item.title;
    $("[data-mission-summary]").textContent = item.summary;
    $("[data-mission-problem]").textContent = brief.problem || item.summary;
    $("[data-mission-deliverable]").textContent = brief.deliverable || item.completion_line;
    $("[data-mission-fraction]").textContent = `${p.done} / ${p.total}`;
    $("[data-progress-label]").textContent = `${p.done} of ${p.total} steps complete`;
    $("[data-progress-bar]").style.width = `${Math.round(p.ratio * 100)}%`;
    renderPrerequisites(item);
    renderResources(item);
    renderRoute(item);
    selectStep(state.selected);
  }

  function selectStep(index) {
    state.selected = index;
    const item = state.mission;
    const step = item.steps[index];
    if (!step) return;
    $("[data-current-number]").textContent = String(index + 1).padStart(2, "0");
    $("[data-step-title]").textContent = step.title;
    $("[data-step-description]").textContent = step.description;
    $("[data-step-source]").textContent = step.phase;
    const done = exploredSet(item.id).has(step.id);
    const stepNumber = String(index + 1).padStart(2, "0");
    $("[data-step-actions]").innerHTML = `<a href="${text(step.href)}">Continue mission: open step ${stepNumber} notes</a><button type="button" data-mark-explored ${done ? "disabled" : ""}>${done ? "Step complete ✓" : "Mark step complete"}</button>`;
    $("[data-mark-explored]")?.addEventListener("click", markExplored);
  }

  function markExplored() {
    const item = state.mission;
    const step = item.steps[state.selected];
    const done = exploredSet(item.id);
    if (done.has(step.id)) return;
    done.add(step.id);
    state.explored[item.id] = [...done];
    state.achievements.push({title: step.title, world: item.title});
    save();
    const next = item.steps.findIndex((candidate) => !done.has(candidate.id));
    state.selected = next >= 0 ? next : state.selected;
    $("[data-achievement-count]").textContent = state.achievements.length;
    renderMission();
    say(`${step.title} added to the field record.`);
  }

  function renderLog() {
    $("[data-achievement-grid]").innerHTML = state.achievements.length
      ? state.achievements.slice().reverse().map((achievement) => `<article><div><strong>${text(achievement.title)}</strong><small>${text(achievement.world)}</small></div></article>`).join("")
      : "<p>No completed mission steps yet. Open a route and begin with its highlighted action.</p>";
  }

  function install() {
    $("[data-overworld-home]").addEventListener("click", openWorld);
    $("[data-achievement-log]").addEventListener("click", () => { renderLog(); show("log"); });
    $("[data-reset-pilot]").addEventListener("click", () => {
      if (!confirm("Reset browser-local mission progress?")) return;
      state.explored = {};
      state.achievements = [];
      save();
      renderLog();
      $("[data-achievement-count]").textContent = "0";
    });
  }

  async function init() {
    try {
      const response = await fetch(root.dataset.manifest);
      if (!response.ok) throw new Error(response.status);
      state.data = await response.json();
      load();
      install();
      $("[data-achievement-count]").textContent = state.achievements.length;
      const requestedMission = new URLSearchParams(window.location.search).get("mission");
      if (requestedMission && mission(requestedMission)) openMission(requestedMission);
      else openWorld();
      root.classList.add("is-ready");
    } catch (error) {
      root.classList.add("has-error");
      say("The mission route could not load. Use the normal course navigation.");
      console.error(error);
    }
  }

  init();
})();
