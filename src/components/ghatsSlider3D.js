import { GHATS_84 } from "../data/ghats84.js?v=8";
import { state, notify } from "../state.js?v=8";

function getFilteredGhats() {
  const q = state.ghatSearch.trim().toLowerCase();
  return GHATS_84.filter((g) => {
    const matchesZone = state.ghatZone === "all" || g.zone === state.ghatZone;
    const matchesSearch =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.hi.includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.patron.toLowerCase().includes(q) ||
      String(g.order).includes(q);
    return matchesZone && matchesSearch;
  });
}

export function initGhatsSlider3D() {
  const root = document.getElementById("ghats-3d-root");
  if (!root) return;

  const zones = [
    { id: "all", label: `All (${GHATS_84.length} South→North)` },
    { id: "south", label: "South (Assi → Vijayanagaram)" },
    { id: "central", label: "Central (Kedar → Sankatha)" },
    { id: "north", label: "North (Ganga Mahal II → Namo & Adi Keshav)" }
  ];

  const quickLandmarks = [
    { label: "01 Assi (South)", name: "Assi Ghat" },
    { label: "13 Chet Singh", name: "Chet Singh Ghat" },
    { label: "22 Harishchandra", name: "Harishchandra Ghat" },
    { label: "37 Darbhanga", name: "Darbhanga Ghat" },
    { label: "41 Dashashwamedh", name: "Dashashwamedh Ghat" },
    { label: "49 Lalita (Corridor)", name: "Lalita Ghat" },
    { label: "53 Manikarnika", name: "Manikarnika Ghat" },
    { label: "55 Scindia", name: "Scindia Ghat" },
    { label: "67 Panchganga", name: "Panchganga Ghat" },
    { label: "83 Rajghat", name: "Rajghat" },
    { label: "Namo Ghat", name: "Namo Ghat (Khidkiya)" },
    { label: "84 Adi Keshav (North)", name: "Adi Keshav Ghat" }
  ];

  root.innerHTML = `
    <div class="ghat-controls">
      <input
        type="search"
        id="ghat-search-input"
        class="ghat-search"
        placeholder="Search any of 84 ghats (e.g. Tulsi, Scindia, Namo)..."
        aria-label="Search Varanasi ghats"
      />
      <div class="ghat-zone-pills" id="ghat-zone-pills">
        ${zones
          .map((z) => `<button type="button" class="ghat-zone-pill" data-ghat-zone="${z.id}">${z.label}</button>`)
          .join("")}
      </div>
    </div>

    <div class="ghat-stage-wrap" id="ghat-drag-stage">
      <div class="ghat-3d-viewport" id="ghat-viewport" role="region" aria-label="3D Ghat Carousel" tabindex="0">
        <div class="ghat-lens-frame" aria-hidden="true"></div>
      </div>
    </div>

    <div class="ghat-scrubber">
      <div class="ghat-scrubber__row">
        <button type="button" class="btn btn--sm btn--outline" id="ghat-prev-btn" aria-label="Previous ghat South">← South</button>
        <input
          type="range"
          id="ghat-range-slider"
          class="ghat-range"
          min="0"
          max="84"
          value="${state.ghatIndex}"
          aria-label="Scrub South to North across all ghats"
        />
        <button type="button" class="btn btn--sm btn--outline" id="ghat-next-btn" aria-label="Next ghat North">North →</button>
      </div>
      <div class="ghat-direction-labels">
        <span>↑ South Start: Assi Ghat (#01)</span>
        <strong id="ghat-current-readout"></strong>
        <span>North End: Namo & Adi Keshav (#84) ↑</span>
      </div>
      <div class="ghat-quick-strip" id="ghat-quick-strip" aria-label="Key landmark ghats jump strip">
        ${quickLandmarks
          .map((lm) => `<button type="button" class="ghat-chip" data-jump-ghat="${lm.name}">${lm.label}</button>`)
          .join("")}
      </div>
    </div>
  `;

  const viewport = root.querySelector("#ghat-viewport");
  const searchEl = root.querySelector("#ghat-search-input");
  const rangeEl = root.querySelector("#ghat-range-slider");
  const readoutEl = root.querySelector("#ghat-current-readout");
  const prevBtn = root.querySelector("#ghat-prev-btn");
  const nextBtn = root.querySelector("#ghat-next-btn");
  const cardCache = new Map();
  let dragStartX = null;

  function createOrUpdateCard(ghat, idx, offset) {
    let el = cardCache.get(ghat.order);
    if (!el) {
      el = document.createElement("article");
      el.className = "ghat-card-3d";
      el.innerHTML = `
        <div class="ghat-card__photo-wrap">
          <img class="ghat-card__photo" src="${ghat.image}" alt="${ghat.name}, Varanasi" loading="lazy" />
          <span class="ghat-card__photo-badge">Ghat #${ghat.num} · ${ghat.category}</span>
        </div>
        <div class="ghat-card__body">
          <div>
            <h3 class="ghat-card__title">${ghat.name}</h3>
            <div class="ghat-card__hi">${ghat.hi}</div>
            <p class="ghat-card__desc">${ghat.desc}</p>
          </div>
          <div>
            <div style="font-size:0.74rem; color:#6b523e; margin-bottom:9px;">
              <strong>Heritage:</strong> ${ghat.patron}
            </div>
            <button type="button" class="btn btn--sm btn--outline" style="width:100%;" data-toggle-ghat="${ghat.name}"></button>
          </div>
        </div>
      `;
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-toggle-ghat]")) return;
        const targetIdx = Number(el.dataset.ghatIdx);
        if (targetIdx !== state.ghatIndex) {
          state.ghatIndex = targetIdx;
          update();
        }
      });
      el.querySelector("[data-toggle-ghat]").addEventListener("click", (e) => {
        e.stopPropagation();
        const name = ghat.name;
        const exists = state.selectedGhatsForTour.includes(name);
        state.selectedGhatsForTour = exists
          ? state.selectedGhatsForTour.filter((g) => g !== name)
          : [...state.selectedGhatsForTour, name];
        update();
        notify();
      });
      cardCache.set(ghat.order, el);
    }

    const tx = offset * 218;
    const tz = -Math.abs(offset) * 145;
    const ry = offset * -22;
    const scale = 1 - Math.abs(offset) * 0.12;
    const opacity = offset === 0 ? 1 : Math.max(0.32, 0.88 - Math.abs(offset) * 0.24);
    const zIndex = 10 - Math.abs(offset);
    const isAdded = state.selectedGhatsForTour.includes(ghat.name);

    el.dataset.ghatIdx = String(idx);
    el.classList.toggle("is-center", offset === 0);
    el.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`;
    el.style.opacity = String(opacity);
    el.style.zIndex = String(zIndex);
    el.style.pointerEvents = Math.abs(offset) <= 2 ? "auto" : "none";

    const btn = el.querySelector("[data-toggle-ghat]");
    btn.className = `btn btn--sm ${isAdded ? "btn--primary" : "btn--outline"}`;
    btn.textContent = isAdded ? "✓ Added to Custom Boat Walk" : "+ Include in My Boat/Walk";

    return el;
  }

  function update() {
    const list = getFilteredGhats();
    if (state.ghatIndex >= list.length) state.ghatIndex = Math.max(0, list.length - 1);
    if (state.ghatIndex < 0) state.ghatIndex = 0;

    const current = list[state.ghatIndex];

    root.querySelectorAll("[data-ghat-zone]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.ghatZone === state.ghatZone);
    });
    root.querySelectorAll("[data-jump-ghat]").forEach((btn) => {
      btn.classList.toggle("is-active", Boolean(current && current.name === btn.dataset.jumpGhat));
    });

    rangeEl.max = String(Math.max(0, list.length - 1));
    rangeEl.value = String(state.ghatIndex);
    readoutEl.textContent = current
      ? `Viewing: #${current.num} ${current.name} (${state.ghatIndex + 1} / ${list.length})`
      : "No matching ghat found — clear search to view all 84 ghats";

    const activeOrders = new Set();
    list.forEach((ghat, idx) => {
      const offset = idx - state.ghatIndex;
      if (Math.abs(offset) <= 3) {
        activeOrders.add(ghat.order);
        const cardEl = createOrUpdateCard(ghat, idx, offset);
        if (!cardEl.parentElement) {
          viewport.appendChild(cardEl);
        }
      }
    });

    Array.from(viewport.querySelectorAll(".ghat-card-3d")).forEach((node) => {
      const match = Array.from(cardCache.entries()).find(([, el]) => el === node);
      if (!match || !activeOrders.has(match[0])) {
        node.remove();
      }
    });
  }

  searchEl.addEventListener("input", (e) => {
    state.ghatSearch = e.target.value;
    state.ghatIndex = 0;
    update();
  });

  root.querySelectorAll("[data-ghat-zone]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ghatZone = btn.dataset.ghatZone;
      state.ghatIndex = 0;
      update();
    });
  });

  prevBtn.addEventListener("click", () => {
    state.ghatIndex = Math.max(0, state.ghatIndex - 1);
    update();
  });

  nextBtn.addEventListener("click", () => {
    const list = getFilteredGhats();
    state.ghatIndex = Math.min(list.length - 1, state.ghatIndex + 1);
    update();
  });

  rangeEl.addEventListener("input", (e) => {
    state.ghatIndex = Number(e.target.value);
    update();
  });

  viewport.addEventListener("keydown", (e) => {
    const list = getFilteredGhats();
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      state.ghatIndex = Math.max(0, state.ghatIndex - 1);
      update();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      state.ghatIndex = Math.min(list.length - 1, state.ghatIndex + 1);
      update();
    }
  });

  root.querySelectorAll("[data-jump-ghat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ghatZone = "all";
      state.ghatSearch = "";
      searchEl.value = "";
      const foundIdx = GHATS_84.findIndex((g) => g.name === btn.dataset.jumpGhat);
      if (foundIdx >= 0) state.ghatIndex = foundIdx;
      update();
    });
  });

  const stage = root.querySelector("#ghat-drag-stage");
  stage.addEventListener("pointerdown", (e) => {
    dragStartX = e.clientX;
  });
  stage.addEventListener("pointercancel", () => {
    dragStartX = null;
  });
  stage.addEventListener("pointerup", (e) => {
    if (dragStartX === null) return;
    const diff = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(diff) > 36) {
      const list = getFilteredGhats();
      state.ghatIndex = diff < 0
        ? Math.min(list.length - 1, state.ghatIndex + 1)
        : Math.max(0, state.ghatIndex - 1);
      update();
    }
  });

  update();
}
