(() => {
  const byId = id => document.getElementById(id);
  const slides = Array.from(document.querySelectorAll("#slides > .slide"));
  const notes = {
    welcome: "Start on the actual DriveForma Dashboard. Ask where a rep looks first when a buyer wants another car. Tell the manager we’ll follow one sample GLE and finish at the test-drive request.",
    inventory: "Open Inventory from the Dashboard. The phone capture shows sample stock DF1001 in the list. Ask how reps check whether a unit is really available before walking the buyer to it.",
    "sales-view": "Point out the ad price of $87,900 and the before-tax total of $88,395. Then click the Guest view control at the top of the app capture.",
    "guest-view": "Show what the buyer sees using the same stock number. Point to the Book a test drive button, then advance to the Dashboard to see what a rep needs to act on.",
    "follow-up": "Point to the new test-drive requests and the booking-link shortcut on the actual Dashboard. Ask who currently confirms a test drive and where they record the outcome.",
    pilot: "Agree on one location, a manager and up to five reps. Pick the task to time. Set the baseline, repeat-use target, commercial terms if they continue, and the review date before kickoff.",
    "next-steps": "Ask which store should go first and who can own the pilot. If they want another person involved, agree on who should join the next walkthrough."
  };

  document.documentElement.classList.remove("no-js");

  if (new URLSearchParams(location.search).get("view") === "notes") {
    initializePresenter();
    return;
  }

  const stage = byId("slides");
  const deck = byId("deck");
  const zoomDialog = byId("zoom");
  const zoomButton = byId("zoom-open");
  const devicePicker = document.querySelector(".device-picker");
  const deviceButtons = [...devicePicker.querySelectorAll("button")];
  const smallViewport = matchMedia("(max-width: 760px)");
  const previous = byId("previous");
  const next = byId("next");
  const chapterDialog = byId("chapters");
  const chapterList = byId("chapter-list");
  const rail = byId("slide-rail");
  const fullscreen = byId("fullscreen");
  const toast = byId("toast");
  const origin = location.origin;
  let active = -1;
  let presenterWindow;
  let toastTimer;

  function slideIndex(id) {
    return slides.findIndex(slide => slide.id === (id === "sales-floor" ? "inventory" : id));
  }

  function addressIndex() {
    return Math.max(0, slideIndex(location.hash.slice(1)));
  }

  function slideUrl(index) {
    const url = new URL("/presentation", origin);
    if (index > 0) url.hash = slides[index].id;
    return url;
  }

  function goTo(index, { writeHistory = true, focus = true } = {}) {
    if (index < 0 || index >= slides.length || index === active) return;
    active = index;
    slides.forEach((slide, position) => {
      slide.hidden = position !== index;
      slide.classList.toggle("is-active", position === index);
      rail.children[position].classList.toggle("is-past", position < index);
      for (const control of [rail.children[position], chapterList.children[position].firstElementChild]) {
        if (position === index) control.setAttribute("aria-current", "step");
        else control.removeAttribute("aria-current");
      }
    });
    previous.disabled = index === 0;
    byId("next-label").textContent = index === slides.length - 1 ? "Start over" : index === 0 ? "Start" : "Next";
    byId("slide-position").textContent = (index + 1) + " of " + slides.length;
    document.title = (index ? slides[index].dataset.label + " | " : "") + "Dealer presentation | DriveForma";
    if (writeHistory) history.pushState(null, "", slideUrl(index));
    if (focus) {
      slides[index].querySelector("h1, h2").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    const frame = slides[index].querySelector(".app-frame");
    devicePicker.hidden = !frame || frame.dataset.screen === "guest";
    zoomButton.hidden = !frame;
    syncNotes();
  }

  function move(direction) {
    goTo(active + direction);
  }

  function makeSlideButton(slide, index, numbered) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.go = slide.id;
    if (numbered) {
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      number.setAttribute("aria-hidden", "true");
      button.append(number, slide.dataset.label);
    } else {
      const label = "Slide " + (index + 1) + ", " + slide.dataset.label;
      button.setAttribute("aria-label", label);
      button.title = label;
    }
    return button;
  }

  slides.forEach((slide, index) => {
    const item = document.createElement("li");
    item.append(makeSlideButton(slide, index, true));
    chapterList.append(item);
    rail.append(makeSlideButton(slide, index, false));
  });

  document.addEventListener("click", event => {
    const button = event.target.closest("button[data-go]");
    if (!button) return;
    if (chapterDialog.open) chapterDialog.close();
    if (zoomDialog.open) zoomDialog.close();
    goTo(slideIndex(button.dataset.go));
  });
  byId("chapters-open").addEventListener("click", () => chapterDialog.showModal());
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => goTo((active + 1) % slides.length));

  function restorePosition() {
    goTo(addressIndex(), { writeHistory: false });
  }
  window.addEventListener("popstate", restorePosition);
  window.addEventListener("hashchange", restorePosition);

  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey
      || document.querySelector("dialog[open]")
      || event.target.closest("input, select, textarea, [contenteditable]")) return;

    const targets = { ArrowRight: active + 1, PageDown: active + 1, ArrowLeft: active - 1, PageUp: active - 1, Home: 0, End: slides.length - 1 };
    if (Object.hasOwn(targets, event.key)) {
      event.preventDefault();
      goTo(targets[event.key]);
    } else if (event.key === " " && !event.target.closest("button, a, summary")) {
      event.preventDefault();
      move(1);
    }
  });

  let touchStart;
  stage.addEventListener("touchstart", event => {
    touchStart = undefined;
    if (event.touches.length === 1 && !event.target.closest("button, a, input, select, summary")) {
      const { clientX, clientY } = event.touches[0];
      touchStart = [clientX, clientY];
    }
  }, { passive: true });
  stage.addEventListener("touchend", event => {
    if (!touchStart) return;
    const { clientX, clientY } = event.changedTouches[0];
    const horizontal = clientX - touchStart[0];
    const vertical = clientY - touchStart[1];
    touchStart = undefined;
    if (Math.abs(horizontal) > 64 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) move(horizontal < 0 ? 1 : -1);
  }, { passive: true });
  stage.addEventListener("touchcancel", () => { touchStart = undefined; });

  function notify(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
  }

  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      notify("Full screen is unavailable in this window.");
    }
  });
  document.addEventListener("fullscreenchange", () => {
    const on = Boolean(document.fullscreenElement);
    const label = on ? "Exit full screen" : "Enter full screen";
    fullscreen.querySelector("use").setAttribute("href", on ? "#i-exit-full" : "#i-full");
    fullscreen.querySelector("span").textContent = on ? "Exit full screen" : "Full screen";
    fullscreen.setAttribute("aria-label", label);
    fullscreen.title = label;
  });

  byId("share-open").addEventListener("click", async () => {
    const url = slideUrl(active).href;
    try {
      await navigator.clipboard.writeText(url);
      notify("Slide link copied");
    } catch {
      const field = byId("share-url");
      field.value = url;
      byId("share-dialog").showModal();
      field.select();
    }
  });

  byId("notes-open").addEventListener("click", () => {
    if (presenterWindow && !presenterWindow.closed) {
      presenterWindow.focus();
      syncNotes();
      return;
    }
    const url = slideUrl(active);
    url.searchParams.set("view", "notes");
    presenterWindow = window.open(url, "_blank", "popup,width=570,height=620");
    if (!presenterWindow) {
      byId("notes-text").textContent = notes[slides[active].id];
      byId("notes-fallback").showModal();
    }
  });

  function syncNotes() {
    if (presenterWindow && !presenterWindow.closed) {
      presenterWindow.postMessage({ type: "df-current-slide", index: active }, origin);
    }
  }

  window.addEventListener("message", event => {
    if (!presenterWindow || event.origin !== origin || event.source !== presenterWindow) return;
    if (event.data?.type === "df-notes-ready") syncNotes();
    if (event.data?.type === "df-notes-step" && [1, -1].includes(event.data.direction)) {
      if (chapterDialog.open) chapterDialog.close();
      move(event.data.direction);
    }
  });

  function initializePresenter() {
    byId("deck").hidden = true;
    byId("presenter").hidden = false;
    document.title = "Presenter notes | DriveForma";
    const back = byId("presenter-back");
    const forward = byId("presenter-next");
    const host = window.opener;
    let index = addressIndex();

    function describe(against) {
      index = against;
      const slide = slides[index];
      byId("presenter-title").textContent = (index + 1) + " / " + slides.length + "  " + slide.dataset.label;
      byId("presenter-text").textContent = notes[slide.id];
      back.disabled = index === 0;
      forward.disabled = index === slides.length - 1;
    }

    function step(direction) {
      if (host && !host.closed) host.postMessage({ type: "df-notes-step", direction }, location.origin);
      else describe(Math.max(0, Math.min(slides.length - 1, index + direction)));
    }
    back.addEventListener("click", () => step(-1));
    forward.addEventListener("click", () => step(1));
    window.addEventListener("message", event => {
      const update = event.data;
      if (event.origin === location.origin && event.source === host
        && update?.type === "df-current-slide" && Number.isInteger(update.index) && slides[update.index]) describe(update.index);
    });
    describe(index);
    if (host) host.postMessage({ type: "df-notes-ready" }, location.origin);
  }

  const sceneById = {
    dashboard: {
      file: "dashboard",
      alt: "DriveForma Dashboard with navigation, a shift schedule, new arrivals, and quick links",
      action: { to: "inventory", label: "Open Inventory from the Dashboard", desktop: [12, 188, 207, 44], phone: [76, 788, 79, 53] }
    },
    inventory: {
      file: "inventory",
      alt: "DriveForma Inventory with search and filters for the store’s vehicles",
      action: { to: "sales-view", label: "Open the Mercedes-Benz GLE, stock DF1001", phone: [27, 552, 335, 180] }
    },
    vehicle: {
      file: "vehicle",
      alt: "DriveForma Sales View for stock DF1001, with an advertised price of $87,900 and a total before tax of $88,395",
      action: { to: "guest-view", label: "Switch to Guest View from the vehicle screen", desktop: [1284, 35, 111, 48], phone: [196, 76, 181, 48] }
    },
    guest: {
      file: "guest",
      alt: "DriveForma Guest View for the same sample GLE, with a vehicle photo, $87,900 price, and a Book a test drive button",
      action: { to: "follow-up", label: "Show where a test-drive request appears", phone: [120, 735, 254, 54] }
    },
    requests: {
      file: "dashboard",
      alt: "DriveForma Dashboard highlighting a new test-drive request to confirm or decline",
      highlight: { desktop: [275, 292, 758, 44], phone: [13, 454, 365, 58] }
    }
  };

  function placeOverlay(element, box, width, height) {
    const names = ["--x", "--y", "--w", "--h"];
    box.forEach((coordinate, index) => {
      const dimension = index % 2 ? height : width;
      element.style.setProperty(names[index], (coordinate / dimension * 100) + "%");
    });
  }

  function addDemoIdentity(container, box, label, width, height, location = false) {
    const identity = document.createElement("span");
    identity.className = location ? "identity identity-location" : "identity";
    identity.textContent = label;
    placeOverlay(identity, box, width, height);
    container.append(identity);
  }

  function renderCapture(scene, device) {
    const guest = scene.file === "guest";
    const phone = device === "phone";
    const width = phone ? 390 : 1440;
    const height = guest ? 800 : phone ? 844 : 960;
    const capture = document.createElement("div");
    capture.className = "capture capture-" + device;
    const img = document.createElement("img");
    img.src = guest ? "/app-screens/hero-gle-mobile.jpg" : "/presentation-assets/screens/" + scene.file + "-" + device + ".png";
    img.alt = scene.alt;
    img.width = width;
    img.height = height;
    img.decoding = "sync";
    capture.append(img);

    if (!phone) {
      addDemoIdentity(capture, [19, 69, 204, 25], "DriveForma Demo Store", width, height);
      if (scene.file === "dashboard") {
        addDemoIdentity(capture, [1071, 763, 310, 86], "DriveForma Demo Store", width, height, true);
      }
    }

    const action = scene.action;
    if (action?.[device]) {
      const hotspot = document.createElement("button");
      hotspot.type = "button";
      hotspot.className = "hit";
      hotspot.dataset.go = action.to;
      hotspot.setAttribute("aria-label", action.label);
      hotspot.title = action.label;
      placeOverlay(hotspot, action[device], width, height);
      capture.append(hotspot);
    }
    if (scene.highlight?.[device]) {
      const highlight = document.createElement("span");
      highlight.className = "highlight";
      highlight.setAttribute("aria-hidden", "true");
      placeOverlay(highlight, scene.highlight[device], width, height);
      capture.append(highlight);
    }
    return capture;
  }

  for (const frame of document.querySelectorAll(".app-frame")) {
    const scene = sceneById[frame.dataset.screen];
    const view = frame.querySelector(".app-view");
    if (scene.file !== "guest") view.append(renderCapture(scene, "desktop"));
    view.append(renderCapture(scene, "phone"));
  }

  function setDevice(device) {
    deck.dataset.device = device;
    deviceButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.deviceChoice === device)));
  }

  let choseDevice = false;
  setDevice(smallViewport.matches ? "phone" : "desktop");
  smallViewport.addEventListener("change", event => {
    if (!choseDevice) setDevice(event.matches ? "phone" : "desktop");
  });
  deviceButtons.forEach(button => button.addEventListener("click", () => {
    choseDevice = true;
    setDevice(button.dataset.deviceChoice);
  }));

  zoomButton.addEventListener("click", () => {
    const frame = slides[active].querySelector(".app-frame");
    const device = frame.dataset.screen === "guest" ? "phone" : deck.dataset.device;
    const enlarged = frame.querySelector(".capture-" + device).cloneNode(true);
    byId("zoom-title").textContent = frame.querySelector("figcaption strong").textContent;
    byId("zoom-screen").replaceChildren(enlarged);
    zoomDialog.showModal();
  });
  zoomDialog.addEventListener("close", () => byId("zoom-screen").replaceChildren());

  goTo(addressIndex(), { writeHistory: false, focus: false });
})();
