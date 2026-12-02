import { S as Spritesheet, P as Presets, R as RpgModule, C as Components, a as Control, b as RpgEvent, E as EventData, _ as _rpgjs_mobile_gui, c as _rpgjs_default_gui, d as _rpgjs_gamepad, e as entryPoint } from "./vendor-287540ec.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity)
      fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy)
      fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous")
      fetchOpts.credentials = "omit";
    else
      fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
const globalConfigClient = { "inputs": { "up": { "name": "up", "repeat": true, "bind": ["up", "w", "i"] }, "down": { "name": "down", "repeat": true, "bind": ["down", "s", "k"] }, "left": { "name": "left", "repeat": true, "bind": ["left", "a", "j"] }, "right": { "name": "right", "repeat": true, "bind": ["right", "d", "l"] }, "action": { "name": "action", "bind": ["space", "enter"] }, "back": { "name": "back", "bind": "escape" } }, "name": "PC ENG World", "gamepad": {} };
const globalConfigServer = { "startMap": "simplemap", "start": { "map": "simplemap", "graphic": "hero", "hitbox": [16, 16] }, "compilerOptions": { "build": { "pwaEnabled": true, "outputDir": "dist" } }, "vite": { "base": "./" }, "modulesRoot": "", "autostart": true, "inputs": { "up": { "name": "up", "repeat": true, "bind": ["up", "w", "i"] }, "down": { "name": "down", "repeat": true, "bind": ["down", "s", "k"] }, "left": { "name": "left", "repeat": true, "bind": ["left", "a", "j"] }, "right": { "name": "right", "repeat": true, "bind": ["right", "d", "l"] }, "action": { "name": "action", "bind": ["space", "enter"] }, "back": { "name": "back", "bind": "escape" } }, "name": "PC ENG World" };
const STORAGE_KEY = "technology-commons-pc-eng-skills-v1";
const PATHWAY_URL = "../classroom-learning-paths.json";
const CATALOGUE_URL = "../../missions/mission-catalog.json";
const GALLERY_BASE = "../../../learning-worlds/project-board.html";
let activeMission = null;
let activeRoute = [];
let transportActive = false;
function savedSkills() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function siteHref(href) {
  const base = new URL(GALLERY_BASE, window.location.href);
  return new URL(href, base).href;
}
function currentMissionValue() {
  var _a;
  return ((_a = new URLSearchParams(window.location.search).get("mission")) == null ? void 0 : _a.trim()) || "";
}
function setMissionUrl(missionId) {
  const update = (source) => {
    const url = new URL(source);
    if (missionId)
      url.searchParams.set("mission", missionId);
    else
      url.searchParams.delete("mission");
    return url.href;
  };
  try {
    if (window.parent && window.parent !== window) {
      window.parent.location.href = update(window.parent.location.href);
      return;
    }
  } catch {
  }
  window.location.href = update(window.location.href);
}
function collectRoute(mission, nodes) {
  const ordered = [];
  const visited = /* @__PURE__ */ new Set();
  const visit = (id) => {
    if (visited.has(id))
      return;
    visited.add(id);
    const node = nodes.get(id);
    if (!node)
      return;
    node.requires.forEach(visit);
    ordered.push(node);
  };
  mission.requires.forEach(visit);
  ordered.push(mission);
  return ordered;
}
async function loadMissionData() {
  const [pathwayResponse, catalogueResponse] = await Promise.all([fetch(PATHWAY_URL), fetch(CATALOGUE_URL)]);
  if (!pathwayResponse.ok || !catalogueResponse.ok) {
    throw new Error("Mission data could not be loaded");
  }
  const pathway = await pathwayResponse.json();
  const catalogue = await catalogueResponse.json();
  const pathwayNodes = (pathway.nodes || []).map((node) => {
    var _a, _b;
    return {
      id: String(node.id),
      title: String(node.title),
      summary: String(node.summary || ""),
      href: ((_b = (_a = node.notes) == null ? void 0 : _a[0]) == null ? void 0 : _b.href) ? siteHref(String(node.notes[0].href)) : "",
      requires: Array.isArray(node.requires) ? node.requires.map(String) : []
    };
  });
  const tasMissions = (pathway.open_missions || []).filter((mission) => mission.pathway === "tas").map((mission) => ({
    id: String(mission.id),
    title: String(mission.title),
    summary: String(mission.summary || ""),
    href: siteHref(String(mission.href)),
    requires: Array.isArray(mission.requires) ? mission.requires.map(String) : [],
    game_code: String(mission.game_code),
    pathway: "tas",
    region: String(mission.region || "foundry-district"),
    group: String(mission.group || "Design and fabrication")
  }));
  const tejMissions = (catalogue.missions || []).map((mission) => ({
    id: String(mission.id),
    title: String(mission.title),
    summary: String(mission.summary || ""),
    href: siteHref(String(mission.href)),
    requires: Array.isArray(mission.prerequisites) ? mission.prerequisites.map(String) : [],
    game_code: String(mission.game_code),
    pathway: "tej",
    region: String(mission.region || "signal-station"),
    group: String(mission.group || "Computer engineering"),
    diagram: mission.diagram ? siteHref(String(mission.diagram)) : "",
    diagram_alt: String(mission.diagram_alt || ""),
    diagram_caption: String(mission.diagram_caption || "")
  }));
  const missions = [...tasMissions, ...tejMissions];
  const nodes = /* @__PURE__ */ new Map();
  pathwayNodes.forEach((node) => nodes.set(node.id, node));
  missions.forEach((node) => nodes.set(node.id, node));
  const lookup = /* @__PURE__ */ new Map();
  missions.forEach((mission) => {
    lookup.set(mission.id.toLowerCase(), mission);
    lookup.set(mission.game_code.toLowerCase(), mission);
  });
  return {
    missions,
    nodes,
    lookup
  };
}
function renderRoute(route) {
  const list = document.querySelector("[data-route-steps]");
  if (!list)
    return;
  list.replaceChildren();
  const visible = route.slice(0, 12);
  visible.forEach((step, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${step.title}`;
    if (step.id === (activeMission == null ? void 0 : activeMission.id))
      item.classList.add("is-destination");
    list.append(item);
  });
  if (route.length > visible.length) {
    const item = document.createElement("li");
    item.textContent = `+ ${route.length - visible.length} earlier foundations`;
    list.prepend(item);
  }
}
function renderMissionMode(mission, route = []) {
  const mode = document.querySelector("[data-game-mode]");
  const code = document.querySelector("[data-mission-code]");
  const title = document.querySelector("[data-mission-title]");
  const link = document.querySelector("[data-active-mission-link]");
  const routePanel = document.querySelector("[data-mission-route]");
  const input = document.querySelector("[data-mission-code-input]");
  const transport = document.querySelector("[data-transport-call]");
  const visual = document.querySelector("[data-mission-visual]");
  const visualImage = document.querySelector("[data-mission-visual-image]");
  const visualCaption = document.querySelector("[data-mission-visual-caption]");
  if (mission) {
    if (mode)
      mode.textContent = "DIRECTED MISSION";
    if (code)
      code.textContent = mission.game_code;
    if (title)
      title.textContent = mission.title;
    if (link) {
      link.href = mission.href || "#";
      link.textContent = `Open ${mission.title}`;
    }
    if (routePanel)
      routePanel.hidden = false;
    if (visual && visualImage && mission.diagram) {
      visual.hidden = false;
      visualImage.src = mission.diagram;
      visualImage.alt = mission.diagram_alt || `${mission.title} concept diagram`;
      if (visualCaption)
        visualCaption.textContent = mission.diagram_caption || "Concept diagram. Check the mission page for exact values and connections.";
    } else if (visual) {
      visual.hidden = true;
    }
    if (input)
      input.value = mission.game_code;
    if (transport) {
      const destination = transportDestination();
      transport.hidden = false;
      transport.textContent = `Begin mission · shuttle to ${destination.label}`;
    }
    renderRoute(route);
    return;
  }
  if (mode)
    mode.textContent = "EXPLORE MODE";
  if (code)
    code.textContent = "NO CODE";
  if (title)
    title.textContent = "Find a mission guide";
  if (link) {
    link.href = "../../../learning-worlds/project-board.html";
    link.textContent = "Browse the Mission Gallery";
  }
  if (routePanel)
    routePanel.hidden = true;
  if (visual)
    visual.hidden = true;
  if (transport)
    transport.hidden = true;
}
function transportDestination(_mission) {
  return {
    id: "foundry",
    label: "Foundry"
  };
}
function beginMissionTransport(socket) {
  if (!activeMission || transportActive)
    return;
  transportActive = true;
  const destination = transportDestination();
  const overlay = document.querySelector("[data-transport-overlay]");
  const status = document.querySelector("[data-transport-status]");
  const destinationLabel = document.querySelector("[data-transport-destination]");
  const button = document.querySelector("[data-transport-call]");
  if (destinationLabel)
    destinationLabel.textContent = destination.label;
  if (status)
    status.textContent = "SHUTTLE INBOUND";
  if (button)
    button.disabled = true;
  if (overlay) {
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("is-active"));
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const boardingDelay = reducedMotion ? 180 : 1250;
  const departureDelay = reducedMotion ? 420 : 2450;
  const arrivalDelay = reducedMotion ? 650 : 3300;
  window.setTimeout(() => {
    if (status)
      status.textContent = "BOARDING";
  }, boardingDelay);
  window.setTimeout(() => {
    if (status)
      status.textContent = `EN ROUTE · ${destination.label.toUpperCase()}`;
  }, departureDelay);
  window.setTimeout(() => {
    socket.emit("pc-eng.transport-mission", {
      destination: destination.id,
      missionId: activeMission == null ? void 0 : activeMission.id
    });
    const objective = document.querySelector("[data-current-objective]");
    if (objective)
      objective.textContent = "talk to the Foundry Keeper";
  }, arrivalDelay);
  window.setTimeout(() => {
    overlay == null ? void 0 : overlay.classList.remove("is-active");
    if (overlay)
      overlay.hidden = true;
    if (button) {
      button.disabled = false;
      button.hidden = true;
    }
    const objective = document.querySelector("[data-current-objective]");
    if (objective)
      objective.textContent = "talk to the Foundry Keeper";
    transportActive = false;
  }, arrivalDelay + (reducedMotion ? 250 : 650));
}
function renderSkillState(skills, badges) {
  const skillCount = document.querySelector("[data-skill-count]");
  const badgeCount = document.querySelector("[data-badge-count]");
  const strip = document.querySelector("[data-skill-strip]");
  const objective = document.querySelector("[data-current-objective]");
  if (skillCount)
    skillCount.textContent = `${skills.length}/6`;
  if (badgeCount)
    badgeCount.textContent = `${badges.length}/2 badges`;
  if (strip) {
    strip.innerHTML = Array.from({
      length: 6
    }, (_, index) => `<i class="${index < skills.length ? "is-captured" : ""}" aria-hidden="true"></i>`).join("");
  }
  if (objective) {
    if (activeMission) {
      objective.textContent = "board the shuttle to the Foundry";
      return;
    }
    const nextObjectives = ["talk to 1 START", "find 2 MEASURE", "find 3 BUILD", "find 4 KVL + KCL", "find 5 LINUX", "find 6 PROJECT", activeMission ? `open ${activeMission.title}` : "chapter complete"];
    objective.textContent = nextObjectives[Math.min(skills.length, 6)];
  }
}
function selectionFor(mission, route) {
  return {
    id: mission.id,
    gameCode: mission.game_code,
    title: mission.title,
    summary: mission.summary || "",
    href: mission.href || "",
    routeTitles: route.map((step) => step.title)
  };
}
function configureControls(data, socket) {
  var _a, _b;
  const form = document.querySelector("[data-mission-loader]");
  const input = document.querySelector("[data-mission-code-input]");
  const error = document.querySelector("[data-code-error]");
  form == null ? void 0 : form.addEventListener("submit", (event) => {
    event.preventDefault();
    const requested = (input == null ? void 0 : input.value.trim().toLowerCase()) || "";
    const mission = data.lookup.get(requested);
    if (!mission) {
      if (error)
        error.textContent = "Code not found. Check the Mission Gallery and try again.";
      return;
    }
    if (error)
      error.textContent = "";
    setMissionUrl(mission.id);
  });
  (_a = document.querySelector("[data-explore-mode]")) == null ? void 0 : _a.addEventListener("click", (event) => {
    event.preventDefault();
    setMissionUrl(null);
  });
  (_b = document.querySelector("[data-transport-call]")) == null ? void 0 : _b.addEventListener("click", () => beginMissionTransport(socket));
}
async function configureMissionMode(socket) {
  try {
    const data = await loadMissionData();
    configureControls(data, socket);
    const requested = currentMissionValue().toLowerCase();
    activeMission = requested ? data.lookup.get(requested) || null : null;
    activeRoute = activeMission ? collectRoute(activeMission, data.nodes) : [];
    renderMissionMode(activeMission, activeRoute);
    socket.emit("pc-eng.set-active-mission", activeMission ? selectionFor(activeMission, activeRoute) : null);
    if (requested && !activeMission) {
      const error = document.querySelector("[data-code-error]");
      if (error)
        error.textContent = "That mission code is not in the current course catalogue. Explore mode is active.";
    }
  } catch {
    renderMissionMode(null);
    const error = document.querySelector("[data-code-error]");
    if (error)
      error.textContent = "Mission routes are unavailable. Explore mode still works.";
    socket.emit("pc-eng.set-active-mission", null);
  }
}
const client = {
  onConnected(engine, socket) {
    engine.renderer.transitionMode = 0;
    socket.on("pc-eng.request-skills", () => {
      socket.emit("pc-eng.restore-skills", savedSkills());
    });
    socket.on("pc-eng.skill-state", ({
      skills,
      badges
    }) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
      renderSkillState(skills, badges);
    });
    socket.on("pc-eng.open-mission", ({
      href
    }) => {
      const target = new URL(href, window.location.href).href;
      if (window.parent && window.parent !== window) {
        window.parent.location.href = target;
        return;
      }
      window.location.href = target;
    });
    socket.emit("pc-eng.restore-skills", savedSkills());
    void configureMissionMode(socket);
  }
};
var __defProp$b = Object.defineProperty;
var __getOwnPropDesc$b = Object.getOwnPropertyDescriptor;
var __decorateClass$b = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$b(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$b(target, key, result);
  return result;
};
const {
  RMSpritesheet
} = Presets;
let Characters = class {
};
Characters = __decorateClass$b([Spritesheet({
  ...RMSpritesheet(3, 4)
})], Characters);
var __defProp$a = Object.defineProperty;
var __getOwnPropDesc$a = Object.getOwnPropertyDescriptor;
var __decorateClass$a = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$a(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$a(target, key, result);
  return result;
};
Characters.images = {
  "female": "/main/spritesheets/characters/female.png",
  "hero": "/main/spritesheets/characters/hero.png"
};
Characters.prototype.width = 96;
Characters.prototype.height = 128;
let RpgClientModuleEngine = class {
};
RpgClientModuleEngine = __decorateClass$a([
  RpgModule({
    spritesheets: [Characters],
    sprite: {},
    engine: client,
    scenes: {},
    gui: [],
    sounds: []
  })
], RpgClientModuleEngine);
const _main_worlds_myworldworld = { "maps": [{ "fileName": "maps/simplemap.tmx", "height": 640, "width": 800, "x": 64, "y": -160 }, { "fileName": "maps/foundry.tmx", "height": 960, "width": 1696, "x": 928, "y": -160 }], "onlyShowAdjacentMaps": false, "type": "world", "basePath": "./main/worlds", "id": "./main/worlds/myworld.world" };
const SKILL_IDS = ["circuit-sight", "ohm-sense", "breadboard-bond", "loop-logic", "terminal-pulse", "systems-forge"];
function activeMissionSelection(player2) {
  const value = player2.getVariable("PC_ENG_ACTIVE_MISSION");
  if (!value || typeof value !== "object")
    return null;
  if (!value.id || !value.title || !value.href || !value.gameCode)
    return null;
  return {
    id: String(value.id),
    gameCode: String(value.gameCode),
    title: String(value.title),
    summary: String(value.summary || ""),
    href: String(value.href),
    routeTitles: Array.isArray(value.routeTitles) ? value.routeTitles.map(String) : []
  };
}
function capturedSkills(player2) {
  const value = player2.getVariable("PC_ENG_SKILLS");
  return Array.isArray(value) ? value.filter((id) => SKILL_IDS.includes(id)) : [];
}
function emitSkillState(player2) {
  const skills = capturedSkills(player2);
  const badges = [skills.includes("breadboard-bond") ? "Builder Badge" : null, skills.includes("systems-forge") ? "Systems Badge" : null].filter(Boolean);
  player2.emit("pc-eng.skill-state", {
    skills,
    badges
  });
}
function restoreSkillState(player2, value) {
  const skills = Array.isArray(value) ? value.filter((id) => typeof id === "string" && SKILL_IDS.includes(id)) : [];
  player2.setVariable("PC_ENG_SKILLS", [...new Set(skills)]);
  emitSkillState(player2);
}
function setMissionLabel(event, label) {
  event.setComponentsTop(Components.text(label), {
    width: 144
  });
}
async function offerMission(event, player2, mission) {
  const skills = capturedSkills(player2);
  const focus = activeMissionSelection(player2);
  if (mission.prerequisite && !skills.includes(mission.prerequisite)) {
    await player2.showText(`${mission.trainer}: This route is not safe yet. Meet the previous trainer and capture that skill first.`, {
      talkWith: event,
      fullWidth: true
    });
    return;
  }
  const seenKey = `PC_ENG_SEEN_${mission.id}`;
  if (!player2.getVariable(seenKey)) {
    await player2.showText(`${mission.trainer}: ${mission.story}`, {
      talkWith: event,
      fullWidth: true
    });
    player2.setVariable(seenKey, true);
  }
  const alreadyCaptured = skills.includes(mission.id);
  const choices = [...mission.missionHref || mission.mapId ? [{
    text: mission.destinationLabel || "Start mission path",
    value: "mission"
  }] : [], {
    text: "Open final assignment",
    value: "challenge"
  }, ...!alreadyCaptured ? [{
    text: `I finished it: capture ${mission.skillName}`,
    value: "capture"
  }] : [], {
    text: "Not yet",
    value: "stay"
  }];
  const status = alreadyCaptured ? `${mission.skillName} is already in your Skill Case. You may revisit the mission or challenge.` : `${mission.title}
${mission.summary}`;
  const focusedStatus = focus ? `ACTIVE ROUTE ${focus.gameCode}: ${focus.title}
${status}` : status;
  const choice = await player2.showChoices(focusedStatus, choices, {
    talkWith: event,
    fullWidth: true
  });
  if ((choice == null ? void 0 : choice.value) === "mission" && mission.mapId) {
    await player2.changeMap(mission.mapId);
    return;
  }
  if ((choice == null ? void 0 : choice.value) === "mission" && mission.missionHref) {
    player2.emit("pc-eng.open-mission", {
      href: mission.missionHref
    });
    return;
  }
  if ((choice == null ? void 0 : choice.value) === "challenge") {
    player2.emit("pc-eng.open-mission", {
      href: mission.href
    });
    return;
  }
  if ((choice == null ? void 0 : choice.value) !== "capture" || alreadyCaptured) {
    return;
  }
  const updated = [...skills, mission.id];
  player2.setVariable("PC_ENG_SKILLS", updated);
  emitSkillState(player2);
  player2.showNotification(`${mission.skillName} captured!`);
  if (mission.id === "breadboard-bond") {
    await player2.showText("Builder Badge earned. The eastern route is now open.", {
      fullWidth: true
    });
  } else if (mission.id === "systems-forge") {
    await player2.showText("Systems Badge earned. The first chapter is complete.", {
      fullWidth: true
    });
  } else {
    await player2.showText(`${mission.skillName} joined your Skill Case. Find the next numbered trainer.`, {
      fullWidth: true
    });
  }
}
const player = {
  onConnected(player2) {
    player2.name = "YOU";
    player2.setComponentsTop(Components.text("{name}"));
    player2.on("pc-eng.restore-skills", (skills) => restoreSkillState(player2, skills));
    player2.on("pc-eng.set-active-mission", (selection) => {
      player2.setVariable("PC_ENG_ACTIVE_MISSION", selection || null);
    });
    player2.on("pc-eng.transport-mission", async (request) => {
      if ((request == null ? void 0 : request.destination) === "foundry") {
        player2.setVariable("AFTER_INTRO", true);
        player2.removeGui("rpg-dialog");
        await player2.changeMap("foundry");
      }
    });
    player2.emit("pc-eng.request-skills");
  },
  onInput(player2, {
    input
  }) {
    if (input == Control.Back) {
      player2.callMainMenu();
    }
  },
  async onJoinMap(player2) {
    emitSkillState(player2);
    if (player2.getVariable("AFTER_INTRO")) {
      return;
    }
    await player2.showText("Talk to a numbered guide to accept a build. The guide opens one ordered path of basic skills, notes, and assignments. Move with arrows, WASD, or IJKL; talk with Enter, Space, or the A button.");
    player2.setVariable("AFTER_INTRO", true);
  }
};
var __defProp$9 = Object.defineProperty;
var __getOwnPropDesc$9 = Object.getOwnPropertyDescriptor;
var __decorateClass$9 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$9(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$9(target, key, result);
  return result;
};
let BreadboardGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "3 BUILD");
  }
  async onAction(player2) {
    await offerMission(this, player2, {
      id: "breadboard-bond",
      prerequisite: "ohm-sense",
      label: "3 BUILD",
      trainer: "Drew",
      title: "Build and Debug",
      story: "A fault has trapped the Workshop crew. Build the circuit, locate the bad connection, and bring the workbench back online.",
      summary: "Move from the diagram to a real circuit, test it, and repair one deliberate fault.",
      skillName: "Breadboard Bond",
      href: "../../../tej3-4/circuits/hands-on-circuit-stations.html",
      missionHref: "../../../learning-worlds/pc-eng-realms.html?mission=region-workshop"
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
BreadboardGuide = __decorateClass$9([EventData({
  name: "EV-BREADBOARD",
  hitbox: {
    width: 32,
    height: 16
  }
})], BreadboardGuide);
var __defProp$8 = Object.defineProperty;
var __getOwnPropDesc$8 = Object.getOwnPropertyDescriptor;
var __decorateClass$8 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$8(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$8(target, key, result);
  return result;
};
let CircuitsGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "4 KVL + KCL");
  }
  async onAction(player2) {
    await offerMission(this, player2, {
      id: "loop-logic",
      prerequisite: "breadboard-bond",
      label: "4 KVL + KCL",
      trainer: "Crüe",
      title: "Circuit Laws",
      story: "A relay storm is splitting current across the junctions. Balance every loop and node before the protection system trips.",
      summary: "Use voltage loops and current junctions to predict what the physical circuit should do.",
      skillName: "Loop Logic",
      href: "../../../tej3-4/circuits/kirchhoffs-laws.html",
      missionHref: "../../../learning-worlds/pc-eng-realms.html?mission=circuit-foundry"
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
CircuitsGuide = __decorateClass$8([EventData({
  name: "EV-CIRCUITS",
  hitbox: {
    width: 32,
    height: 16
  }
})], CircuitsGuide);
var __defProp$7 = Object.defineProperty;
var __getOwnPropDesc$7 = Object.getOwnPropertyDescriptor;
var __decorateClass$7 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$7(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$7(target, key, result);
  return result;
};
let FoundryBriefing = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    this.setComponentsTop(Components.text("MISSION CONSOLE"), {
      width: 176
    });
  }
  async onAction(player2) {
    const focus = activeMissionSelection(player2);
    const choice = await player2.showChoices(focus ? `Foundry Keeper: ${focus.title} is active. Start with the basic skills, then build and test the final stamp.` : "Foundry Keeper: Your main build is a working logo stamp. First make the logo, then prepare it, model the stamp, print it, and test the impression.", [{
      text: "Start the Stamp Forge path",
      value: "route"
    }, {
      text: "Not yet",
      value: "stay"
    }], {
      talkWith: this,
      fullWidth: true
    });
    const links = {
      route: "../../../learning-worlds/pc-eng-realms.html?mission=stamp-forge"
    };
    const href = (choice == null ? void 0 : choice.value) ? links[String(choice.value)] : void 0;
    if (href)
      player2.emit("pc-eng.open-mission", {
        href
      });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
FoundryBriefing = __decorateClass$7([EventData({
  name: "EV-FOUNDRY-BRIEFING",
  hitbox: {
    width: 48,
    height: 24
  }
})], FoundryBriefing);
var __defProp$6 = Object.defineProperty;
var __getOwnPropDesc$6 = Object.getOwnPropertyDescriptor;
var __decorateClass$6 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$6(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$6(target, key, result);
  return result;
};
let FoundryExit = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    this.setComponentsTop(Components.text("EXIT TO WORLD"), {
      width: 144
    });
  }
  async onAction(player2) {
    await player2.changeMap("simplemap");
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
FoundryExit = __decorateClass$6([EventData({
  name: "EV-FOUNDRY-EXIT",
  hitbox: {
    width: 48,
    height: 24
  }
})], FoundryExit);
var __defProp$5 = Object.defineProperty;
var __getOwnPropDesc$5 = Object.getOwnPropertyDescriptor;
var __decorateClass$5 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$5(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$5(target, key, result);
  return result;
};
let FoundryGate = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    this.setComponentsTop(Components.text("FOUNDRY DOOR"), {
      width: 152
    });
  }
  async onAction(player2) {
    const choice = await player2.showChoices("Foundry Keeper: Enter the Build Hall for mission briefings and commissioned projects?", [{
      text: "Enter the Foundry",
      value: "enter"
    }, {
      text: "Not yet",
      value: "stay"
    }], {
      talkWith: this,
      fullWidth: true
    });
    if ((choice == null ? void 0 : choice.value) === "enter")
      await player2.changeMap("foundry");
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
FoundryGate = __decorateClass$5([EventData({
  name: "EV-FOUNDRY-GATE",
  hitbox: {
    width: 48,
    height: 24
  }
})], FoundryGate);
var __defProp$4 = Object.defineProperty;
var __getOwnPropDesc$4 = Object.getOwnPropertyDescriptor;
var __decorateClass$4 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$4(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$4(target, key, result);
  return result;
};
let LinuxGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "5 LINUX");
  }
  async onAction(player2) {
    await offerMission(this, player2, {
      id: "terminal-pulse",
      prerequisite: "loop-logic",
      label: "5 LINUX",
      trainer: "Mr. A",
      title: "Linux Control Room",
      story: "Signal Station is locked behind a dead terminal. Recover the command line and restart the control process.",
      summary: "Use the terminal, run Python, and prepare to connect software to hardware.",
      skillName: "Terminal Pulse",
      href: "../../../tej3-4/linux-operating-systems/index.html",
      missionHref: "../../../learning-worlds/pc-eng-realms.html?mission=region-signal-station"
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
LinuxGuide = __decorateClass$4([EventData({
  name: "EV-LINUX",
  hitbox: {
    width: 32,
    height: 16
  }
})], LinuxGuide);
var __defProp$3 = Object.defineProperty;
var __getOwnPropDesc$3 = Object.getOwnPropertyDescriptor;
var __decorateClass$3 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$3(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$3(target, key, result);
  return result;
};
let MeasurementGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "2 MEASURE");
  }
  async onAction(player2) {
    await offerMission(this, player2, {
      id: "ohm-sense",
      prerequisite: "circuit-sight",
      label: "2 MEASURE",
      trainer: "Andraoid",
      title: "Measure Resistance",
      story: "The resistor archive is broadcasting false values. Use colour bands and a meter to identify the corrupted components.",
      summary: "Use the multimeter correctly, read resistor bands, and compare expected and measured values.",
      skillName: "Ohm Sense",
      href: "../../../tej3-4/02-basic-electronics/03-ohms-law.html",
      missionHref: "../../../learning-worlds/pc-eng-realms.html?mission=region-signal-station"
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
MeasurementGuide = __decorateClass$3([EventData({
  name: "EV-MEASURE",
  hitbox: {
    width: 32,
    height: 16
  }
})], MeasurementGuide);
var __defProp$2 = Object.defineProperty;
var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$2(target, key, result);
  return result;
};
let ProjectGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "6 PROJECT");
  }
  async onAction(player2) {
    const focus = activeMissionSelection(player2);
    const stampRoute = focus && ["tas-parametric-stamp", "tas-original-stamp", "stamp-forge"].includes(focus.id) ? "../../../learning-worlds/pc-eng-realms.html?mission=stamp-forge" : void 0;
    await offerMission(this, player2, {
      id: "systems-forge",
      ...focus ? {} : {
        prerequisite: "terminal-pulse"
      },
      label: "6 PROJECT",
      trainer: "The Foundry Keeper",
      title: focus ? `Open ${focus.title}` : "Choose a Project",
      story: focus ? `The Foundry has decoded mission ${focus.gameCode}. Follow the active route, complete ${focus.title}, and return with portfolio evidence.` : "The Foundry core is under attack. Combine your captured skills into one working system before the final shutdown.",
      summary: (focus == null ? void 0 : focus.summary) || "Combine circuits, a controller, sensors or outputs into something useful and document what you learned.",
      skillName: "Systems Forge",
      href: (focus == null ? void 0 : focus.href) || "../../../tej3-4/capstone/projects/student-choice-project.html",
      destinationLabel: stampRoute ? "Start the Stamp Forge path" : focus ? `Open ${focus.title}` : "Enter the Foundry",
      ...stampRoute ? {
        missionHref: stampRoute
      } : focus ? {} : {
        mapId: "foundry"
      }
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
ProjectGuide = __decorateClass$2([EventData({
  name: "EV-PROJECT",
  hitbox: {
    width: 32,
    height: 16
  }
})], ProjectGuide);
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$1(target, key, result);
  return result;
};
let TrailheadGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "1 START");
  }
  async onAction(player2) {
    await offerMission(this, player2, {
      id: "circuit-sight",
      label: "1 START",
      trainer: "Vale",
      title: "Start Here",
      story: "A surge erased the labels from the outer grid. Restore the basic circuit map before the signal spreads.",
      summary: "Learn the safety rules, the basic quantities, and how this world works.",
      skillName: "Circuit Sight",
      href: "../../../tej3-4/02-basic-electronics/index.html",
      missionHref: "../../../learning-worlds/pc-eng-realms.html?mission=region-trailhead"
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
TrailheadGuide = __decorateClass$1([EventData({
  name: "EV-TRAILHEAD",
  hitbox: {
    width: 32,
    height: 16
  }
})], TrailheadGuide);
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp(target, key, result);
  return result;
};
const _lastConnectedCb = player.onConnected;
player.onConnected = async (player2) => {
  if (_lastConnectedCb)
    await _lastConnectedCb(player2);
  if (!player2.server.module.customHookExists("server.player.onAuth")) {
    player2.setGraphic("hero");
    player2.setHitbox(16, 16);
    await player2.changeMap("simplemap");
  }
};
let RpgServerModuleEngine = class {
};
RpgServerModuleEngine = __decorateClass([
  RpgModule({
    player,
    events: [BreadboardGuide, CircuitsGuide, FoundryBriefing, FoundryExit, FoundryGate, LinuxGuide, MeasurementGuide, ProjectGuide, TrailheadGuide].map((val) => {
      if (!val) {
        throw new Error('Do you have "export default" in this file ? :  ./main/events/trailhead.ts');
      }
      return val;
    }),
    database: [].map((val) => {
      if (!val) {
        throw new Error('Do you have "export default" in this file ? :  ');
      }
      return val;
    }),
    maps: [],
    worldMaps: [_main_worlds_myworldworld]
  })
], RpgServerModuleEngine);
const _main = {
  client: RpgClientModuleEngine,
  server: RpgServerModuleEngine
};
const modules = [
  _main,
  _rpgjs_mobile_gui,
  _rpgjs_default_gui,
  _rpgjs_gamepad
];
document.addEventListener("DOMContentLoaded", async function() {
  window.RpgStandalone = await entryPoint(modules, {
    globalConfigClient,
    globalConfigServer,
    envs: {
      VITE_BUILT: 1,
      VITE_SERVER_URL: void 0,
      VITE_GAME_URL: void 0,
      VITE_RPG_TYPE: "rpg",
      VITE_ASSETS_PATH: "",
      VITE_REACT: true
    }
  }).start();
});
