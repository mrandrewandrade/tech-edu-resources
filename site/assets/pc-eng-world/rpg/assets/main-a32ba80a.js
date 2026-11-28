import { S as Spritesheet, P as Presets, R as RpgModule, C as Components, a as Control, b as RpgEvent, E as EventData, _ as _rpgjs_mobile_gui, c as _rpgjs_default_gui, d as _rpgjs_gamepad, e as entryPoint } from "./vendor-51b3c9b8.js";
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
const client = {
  onConnected(_engine, socket) {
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
  }
};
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
const {
  RMSpritesheet
} = Presets;
let Characters = class {
};
Characters = __decorateClass$8([Spritesheet({
  ...RMSpritesheet(3, 4)
})], Characters);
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
Characters.images = {
  "female": "/main/spritesheets/characters/female.png",
  "hero": "/main/spritesheets/characters/hero.png"
};
Characters.prototype.width = 96;
Characters.prototype.height = 128;
let RpgClientModuleEngine = class {
};
RpgClientModuleEngine = __decorateClass$7([
  RpgModule({
    spritesheets: [Characters],
    sprite: {},
    engine: client,
    scenes: {},
    gui: [],
    sounds: []
  })
], RpgClientModuleEngine);
const _main_worlds_myworldworld = { "maps": [{ "fileName": "maps/simplemap.tmx", "height": 640, "width": 800, "x": 64, "y": -160 }], "onlyShowAdjacentMaps": false, "type": "world", "basePath": "./main/worlds", "id": "./main/worlds/myworld.world" };
const player = {
  onConnected(player2) {
    player2.name = "YOU";
    player2.setComponentsTop(Components.text("{name}"));
  },
  onInput(player2, {
    input
  }) {
    if (input == Control.Back) {
      player2.callMainMenu();
    }
  },
  async onJoinMap(player2) {
    if (player2.getVariable("AFTER_INTRO")) {
      return;
    }
    await player2.showText("Welcome to PC ENG World. Your first objective is the guide marked 1 START.");
    await player2.showText("Move with WASD or the arrow keys. Stand beside a guide and press Space or Enter. On a phone, use the joystick and A button.");
    player2.setVariable("AFTER_INTRO", true);
  }
};
function setMissionLabel(event, label) {
  event.setComponentsTop(Components.text(label), {
    width: 128
  });
}
async function offerMission(event, player2, mission) {
  const choice = await player2.showChoices(`${mission.title}
${mission.summary}`, [{
    text: "Open mission",
    value: "open"
  }, {
    text: "Keep exploring",
    value: "stay"
  }], {
    talkWith: event,
    fullWidth: true
  });
  if ((choice == null ? void 0 : choice.value) === "open") {
    player2.emit("pc-eng.open-mission", {
      href: mission.href
    });
  }
}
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
let BreadboardGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "3 BUILD");
  }
  async onAction(player2) {
    await offerMission(this, player2, {
      label: "3 BUILD",
      title: "Build and Debug",
      summary: "Move from the diagram to a real circuit, test it, and repair one deliberate fault.",
      href: "../../../tej3-4/circuits/hands-on-circuit-stations.html"
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
BreadboardGuide = __decorateClass$6([EventData({
  name: "EV-BREADBOARD",
  hitbox: {
    width: 32,
    height: 16
  }
})], BreadboardGuide);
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
let CircuitsGuide = class extends RpgEvent {
  onInit() {
    this.setGraphic("female");
    setMissionLabel(this, "4 KVL + KCL");
  }
  async onAction(player2) {
    await offerMission(this, player2, {
      label: "4 KVL + KCL",
      title: "Circuit Laws",
      summary: "Use voltage loops and current junctions to predict what the physical circuit should do.",
      href: "../../../tej3-4/circuits/kirchhoffs-laws.html"
    });
  }
  async onPlayerTouch(player2) {
    await this.onAction(player2);
  }
};
CircuitsGuide = __decorateClass$5([EventData({
  name: "EV-CIRCUITS",
  hitbox: {
    width: 32,
    height: 16
  }
})], CircuitsGuide);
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
      label: "5 LINUX",
      title: "Linux Control Room",
      summary: "Use the terminal, run Python, and prepare to connect software to hardware.",
      href: "../../../tej3-4/linux-operating-systems/index.html"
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
      label: "2 MEASURE",
      title: "Measure Resistance",
      summary: "Use the multimeter correctly, read resistor bands, and compare expected and measured values.",
      href: "../../../tej3-4/02-basic-electronics/03-ohms-law.html"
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
      label: "6 PROJECT",
      title: "Choose a Project",
      summary: "Combine circuits, a controller, sensors or outputs into something useful and document what you learned.",
      href: "../../../tej3-4/capstone/projects/student-choice-project.html"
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
      label: "1 START",
      title: "Start Here",
      summary: "Learn the safety rules, the basic quantities, and how this world works.",
      href: "../../../tej3-4/02-basic-electronics/index.html"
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
    events: [BreadboardGuide, CircuitsGuide, LinuxGuide, MeasurementGuide, ProjectGuide, TrailheadGuide].map((val) => {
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
