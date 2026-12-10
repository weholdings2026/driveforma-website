(() => {
  const byId = id => document.getElementById(id);
  const slides = Array.from(document.querySelectorAll("#slides > .slide"));
  const notes = {
    welcome: "We’ll walk through one sale using sample data. At the end, we can decide whether this is worth a 30-day test at one store.",
    "sales-floor": "Ask the manager to describe the last time a buyer wanted a different vehicle. Listen for the handoff that took longest. Keep their answer in mind as you show the next steps.",
    inventory: "Start with All AWD, then choose Sedans. Open the sample E 450. Ask where reps look for a suitable vehicle and how they confirm it is available today.",
    "sales-view": "Click the fee breakdown, then open the app screen if the manager wants to see the native layout. Explain that these are sample Canadian prices. Ask which number reps are expected to show on the floor.",
    "guest-view": "Switch to Guest View and preview the sample test-drive invite. Explain where the rep confirms the buyer’s preferred time. Ask the manager what they want a buyer to see when a rep turns the phone around.",
    "follow-up": "Assign the sample task to a rep and pick a due time. Say who owns the next conversation and when it is due. Ask how their team tracks that handoff today.",
    pilot: "Agree on a store, a manager and up to five reps. Before kickoff, set the task to time, the target for repeat use, the price if they continue and the day-30 review. Use approved inventory and confirm team access before onboarding.",
    "next-steps": "Ask which store and manager should own the pilot. If there is a fit, agree on a kickoff and decision date. If they need another stakeholder, ask who should join the next walkthrough."
  };

  document.documentElement.classList.remove("no-js");

  if (new URLSearchParams(location.search).get("view") === "notes") {
    initializePresenter();
    return;
  }

  const stage = byId("slides");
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
    return slides.findIndex(slide => slide.id === id);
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
    document.title = (index ? slides[index].dataset.label + " | " : "") + "Dealer walkthrough | DriveForma";
    if (writeHistory) history.pushState(null, "", slideUrl(index));
    if (focus) {
      slides[index].querySelector("h1, h2").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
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

  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const vehicleRows = Array.from(document.querySelectorAll(".vehicle-list li"));
  filterButtons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(control => control.setAttribute("aria-pressed", String(control === button)));
    let count = 0;
    vehicleRows.forEach(row => {
      row.hidden = filter !== "all" && row.dataset.style !== filter;
      if (!row.hidden) count += 1;
    });
    byId("inventory-count").textContent = count + (count === 1 ? " match" : " matches");
  }));

  const guestButtons = Array.from(document.querySelectorAll("[data-guest-view]"));
  const testDrive = byId("test-drive-open");
  guestButtons.forEach(button => button.addEventListener("click", () => {
    guestButtons.forEach(control => control.setAttribute("aria-pressed", String(control === button)));
    const guest = button.dataset.guestView === "buyer";
    byId("rep-panel").hidden = guest;
    byId("buyer-panel").hidden = !guest;
    byId("guest-hint").hidden = guest;
    testDrive.hidden = !guest;
  }));
  testDrive.addEventListener("click", () => byId("test-drive").showModal());

  const nativeFrame = byId("native-frame");
  const nativeDialog = byId("native-screen");
  let nativeView = "sales";
  let nativeLoaded = false;
  function showNativeView() {
    const view = nativeFrame.contentDocument?.querySelector('[data-native-e450-view="' + nativeView + '"]');
    if (view) view.click();
  }
  nativeFrame.addEventListener("load", () => {
    if (!nativeFrame.hasAttribute("src")) return;
    nativeLoaded = true;
    showNativeView();
  });
  document.querySelectorAll("[data-native]").forEach(button => button.addEventListener("click", () => {
    nativeView = button.dataset.native;
    nativeDialog.showModal();
    if (nativeLoaded) showNativeView();
    else if (!nativeFrame.hasAttribute("src")) nativeFrame.src = "/native-e450-preview/phone.html";
  }));

  const assignment = byId("assign-form");
  const assignmentStatus = byId("assignment-status");
  assignment.addEventListener("submit", event => {
    event.preventDefault();
    assignmentStatus.dataset.assigned = "";
    assignmentStatus.textContent = "Assigned to " + byId("assignee").value + " · " + byId("due").value;
  });
  assignment.addEventListener("change", () => {
    delete assignmentStatus.dataset.assigned;
    assignmentStatus.textContent = "Awaiting assignment";
  });

  goTo(addressIndex(), { writeHistory: false, focus: false });
})();
