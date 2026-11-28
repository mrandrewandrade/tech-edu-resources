import { S as Spritesheet, P as Presets, R as RpgModule, C as Components, a as Control, b as RpgEvent, E as EventData, _ as _rpgjs_mobile_gui, c as _rpgjs_default_gui, d as _rpgjs_gamepad, e as entryPoint } from "./vendor-b781eb8a.js";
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
const globalConfigClient = { "inputs": { "up": { "name": "up", "repeat": true, "bind": ["up", "w"] }, "down": { "name": "down", "repeat": true, "bind": ["down", "s"] }, "left": { "name": "left", "repeat": true, "bind": ["left", "a"] }, "right": { "name": "right", "repeat": true, "bind": ["right", "d"] }, "action": { "name": "action", "bind": ["space", "enter"] }, "back": { "name": "back", "bind": "escape" } }, "name": "PC ENG World", "gamepad": {} };
const globalConfigServer = { "startMap": "simplemap", "start": { "map": "simplemap", "graphic": "hero", "hitbox": [16, 16] }, "compilerOptions": { "build": { "pwaEnabled": true, "outputDir": "dist" } }, "vite": { "base": "./" }, "modulesRoot": "", "autostart": true, "inputs": { "up": { "name": "up", "repeat": true, "bind": ["up", "w"] }, "down": { "name": "down", "repeat": true, "bind": ["down", "s"] }, "left": { "name": "left", "repeat": true, "bind": ["left", "a"] }, "right": { "name": "right", "repeat": true, "bind": ["right", "d"] }, "action": { "name": "action", "bind": ["space", "enter"] }, "back": { "name": "back", "bind": "escape" } }, "name": "PC ENG World" };
const STORAGE_KEY = "technology-commons-pc-eng-skills-v1";
function savedSkills() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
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
    const nextObjectives = ["find 1 START", "find 2 MEASURE", "find 3 BUILD", "find 4 KVL + KCL", "find 5 LINUX", "find 6 PROJECT", "chapter complete"];
    objective.textContent = nextObjectives[Math.min(skills.length, 6)];
  }
}
const client = {
  onConnected(_engine, socket) {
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
    text: mission.destinationLabel || "Open mission route",
    value: "mission"
  }] : [], {
    text: "Open the real-world challenge",
    value: "challenge"
  }, ...!alreadyCaptured ? [{
    text: `I finished it — capture ${mission.skillName}`,
    value: "capture"
  }] : [], {
    text: "Keep exploring",
    value: "stay"
  }];
  const status = alreadyCaptured ? `${mission.skillName} is already in your Skill Case. You may revisit the mission or challenge.` : `${mission.title}
${mission.summary}`;
  const choice = await player2.showChoices(status, choices, {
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
    await player2.showText("The PC ENG grid is failing. Six technical skills were scattered across the outer world.");
    await player2.showText("Follow the numbered trainers. Open their mission routes, complete the real challenge, capture each skill, and earn both badges.");
    await player2.showText("Your first objective is 1 START. Move with WASD or the arrow keys. On a phone, use the joystick and A button.");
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
    const choice = await player2.showChoices("Foundry Keeper: The forge turns real course work into missions. Operation Lasting Impression is ready.", [{
      text: "Watch the mission briefing",
      value: "briefing"
    }, {
      text: "Open the Stamp assignment",
      value: "assignment"
    }, {
      text: "View the mission route",
      value: "route"
    }, {
      text: "Keep exploring the Foundry",
      value: "stay"
    }], {
      talkWith: this,
      fullWidth: true
    });
    const links = {
      briefing: "../../../learning-worlds/foundry.html?mission=stamp-forge",
      assignment: "../../../design-fabrication/04-3d-printing/logo-stamp-mission.html",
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
    await offerMission(this, player2, {
      id: "systems-forge",
      prerequisite: "terminal-pulse",
      label: "6 PROJECT",
      trainer: "The Foundry Keeper",
      title: "Choose a Project",
      story: "The Foundry core is under attack. Combine your captured skills into one working system before the final shutdown.",
      summary: "Combine circuits, a controller, sensors or outputs into something useful and document what you learned.",
      skillName: "Systems Forge",
      href: "../../../tej3-4/capstone/projects/student-choice-project.html",
      destinationLabel: "Enter the Foundry",
      mapId: "foundry"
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
