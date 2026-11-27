(function () {
  "use strict";
  const root = document.querySelector("[data-pc-world]");
  if (!root) return;
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const state = {data: null, course: null, mission: null, page: 0, selected: 0, explored: {}, achievements: []};
  const PAGE_SIZE = 8;
  const routeSlots = [
    [9, 78], [22, 61], [35, 73], [47, 50], [60, 60], [70, 35], [82, 46], [91, 20]
  ];

  function text(value) { const el = document.createElement("span"); el.textContent = String(value ?? ""); return el.innerHTML; }
  function say(message) { $("[data-world-status]").textContent = message; }
  function show(name) { $$('[data-screen]').forEach((el) => { el.hidden = el.dataset.screen !== name; }); }
  function mission(id) { return state.data.missions.find((item) => item.id === id); }
  function course(id) { return state.data.courses.find((item) => item.id === id); }
  function exploredSet(id) { if (!state.explored[id]) state.explored[id] = []; return new Set(state.explored[id]); }
  function load() {
    try { const saved = JSON.parse(localStorage.getItem(state.data.storage_key)); state.explored = saved?.explored || {}; state.achievements = saved?.achievements || []; }
    catch (_) { state.explored = {}; state.achievements = []; }
  }
  function save() { localStorage.setItem(state.data.storage_key, JSON.stringify({explored: state.explored, achievements: state.achievements})); }
  function progress(item) { const done = exploredSet(item.id).size; return {done, total: item.steps.length, ratio: item.steps.length ? done / item.steps.length : 0}; }
  function stage(item) { const ratio = progress(item).ratio; return ratio === 1 ? "MASTERED" : ratio > .5 ? "IN PROGRESS" : ratio > 0 ? "DISCOVERED" : "UNEXPLORED"; }

  function renderCourseTabs() {
    $("[data-course-tabs]").innerHTML = state.data.courses.map((item) =>
      `<button type="button" data-course="${text(item.id)}" aria-pressed="${item.id === state.course.id}"><b>${text(item.short)}</b><span>${text(item.title)}</span></button>`
    ).join("");
    $$('[data-course]').forEach((button) => button.addEventListener("click", () => selectCourse(button.dataset.course)));
  }

  function selectCourse(id) {
    state.course = course(id);
    root.style.setProperty("--world-accent", state.course.colour);
    $("[data-overworld-title]").textContent = state.course.title;
    $("[data-overworld-summary]").textContent = state.course.summary;
    renderCourseTabs();
    renderRegions();
    inspectRegion(state.course.regions[0].track);
    show("overworld");
    say(`${state.course.title} opened. ${state.course.regions.length} regions available.`);
  }

  function renderRegions() {
    const regions = state.course.regions;
    const points = regions.map((r) => `${r.x * 10},${r.y * 5.6}`);
    $("[data-overworld-path]").setAttribute("d", points.length ? `M ${points.join(" L ")}` : "");
    $("[data-region-landmarks]").innerHTML = regions.map((region, index) => {
      const item = mission(region.mission_id); const p = progress(item);
      return `<button class="pc-region" type="button" data-region="${text(region.track)}" style="--x:${region.x};--y:${region.y}" aria-label="${text(region.title)}, ${region.note_count} notes">
        <span class="pc-region__marker">${index + 1}</span><strong>${text(region.title)}</strong><small>${p.done}/${p.total}</small></button>`;
    }).join("");
    $$('[data-region]').forEach((button) => button.addEventListener("click", () => inspectRegion(button.dataset.region)));
  }

  function inspectRegion(track) {
    const region = state.course.regions.find((item) => item.track === track);
    const item = mission(region.mission_id); state.mission = item;
    $$('[data-region]').forEach((button) => button.classList.toggle("is-selected", button.dataset.region === track));
    $("[data-region-title]").textContent = region.title;
    $("[data-region-summary]").textContent = item.summary;
    $("[data-region-count]").textContent = item.steps.length;
    $("[data-region-status]").textContent = stage(item);
    const featured = state.data.missions.find((m) => m.featured && m.course_id === state.course.id && m.region_id === track);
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
    $("[data-overworld-home]").addEventListener("click", () => selectCourse(state.course.id));
    $("[data-back-to-world]").addEventListener("click", () => selectCourse(state.course.id));
    $("[data-achievement-log]").addEventListener("click", () => { renderLog(); show("log"); });
    $("[data-route-previous]").addEventListener("click", () => { state.page--; renderMission(); });
    $("[data-route-next]").addEventListener("click", () => { state.page++; renderMission(); });
    $("[data-reset-pilot]").addEventListener("click", () => { if (!confirm("Reset browser-local exploration?")) return; state.explored = {}; state.achievements = []; save(); renderLog(); $("[data-achievement-count]").textContent = "0"; });
  }

  async function init() {
    try {
      const response = await fetch(root.dataset.manifest); if (!response.ok) throw new Error(response.status);
      state.data = await response.json(); load(); install(); $("[data-achievement-count]").textContent = state.achievements.length;
      selectCourse(state.data.courses[0].id); root.classList.add("is-ready");
    } catch (error) { root.classList.add("has-error"); say("The game map could not load. Use the normal course navigation."); console.error(error); }
  }
  init();
})();
