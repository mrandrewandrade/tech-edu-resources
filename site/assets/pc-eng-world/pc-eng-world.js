(function () {
  "use strict";
  const root = document.querySelector("[data-pc-world]");
  if (!root) return;
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const state = {data: null, mission: null, page: 0, selected: 0, explored: {}, achievements: [], worldGame: null, worldMarkers: new Map()};
  const PAGE_SIZE = 8;
  const routeSlots = [
    [9, 78], [22, 61], [35, 73], [47, 50], [60, 60], [70, 35], [82, 46], [91, 20]
  ];

  function text(value) { const el = document.createElement("span"); el.textContent = String(value ?? ""); return el.innerHTML; }
  function say(message) { $("[data-world-status]").textContent = message; }
  function show(name) { $$('[data-screen]').forEach((el) => { el.hidden = el.dataset.screen !== name; }); }
  function mission(id) { return state.data.missions.find((item) => item.id === id); }
  function exploredSet(id) { if (!state.explored[id]) state.explored[id] = []; return new Set(state.explored[id]); }
  function load() {
    try { const saved = JSON.parse(localStorage.getItem(state.data.storage_key)); state.explored = saved?.explored || {}; state.achievements = saved?.achievements || []; }
    catch (_) { state.explored = {}; state.achievements = []; }
  }
  function save() { localStorage.setItem(state.data.storage_key, JSON.stringify({explored: state.explored, achievements: state.achievements})); }
  function progress(item) { const done = exploredSet(item.id).size; return {done, total: item.steps.length, ratio: item.steps.length ? done / item.steps.length : 0}; }
  function stage(item) { const ratio = progress(item).ratio; return ratio === 1 ? "MASTERED" : ratio > .5 ? "IN PROGRESS" : ratio > 0 ? "DISCOVERED" : "UNEXPLORED"; }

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
    say(`${world.title} opened. ${world.regions.length} regions available.`);
  }

  function renderRegions() {
    const regions = state.data.world.regions;
    $("[data-region-menu]").innerHTML = regions.map((region) => {
      const item = mission(region.mission_id); const p = progress(item);
      return `<button type="button" data-region="${text(region.id)}" aria-label="${text(region.title)}, ${region.note_count} notes">
        <span aria-hidden="true">${text(region.symbol || "◆")}</span><strong>${text(region.title)}</strong><small>${p.done}/${p.total}</small></button>`;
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
      parent.innerHTML = "<p>The interactive map engine could not load. Choose a region below.</p>";
      return;
    }

    class WorldScene extends Phaser.Scene {
      constructor() { super("PCENGOverworld"); }
      preload() { this.load.image("pc-overworld", state.data.world.art.src); }
      create() {
        this.background = this.add.image(0, 0, "pc-overworld").setOrigin(0.5);
        for (const region of state.data.world.regions) {
          const marker = this.add.circle(0, 0, 25, 0xf0a44b).setStrokeStyle(4, 0xfff0b0);
          const symbol = this.add.text(0, 0, region.symbol || "◆", {fontFamily: "Georgia, serif", fontSize: "22px", color: "#111b2b", fontStyle: "bold"}).setOrigin(0.5);
          const label = this.add.text(0, 34, region.title, {fontFamily: "Arial, sans-serif", fontSize: "15px", color: "#fff3bd", backgroundColor: "#101923e8", padding: {x: 8, y: 5}, align: "center"}).setOrigin(0.5, 0).setResolution(2);
          const group = this.add.container(0, 0, [marker, symbol, label]).setSize(132, 82).setInteractive(new Phaser.Geom.Rectangle(-66, -32, 132, 82), Phaser.Geom.Rectangle.Contains);
          group.on("pointerdown", () => inspectRegion(region.id));
          group.on("pointerover", () => group.setScale(1.08));
          group.on("pointerout", () => group.setScale(1));
          state.worldMarkers.set(region.id, {group, marker, label, region});
        }
        this.scale.on("resize", this.layout, this);
        this.layout(this.scale.gameSize);
      }
      layout(gameSize) {
        const width = Number(gameSize.width); const height = Number(gameSize.height);
        const imageWidth = 1600; const imageHeight = 900;
        const scale = Math.min(width / imageWidth, height / imageHeight);
        const drawnWidth = imageWidth * scale; const drawnHeight = imageHeight * scale;
        const left = (width - drawnWidth) / 2; const top = (height - drawnHeight) / 2;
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
    const item = mission(region.mission_id); state.mission = item;
    $$('[data-region]').forEach((button) => button.classList.toggle("is-selected", button.dataset.region === track));
    for (const [id, marker] of state.worldMarkers) {
      const active = id === track;
      marker.marker.setFillStyle(active ? 0xffe795 : 0xf0a44b);
      marker.group.setScale(active ? 1.08 : 1);
    }
    $("[data-region-title]").textContent = region.title;
    $("[data-region-summary]").textContent = item.summary;
    $("[data-region-count]").textContent = item.steps.length;
    $("[data-region-status]").textContent = stage(item);
    const featured = state.data.missions.find((m) => m.featured && m.region_id === track);
    $("[data-region-actions]").innerHTML = `<button type="button" data-enter-route="${text(item.id)}">Enter region</button>${featured ? `<button class="pc-secondary" type="button" data-enter-route="${text(featured.id)}">Featured project: ${text(featured.title)}</button>` : ""}`;
    $$('[data-enter-route]').forEach((button) => button.addEventListener("click", () => openMission(button.dataset.enterRoute)));
  }

  function openMission(id) {
    state.mission = mission(id); state.page = 0; state.selected = 0;
    show("mission"); renderMission(); say(`${state.mission.title} route opened.`);
  }

  function renderMission() {
    const item = state.mission; const p = progress(item); const maxPage = Math.max(0, Math.ceil(item.steps.length / PAGE_SIZE) - 1);
    state.page = Math.min(state.page, maxPage);
    const start = state.page * PAGE_SIZE; const visible = item.steps.slice(start, start + PAGE_SIZE);
    $("[data-mission-course]").textContent = `${item.course} · ${item.featured ? "FEATURED PROJECT" : "REGION ROUTE"}`;
    $("[data-mission-title]").textContent = item.title;
    $("[data-mission-fraction]").textContent = `${p.done} / ${p.total}`;
    const image = $("[data-mission-art-image]"); const fallback = $("[data-inner-fallback]");
    if (item.art?.src) { image.src = item.art.src; image.alt = item.art.alt || item.title; image.hidden = false; fallback.hidden = true; }
    else { image.hidden = true; fallback.hidden = false; }
    const coordinates = visible.map((_, index) => routeSlots[index]);
    $("[data-inner-path]").setAttribute("d", coordinates.length ? `M ${coordinates.map(([x,y]) => `${x*10},${y*6.1}`).join(" L ")}` : "");
    $("[data-route-nodes]").innerHTML = visible.map((step, index) => {
      const absolute = start + index; const [x, y] = routeSlots[index]; const done = exploredSet(item.id).has(step.id);
      return `<button class="pc-route-node" type="button" data-step="${absolute}" data-done="${done}" style="--x:${x};--y:${y}" aria-label="Step ${absolute + 1}: ${text(step.title)}"><span>${done ? "✓" : absolute + 1}</span><strong>${text(step.title)}</strong></button>`;
    }).join("");
    $$('[data-step]').forEach((button) => button.addEventListener("click", () => selectStep(Number(button.dataset.step))));
    $("[data-route-previous]").disabled = state.page === 0;
    $("[data-route-next]").disabled = state.page === maxPage;
    $("[data-route-chapter]").textContent = `Route section ${state.page + 1} of ${maxPage + 1}`;
    selectStep(Math.min(start, item.steps.length - 1));
  }

  function selectStep(index) {
    state.selected = index; const item = state.mission; const step = item.steps[index]; if (!step) return;
    $$('[data-step]').forEach((button) => button.classList.toggle("is-selected", Number(button.dataset.step) === index));
    $("[data-step-title]").textContent = `${index + 1}. ${step.title}`;
    $("[data-step-description]").textContent = step.description;
    $("[data-step-source]").textContent = step.phase;
    const done = exploredSet(item.id).has(step.id);
    $("[data-step-actions]").innerHTML = `<a href="${text(step.href)}">Open lesson</a><button type="button" data-mark-explored ${done ? "disabled" : ""}>${done ? "Explored ✓" : "Mark explored"}</button>`;
    $("[data-mark-explored]")?.addEventListener("click", markExplored);
  }

  function markExplored() {
    const item = state.mission; const step = item.steps[state.selected]; const done = exploredSet(item.id);
    if (done.has(step.id)) return; done.add(step.id); state.explored[item.id] = [...done];
    state.achievements.push({title: step.title, world: item.title}); save();
    $("[data-achievement-count]").textContent = state.achievements.length; renderMission(); say(`${step.title} added to the field record.`);
  }

  function renderLog() {
    $("[data-achievement-grid]").innerHTML = state.achievements.length ? state.achievements.slice().reverse().map((a) => `<article><span>◆</span><div><strong>${text(a.title)}</strong><small>${text(a.world)}</small></div></article>`).join("") : "<p>No explored notes yet. Choose a world and begin a route.</p>";
  }

  function install() {
    $("[data-overworld-home]").addEventListener("click", openWorld);
    $("[data-back-to-world]").addEventListener("click", openWorld);
    $("[data-achievement-log]").addEventListener("click", () => { renderLog(); show("log"); });
    $("[data-route-previous]").addEventListener("click", () => { state.page--; renderMission(); });
    $("[data-route-next]").addEventListener("click", () => { state.page++; renderMission(); });
    $("[data-reset-pilot]").addEventListener("click", () => { if (!confirm("Reset browser-local exploration?")) return; state.explored = {}; state.achievements = []; save(); renderLog(); $("[data-achievement-count]").textContent = "0"; });
  }

  async function init() {
    try {
      const response = await fetch(root.dataset.manifest); if (!response.ok) throw new Error(response.status);
      state.data = await response.json(); load(); install(); $("[data-achievement-count]").textContent = state.achievements.length;
      const requestedMission = new URLSearchParams(window.location.search).get("mission");
      if (requestedMission && mission(requestedMission)) openMission(requestedMission);
      else openWorld();
      root.classList.add("is-ready");
    } catch (error) { root.classList.add("has-error"); say("The game map could not load. Use the normal course navigation."); console.error(error); }
  }
  init();
})();
