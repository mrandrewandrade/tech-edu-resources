(function () {
  "use strict";

  const API_NAME = "__terIdleCharacter";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const settings = Object.freeze({
    idleDelay: 15000,
    quoteDelay: 900,
    minimumGap: 180000,
    blockedRetry: 5000,
    poofDuration: 560,
    maxPerSession: 3
  });
  const personalCharacters = [
    { slug: "dr-andraoid", face: "faces-128/dr-andraoid-face-128x128.png", quoteIds: ["dr-andraoid-farm-to-feed"] },
    { slug: "andrade", face: "faces-128/andrade-face-128x128.png", quoteIds: ["andrade-useful"] },
    { slug: "cadet", face: "faces-128/cadet-face-128x128.png", quoteIds: ["cadet-never-pass-a-fault"] },
    { slug: "country", face: "faces-128/country-face-128x128.png", quoteIds: ["country-plant-something-useful"] },
    { slug: "just-a", face: "faces-128/just-a-face-128x128.png", quoteIds: ["just-a-build-the-iron-man-suit"] },
    { slug: "mista-drew", face: "faces-128/mista-drew-face-128x128.png", quoteIds: ["mista-drew-suffer-twice"] },
    { slug: "mr-a", face: "faces-128/mr-a-face-128x128.png", quoteIds: ["mr-a-learning-not-taught", "mr-a-build-others-the-iron-man-suit", "mr-a-each-one-teach-one"] },
    { slug: "overclocked", face: "faces-128/overclocked-face-128x128.png", quoteIds: ["overclocked-cannot-be-done"] }
  ];
  const communityCharacters = [
    ["community-atlas", "Atlas"],
    ["community-circuit", "Circuit"],
    ["community-patch", "Patch"],
    ["community-beacon", "Beacon"],
    ["community-torque", "Torque"],
    ["community-delta", "Delta"],
    ["community-relay", "Relay"],
    ["community-spark", "Spark"]
  ];
  const characterOrder = [
    "dr-andraoid", "community-atlas", "mr-a", "community-circuit",
    "andrade", "community-patch", "cadet", "community-beacon",
    "country", "community-torque", "just-a", "community-delta",
    "mista-drew", "community-relay", "overclocked", "community-spark"
  ];
  const sessionKeys = Object.freeze({
    count: "ter-idle-character-count-v1",
    lastShown: "ter-idle-character-last-v1",
    cycle: "ter-idle-character-cycle-v2",
    active: "ter-idle-character-active-v1"
  });

  function siteBase() {
    return ["/commons", "/tech-edu-resources"].find(function (candidate) {
      return window.location.pathname === candidate ||
        window.location.pathname.startsWith(candidate + "/");
    }) || "";
  }

  function sessionNumber(key) {
    try {
      return Number.parseInt(window.sessionStorage.getItem(key) || "0", 10) || 0;
    } catch (_error) {
      return 0;
    }
  }

  function setSessionNumber(key, value) {
    try {
      window.sessionStorage.setItem(key, String(value));
    } catch (_error) {
      // The feature remains usable when storage is unavailable.
    }
  }

  function readActive() {
    try {
      const active = JSON.parse(window.sessionStorage.getItem(sessionKeys.active) || "null");
      return active && active.character && active.quote ? active : null;
    } catch (_error) {
      return null;
    }
  }

  function saveActive(active) {
    try {
      window.sessionStorage.setItem(sessionKeys.active, JSON.stringify(active));
    } catch (_error) {
      // A page refresh simply cannot restore the popup when storage is unavailable.
    }
  }

  function clearActive() {
    try {
      window.sessionStorage.removeItem(sessionKeys.active);
    } catch (_error) {
      // The current page can still dismiss the popup without storage.
    }
  }

  function readCycle() {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(sessionKeys.cycle) || "{}");
      return {
        character: Number(parsed.character) || 0,
        wisdom: Number(parsed.wisdom) || 0,
        personal: parsed.personal && typeof parsed.personal === "object" ? parsed.personal : {}
      };
    } catch (_error) {
      return { character: 0, wisdom: 0, personal: {} };
    }
  }

  function saveCycle(cycle) {
    try {
      window.localStorage.setItem(sessionKeys.cycle, JSON.stringify(cycle));
    } catch (_error) {
      // Rotation still works for this page view when persistent storage is unavailable.
    }
  }

  if (reducedMotion.matches) {
    document.documentElement.dataset.terIdleCharacter = "reduced-motion";
    window[API_NAME] = Object.freeze({
      ready: Promise.resolve(false),
      show: function () { return Promise.resolve(false); },
      dismiss: function () {},
      getState: function () { return { enabled: false, reason: "reduced-motion" }; }
    });
    return;
  }

  let characters = [];
  let cycle = readCycle();
  let idleTimer = 0;
  let revealTimer = 0;
  let poofTimer = 0;
  let lastActivityHandled = 0;
  let focusBeforeShow = null;

  const popup = document.createElement("aside");
  popup.className = "ter-idle-character";
  popup.hidden = true;
  popup.dataset.state = "idle";
  popup.dataset.edge = "right";
  popup.setAttribute("aria-label", "Character quote");

  const inner = document.createElement("div");
  inner.className = "ter-idle-character__inner";

  const portraitWrap = document.createElement("div");
  portraitWrap.className = "ter-idle-character__portrait-wrap";
  portraitWrap.setAttribute("aria-hidden", "true");

  const portrait = document.createElement("img");
  portrait.className = "ter-idle-character__portrait";
  portrait.alt = "";
  portrait.width = 128;
  portrait.height = 128;

  const particles = document.createElement("span");
  particles.className = "ter-idle-character__particles";
  particles.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 6; index += 1) {
    particles.appendChild(document.createElement("i"));
  }
  portraitWrap.append(portrait, particles);

  const bubble = document.createElement("div");
  bubble.className = "ter-idle-character__bubble";

  const announcement = document.createElement("div");
  announcement.className = "ter-idle-character__announcement";
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.setAttribute("aria-atomic", "true");

  const quote = document.createElement("blockquote");
  quote.className = "ter-idle-character__quote";
  const translation = document.createElement("p");
  translation.className = "ter-idle-character__translation";
  translation.hidden = true;
  const source = document.createElement("a");
  source.className = "ter-idle-character__source";
  source.target = "_blank";
  source.rel = "noopener noreferrer";
  source.hidden = true;
  announcement.append(quote, translation, source);

  const close = document.createElement("button");
  close.className = "ter-idle-character__close";
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss character thought");
  close.innerHTML = "<span aria-hidden=\"true\">&times;</span>";
  bubble.append(announcement, close);
  inner.append(portraitWrap, bubble);
  popup.appendChild(inner);
  document.body.appendChild(popup);

  function isEditable(element) {
    if (!(element instanceof Element)) return false;
    return Boolean(element.closest(
      "input:not([type=button]):not([type=submit]):not([readonly]):not([disabled]), " +
      "textarea:not([readonly]):not([disabled]), select:not([disabled]), " +
      "[contenteditable=true], [contenteditable=plaintext-only]"
    ));
  }

  function hasOpenDialog() {
    return Boolean(
      document.querySelector("dialog[open], [role=dialog][aria-modal=true], .modal.show, .offcanvas.show") ||
      document.body.classList.contains("modal-open")
    );
  }

  function isBlocked() {
    return document.hidden || isEditable(document.activeElement) || hasOpenDialog();
  }

  function clearIdleTimer() {
    window.clearTimeout(idleTimer);
    idleTimer = 0;
  }

  function countShown() {
    return sessionNumber(sessionKeys.count);
  }

  function schedule(delay) {
    clearIdleTimer();
    if (document.hidden || (!readActive() && countShown() >= settings.maxPerSession)) return;
    if (readActive()) {
      idleTimer = window.setTimeout(attemptShow, delay || 0);
      return;
    }
    const sinceLastShow = Date.now() - sessionNumber(sessionKeys.lastShown);
    const gapRemaining = Math.max(0, settings.minimumGap - sinceLastShow);
    idleTimer = window.setTimeout(attemptShow, Math.max(delay || settings.idleDelay, gapRemaining));
  }

  function nextCharacterIndex() {
    const orderedSlug = characterOrder[cycle.character % characterOrder.length];
    const index = characters.findIndex(function (entry) { return entry.slug === orderedSlug; });
    cycle.character += 1;
    saveCycle(cycle);
    return index >= 0 ? index : 0;
  }

  function lineFor(entry, preview, quoteId) {
    if (quoteId) {
      const saved = entry.quotes.find(function (line) { return line.id === quoteId; });
      if (saved) return saved;
    }
    if (preview) return entry.quotes[0];
    if (entry.type === "community") {
      const line = entry.quotes[cycle.wisdom % entry.quotes.length];
      cycle.wisdom += 1;
      saveCycle(cycle);
      return line;
    }
    const position = Number(cycle.personal[entry.slug]) || 0;
    const line = entry.quotes[position % entry.quotes.length];
    cycle.personal[entry.slug] = position + 1;
    saveCycle(cycle);
    return line;
  }

  function populate(entry, index, preview, quoteId) {
    const base = siteBase();
    const line = lineFor(entry, preview, quoteId);
    portrait.src = base + "/assets/about/characters/" + entry.face;
    quote.textContent = "“" + (line.translation || line.text) + "”";
    translation.textContent = line.translation
      ? line.language + " · “" + line.text + "”"
      : "";
    translation.hidden = !line.translation;
    if (line.sourceUrl) {
      source.href = line.sourceUrl;
      source.textContent = "Source";
      source.setAttribute("aria-label", "Source: " + line.sourceLabel);
      source.title = line.sourceLabel;
      source.hidden = false;
    } else {
      source.hidden = true;
      source.removeAttribute("href");
      source.removeAttribute("aria-label");
      source.removeAttribute("title");
      source.textContent = "";
    }
    popup.dataset.character = entry.slug;
    popup.dataset.quote = line.id;
    popup.dataset.kind = entry.type;
    popup.dataset.edge = index % 2 === 0 ? "right" : "left";
    popup.setAttribute("aria-label", entry.type === "community"
      ? "Sourced character quote"
      : "Character quote");
    return line;
  }

  function show(index, force, active) {
    const restoring = Boolean(active);
    if (!characters.length || isBlocked() || (!force && !restoring && countShown() >= settings.maxPerSession)) {
      if (!force) schedule(settings.blockedRetry);
      return false;
    }

    window.clearTimeout(revealTimer);
    window.clearTimeout(poofTimer);
    const restoredIndex = restoring
      ? characters.findIndex(function (entry) { return entry.slug === active.character; })
      : -1;
    const characterIndex = restoredIndex >= 0
      ? restoredIndex
      : Number.isInteger(index)
        ? ((index % characters.length) + characters.length) % characters.length
        : nextCharacterIndex();
    const line = populate(characters[characterIndex], characterIndex, force, active && active.quote);
    focusBeforeShow = document.activeElement;
    popup.hidden = false;
    popup.dataset.state = "entering";
    bubble.setAttribute("aria-hidden", "true");
    document.documentElement.dataset.terIdleCharacter = "visible";

    revealTimer = window.setTimeout(function () {
      bubble.removeAttribute("aria-hidden");
      popup.dataset.state = "visible";
      revealTimer = 0;
    }, settings.quoteDelay);

    if (!force && !restoring) {
      setSessionNumber(sessionKeys.count, countShown() + 1);
      setSessionNumber(sessionKeys.lastShown, Date.now());
      saveActive({
        character: characters[characterIndex].slug,
        quote: line.id
      });
    }
    return true;
  }

  function finishDismissal() {
    const closeHadFocus = document.activeElement === close;
    popup.hidden = true;
    popup.dataset.state = "idle";
    document.documentElement.dataset.terIdleCharacter = "waiting";
    if (closeHadFocus && focusBeforeShow instanceof HTMLElement && focusBeforeShow.isConnected) {
      focusBeforeShow.focus({ preventScroll: true });
    }
    focusBeforeShow = null;
  }

  function dismiss(reason) {
    if (popup.hidden || popup.dataset.state === "poof") return;
    window.clearTimeout(revealTimer);
    revealTimer = 0;
    bubble.removeAttribute("aria-hidden");
    clearActive();
    popup.dataset.state = "poof";
    popup.dataset.dismissedBy = reason || "unknown";
    poofTimer = window.setTimeout(finishDismissal, settings.poofDuration);
  }

  function suspend(reason) {
    if (popup.hidden) return;
    window.clearTimeout(revealTimer);
    revealTimer = 0;
    popup.hidden = true;
    popup.dataset.state = "idle";
    popup.dataset.suspendedBy = reason || "unknown";
    document.documentElement.dataset.terIdleCharacter = "suppressed";
  }

  function attemptShow() {
    if (isBlocked()) {
      schedule(settings.blockedRetry);
      return;
    }
    const active = readActive();
    show(undefined, false, active);
  }

  function handlePointerActivity(event) {
    if (!popup.hidden) return;
    const now = Date.now();
    if (event.type === "pointermove" && now - lastActivityHandled < 250) return;
    lastActivityHandled = now;
    schedule(settings.idleDelay);
  }

  ["pointerdown", "pointermove"].forEach(function (type) {
    document.addEventListener(type, handlePointerActivity, { capture: true, passive: true });
  });
  document.addEventListener("focusin", function (event) {
    if (isEditable(event.target)) {
      suspend("typing");
      clearIdleTimer();
    }
  }, true);
  document.addEventListener("focusout", function () {
    window.setTimeout(function () { schedule(readActive() ? 0 : settings.idleDelay); }, 0);
  }, true);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      suspend("hidden");
      clearIdleTimer();
    } else {
      schedule(readActive() ? 0 : settings.idleDelay);
    }
  });
  reducedMotion.addEventListener("change", function (event) {
    if (event.matches) {
      suspend("reduced-motion");
      clearIdleTimer();
      document.documentElement.dataset.terIdleCharacter = "reduced-motion";
    } else {
      schedule(readActive() ? 0 : settings.idleDelay);
    }
  });
  close.addEventListener("click", function (event) {
    event.stopPropagation();
    dismiss("close");
    schedule(settings.idleDelay);
  });
  popup.addEventListener("click", function (event) {
    if (event.target === close || close.contains(event.target)) return;
    dismiss("popup-click");
    schedule(settings.idleDelay);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || popup.hidden) return;
    dismiss("escape");
    schedule(settings.idleDelay);
  });
  new MutationObserver(function () {
    if (hasOpenDialog()) {
      suspend("dialog");
      clearIdleTimer();
    } else if (popup.hidden) {
      schedule(readActive() ? 0 : settings.idleDelay);
    }
  }).observe(document.body, {
    attributes: true,
    subtree: true,
    attributeFilter: ["open", "class", "aria-modal"]
  });

  const ready = Promise.all([
    window.fetch(siteBase() + "/assets/about/quote-wallpapers/quotes.json", { credentials: "same-origin" }),
    window.fetch(siteBase() + "/assets/idle-character-wisdom.json", { credentials: "same-origin" })
  ]).then(function (responses) {
    if (!responses[0].ok || !responses[1].ok) throw new Error("Quote catalogues could not be loaded.");
    return Promise.all(responses.map(function (response) { return response.json(); }));
  }).then(function (catalogues) {
    const catalogue = catalogues[0];
    const wisdom = catalogues[1];
    const byId = new Map((catalogue.quotes || []).map(function (entry) {
      return [entry.card_id, entry];
    }));
    const personal = personalCharacters.map(function (approved) {
      const lines = approved.quoteIds.map(function (id) { return byId.get(id); });
      if (lines.some(function (entry) { return !entry || !entry.quote || !entry.character; })) return null;
      return {
        slug: approved.slug,
        name: lines[0].character,
        face: approved.face,
        type: "personal",
        quotes: lines.map(function (entry) {
          return { id: entry.card_id, text: entry.quote };
        })
      };
    });
    if (personal.some(function (entry) { return !entry; })) {
      throw new Error("The approved idle-character quote set is incomplete.");
    }
    const wisdomQuotes = (wisdom.quotes || []).filter(function (entry) {
      return entry.id && entry.text && entry.translation && entry.language && entry.sourceLabel && entry.sourceUrl;
    });
    if (wisdomQuotes.length < 1) throw new Error("No verified global-wisdom quotations are available.");
    const community = communityCharacters.map(function (entry) {
      return {
        slug: entry[0],
        name: entry[1],
        face: "faces-idle/" + entry[0] + "-face-256x256.png",
        type: "community",
        quotes: wisdomQuotes
      };
    });
    const allBySlug = new Map(personal.concat(community).map(function (entry) { return [entry.slug, entry]; }));
    characters = characterOrder.map(function (slug) { return allBySlug.get(slug); }).filter(Boolean);
    if (characters.length !== characterOrder.length) throw new Error("The complete idle-character cast is unavailable.");
    document.documentElement.dataset.terIdleCharacter = "waiting";
    const active = readActive();
    if (active) attemptShow();
    else schedule(settings.idleDelay);
    return true;
  }).catch(function (error) {
    document.documentElement.dataset.terIdleCharacter = "unavailable";
    console.warn("Idle character feature unavailable:", error);
    return false;
  });

  window[API_NAME] = Object.freeze({
    ready: ready,
    show: function (index) {
      return ready.then(function (available) { return available && show(index, true, null); });
    },
    dismiss: function () { dismiss("api"); },
    getState: function () {
      return {
        enabled: characters.length === characterOrder.length,
        state: popup.dataset.state,
        hidden: popup.hidden,
        character: popup.dataset.character || null,
        quote: popup.dataset.quote || null,
        count: countShown()
      };
    }
  });
})();
