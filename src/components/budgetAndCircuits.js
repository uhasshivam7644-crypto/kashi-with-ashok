import { FLEET_VEHICLES, BOAT_OPTIONS, GUIDE_TIERS } from "../data/fleetAndGuide.js?v=8";
import { DEEP_CIRCUIT_PLACES, CIRCUIT_COLUMNS, CIRCUIT_ADDONS } from "../data/circuits.js?v=8";
import { HOTELS } from "../data/hotels.js?v=8";
import { formatMoney } from "../i18n/translations.js?v=8";
import { state, notify, computeBudgetBreakdown, buildWhatsappBookingUrl } from "../state.js?v=8";

export function renderFleetAndGuide() {
  const root = document.getElementById("fleet-guide-root");
  if (!root) return;

  const c = state.currency;

  const vehiclesHtml = FLEET_VEHICLES.map((v) => {
    const isChosen = state.budget.vehicleId === v.id;
    return `
      <article class="card" style="${isChosen ? "border:1.5px solid var(--saffron);" : ""}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
          <span class="tag tag--gold">${v.category}</span>
          ${isChosen ? `<span class="tag tag--ok">✓ In Budget</span>` : ""}
        </div>
        <h3 style="font-size:1.32rem; margin-bottom:4px;">${v.name}</h3>
        <div style="font-size:0.8rem; color:var(--ink-muted); margin-bottom:10px;">${v.capacity}</div>
        <div class="price-highlight tabular">${formatMoney(v.rate8hInr, c)} <small style="font-size:0.78rem; font-family:var(--font-sans); font-weight:500; color:var(--ink-muted);">/ 8h·80km day</small></div>

        <table class="spec-table">
          <tr><td>12h / 120km Full Day</td><td class="tabular">${formatMoney(v.rate12hInr, c)}</td></tr>
          <tr><td>Per Extra Hour</td><td class="tabular">${formatMoney(v.extraHourInr, c)}/hr</td></tr>
          <tr><td>Airport Transfer (1-Way)</td><td class="tabular">${formatMoney(v.airportTransferInr, c)}</td></tr>
          <tr><td>Outstation (Ayodhya/Prayag/Gaya)</td><td class="tabular">${v.outstationPerKmInr ? `${formatMoney(v.outstationPerKmInr, c)}/km` : "City Zone Only"}</td></tr>
        </table>

        <p style="font-size:0.8rem; color:var(--ink-muted); margin:0 0 12px;">${v.notes}</p>
        <button type="button" class="btn btn--sm ${isChosen ? "btn--gold" : "btn--outline"}" style="width:100%;" data-pick-vehicle="${v.id}">
          ${isChosen ? "✓ Selected Vehicle" : "Select for Trip Budget"}
        </button>
      </article>
    `;
  }).join("");

  const boatsHtml = BOAT_OPTIONS.filter((b) => b.id !== "none")
    .map((b) => {
      const isChosen = state.budget.boatId === b.id;
      return `
        <article class="card" style="${isChosen ? "border:1.5px solid var(--saffron);" : ""}">
          <span class="tag tag--gold">${b.capacity}</span>
          <h4 style="font-size:1.25rem; margin:8px 0 6px;">${b.name}</h4>
          <p style="font-size:0.84rem; color:var(--ink-muted); margin:0 0 10px;">${b.desc}</p>
          <table class="spec-table">
            <tr><td>Sunrise / Morning Private</td><td class="tabular">${formatMoney(b.sunriseInr, c)}</td></tr>
            <tr><td>Evening Ganga Aarti Charter</td><td class="tabular">${formatMoney(b.aartiInr, c)}</td></tr>
          </table>
          <button type="button" class="btn btn--sm ${isChosen ? "btn--gold" : "btn--outline"}" style="width:100%;" data-pick-boat="${b.id}">
            ${isChosen ? "✓ Selected Boat" : "Select Boat for Budget"}
          </button>
        </article>
      `;
    })
    .join("");

  const guideHtml = GUIDE_TIERS.map((g) => {
    const isChosen = state.budget.guideId === g.id;
    return `
      <article class="card" style="${isChosen ? "border:1.5px solid var(--saffron);" : ""}">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; margin-bottom:8px;">
          <span class="tag tag--gold">Licensed Guide</span>
          ${isChosen ? `<span class="tag tag--ok">✓ In Budget</span>` : ""}
        </div>
        <h3 style="font-size:1.26rem; margin-bottom:6px;">${g.name}</h3>
        <div class="price-highlight tabular" style="margin-bottom:8px;">${formatMoney(g.priceInr, c)} <small style="font-size:0.78rem; font-family:var(--font-sans); color:var(--ink-muted);">/ day or tour</small></div>
        <p style="font-size:0.83rem; font-weight:600; color:var(--ink-deep); margin:0 0 6px;">${g.bestFor}</p>
        <p style="font-size:0.82rem; color:var(--ink-muted); margin:0 0 14px;">${g.includes}</p>
        <button type="button" class="btn btn--sm ${isChosen ? "btn--gold" : "btn--outline"}" style="width:100%;" data-pick-guide="${g.id}">
          ${isChosen ? "✓ Selected Guide Tier" : "Choose Guide Package"}
        </button>
      </article>
    `;
  }).join("");

  root.innerHTML = `
    <h3 style="font-size:1.6rem; margin-bottom:14px;">1. Private Cars, Tempo Travellers, Luxury Bus & Local Autos</h3>
    <div class="grid-3" style="margin-bottom:30px;">${vehiclesHtml}</div>

    <h3 style="font-size:1.6rem; margin-bottom:14px;">2. Private Ganga Boats (Life Jackets Included)</h3>
    <div class="grid-3" style="margin-bottom:34px;">${boatsHtml}</div>

    <h3 style="font-size:1.6rem; margin-bottom:6px;">3. Ashok Kumar Sahu — Transparent Licensed Guide Tariffs</h3>
    <p style="font-size:0.9rem; color:var(--ink-muted); margin:0 0 16px;">
      Rates aligned with Ministry of Tourism licensed Varanasi standards & <strong>guidevaranasi.com</strong>. Excludes monument tickets (Sarnath ASI), Kashi Vishwanath Sugam Darshan (₹300), boat charters & parking actuals—all itemized cleanly in your budget summary below.
    </p>
    <div class="grid-4">${guideHtml}</div>
  `;

  root.querySelectorAll("[data-pick-vehicle]").forEach((btn) => {
    btn.addEventListener("click", () => { state.budget.vehicleId = btn.dataset.pickVehicle; notify(); });
  });
  root.querySelectorAll("[data-pick-boat]").forEach((btn) => {
    btn.addEventListener("click", () => { state.budget.boatId = btn.dataset.pickBoat; notify(); });
  });
  root.querySelectorAll("[data-pick-guide]").forEach((btn) => {
    btn.addEventListener("click", () => { state.budget.guideId = btn.dataset.pickGuide; notify(); });
  });
}

export function renderTopPackagesBanner() {
  const root = document.getElementById("top-packages-banner-root");
  if (!root) return;
  const c = state.currency;
  const cols = [CIRCUIT_COLUMNS.triangle, CIRCUIT_COLUMNS.grandGaya];

  root.innerHTML = `
    <div class="top-pkg-header">
      <div>
        <div class="eyebrow" style="margin-bottom:4px;">Complete Your Trip Alongside Varanasi</div>
        <h2 style="font-size:clamp(1.45rem, 2.8vw, 2rem); margin:0;">
          Add Full Ayodhya, Prayagraj &amp; Gaya Travel Packages
        </h2>
        <p style="font-size:0.88rem; color:var(--ink-muted); margin:4px 0 0; max-width:66ch;">
          Beyond Varanasi's 84 ghats, you can seamlessly extend your trip with our all-inclusive multi-city AC vehicle, hotel &amp; boat packages.
        </p>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <a href="#packages" class="btn btn--outline btn--sm">Compare Packages Below ↓</a>
        <a href="packages.html?v=8#custom-package-builder-root" class="btn btn--outline btn--sm">✨ Custom Days Package</a>
        <a href="packages.html?v=8${state.budget.circuitId === "maha-tirtha-6n7d" ? "&pkg=gaya" : ""}" class="btn btn--primary btn--sm">Open Full Package Guide ↗</a>
      </div>
    </div>

    <div class="top-pkg-grid">
      ${cols
        .map((pkg, idx) => {
          const isPicked = state.budget.circuitId === pkg.id;
          return `
            <article class="top-pkg-card ${idx === 1 ? "top-pkg-card--grand" : ""} ${isPicked ? "is-focused" : ""}" data-top-card-pkg="${pkg.id}" role="button" tabindex="0">
              <img src="${pkg.heroImage}" alt="${pkg.title}" class="top-pkg-card__img" />
              <div class="top-pkg-card__body">
                <div>
                  <span class="tag ${idx === 1 ? "tag--warn" : "tag--gold"}" style="margin-bottom:6px;">${pkg.badge}</span>
                  <h3 style="font-size:1.28rem; margin-bottom:3px;">${pkg.title}</h3>
                  <div style="font-size:0.8rem; color:var(--ink-muted); line-height:1.4;">${pkg.routeSummary}</div>
                </div>
                <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-top:10px; padding-top:10px; border-top:1px dashed var(--border-light);">
                  <span class="tabular" style="font-family:var(--font-display); font-size:1.35rem; font-weight:700; color:var(--saffron);">
                    ${formatMoney(pkg.pricePerPersonInr, c)} <small style="font-family:var(--font-sans); font-size:0.72rem; font-weight:500; color:var(--ink-muted);">/ person</small>
                  </span>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button type="button" class="btn btn--sm ${isPicked ? "btn--gold" : "btn--outline"}" data-top-pick-pkg="${pkg.id}">
                      ${isPicked ? "✓ Added" : "+ Add to Trip"}
                    </button>
                    <a href="packages.html?pkg=${pkg.slug}&v=8" class="btn btn--sm ${idx === 1 ? "btn--espresso" : "btn--primary"}">
                      Full Details →
                    </a>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;

  root.querySelectorAll("[data-top-card-pkg]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest("button")) return;
      state.budget.circuitId = card.dataset.topCardPkg;
      notify();
    });
  });

  root.querySelectorAll("[data-top-pick-pkg]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.budget.circuitId = btn.dataset.topPickPkg;
      notify();
    });
  });
}

export function renderCircuitsAndGaya() {
  const pkgRoot = document.getElementById("packages-root");
  if (!pkgRoot) return;
  const c = state.currency;

  const cols = [CIRCUIT_COLUMNS.triangle, CIRCUIT_COLUMNS.grandGaya];

  pkgRoot.innerHTML = `
    <div class="packages-two-col">
      ${cols
        .map((pkg, idx) => {
          const isPicked = state.budget.circuitId === pkg.id;
          return `
            <article class="pkg-preview-card ${idx === 1 ? "pkg-preview-card--grand" : ""} ${isPicked ? "is-focused" : ""}" data-preview-card-pkg="${pkg.id}" role="button" tabindex="0">
              <div class="pkg-preview-card__media">
                <img src="${pkg.heroImage}" alt="${pkg.title}" loading="lazy" />
                <span class="pkg-preview-card__badge">${pkg.badge}</span>
              </div>
              <div class="pkg-preview-card__body">
                <h3 style="font-size:1.68rem; margin-bottom:4px;">${pkg.title}</h3>
                <p style="font-size:0.86rem; font-weight:600; color:var(--saffron); margin:0 0 10px;">${pkg.subtitle}</p>
                <p style="font-size:0.9rem; color:var(--ink-body); margin:0 0 12px;">${pkg.packageSummary}</p>

                <div style="font-size:0.8rem; color:var(--ink-muted); padding:10px 12px; background:var(--bg-ivory); border-radius:10px; border:1px solid var(--border-light); margin-bottom:14px;">
                  <strong>Route:</strong> ${pkg.routeSummary}
                </div>

                <ul class="pkg-itinerary-list" style="margin:0 0 16px;">
                  ${pkg.teaserPoints.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>

                <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding-top:14px; border-top:1px solid var(--border-light);">
                  <div>
                    <div class="price-highlight tabular">${formatMoney(pkg.pricePerPersonInr, c)}</div>
                    <div style="font-size:0.75rem; color:var(--ink-muted);">per person (all-inclusive base)</div>
                  </div>
                  <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" class="btn btn--sm ${isPicked ? "btn--gold" : "btn--outline"}" data-pick-pkg="${pkg.id}">
                      ${isPicked ? "✓ In Budget" : "+ Add to Budget"}
                    </button>
                    <a href="packages.html?pkg=${pkg.slug}&v=8" class="btn btn--sm ${idx === 1 ? "btn--espresso" : "btn--primary"}">
                      View Full Package & Places →
                    </a>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;

  pkgRoot.querySelectorAll("[data-preview-card-pkg]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest("button")) return;
      state.budget.circuitId = card.dataset.previewCardPkg;
      notify();
    });
  });

  pkgRoot.querySelectorAll("[data-pick-pkg]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.budget.circuitId = btn.dataset.pickPkg;
      notify();
    });
  });
}

export function renderBudgetSummary() {
  const root = document.getElementById("budget-summary-root");
  if (!root) return;

  const b = state.budget;
  const c = state.currency;
  const d = computeBudgetBreakdown();
  const waHref = buildWhatsappBookingUrl();

  const hotelOptions = HOTELS.map(
    (h) => `<option value="${h.id}" ${b.hotelId === h.id ? "selected" : ""}>${h.name} (${formatMoney(h.rooms[0].rateInr, c)}+)</option>`
  ).join("");

  const activeHotel = HOTELS.find((h) => h.id === b.hotelId) || HOTELS[0];
  const roomOptions = activeHotel.rooms
    .map(
      (r, idx) => `<option value="${idx}" ${Number(b.roomIndex) === idx ? "selected" : ""}>${r.name} — ${formatMoney(r.rateInr, c)}/night</option>`
    )
    .join("");

  const vehicleOptions = FLEET_VEHICLES.map(
    (v) => `<option value="${v.id}" ${b.vehicleId === v.id ? "selected" : ""}>${v.name} — ${formatMoney(v.rate8hInr, c)}/day</option>`
  ).join("");

  const boatOptions = BOAT_OPTIONS.map(
    (x) => `<option value="${x.id}" ${b.boatId === x.id ? "selected" : ""}>${x.name} (${x.id === "none" ? formatMoney(0, c) : formatMoney(b.boatSlot === "aarti" ? x.aartiInr : x.sunriseInr, c)})</option>`
  ).join("");

  const guideOptions = GUIDE_TIERS.map(
    (g) => `<option value="${g.id}" ${b.guideId === g.id ? "selected" : ""}>${g.name} — ${formatMoney(g.priceInr, c)}</option>`
  ).join("");

  const circuitOptions = CIRCUIT_ADDONS.map(
    (x) => `<option value="${x.id}" ${b.circuitId === x.id ? "selected" : ""}>${x.name}${x.pricePerPersonInr ? ` (+${formatMoney(x.pricePerPersonInr, c)}/pax)` : ""}</option>`
  ).join("");

  root.innerHTML = `
    <div class="budget-grid">
      <div class="card">
        <h3 style="font-size:1.55rem; margin-bottom:14px;">Customize Your Kashi & Sacred Circuit Plan</h3>
        <div class="form-grid">
          <div class="field">
            <label for="b-adults">Adults (2 Guests / Room)</label>
            <input id="b-adults" type="number" min="1" max="45" value="${b.adults}" />
          </div>
          <div class="field">
            <label for="b-children">Children (Under 12)</label>
            <input id="b-children" type="number" min="0" max="20" value="${b.children}" />
          </div>
          <div class="field">
            <label for="b-nights">Nights in Varanasi</label>
            <input id="b-nights" type="number" min="1" max="14" value="${b.nights}" />
          </div>
          <div class="field">
            <label for="b-meals">Dining Preference</label>
            <select id="b-meals">
              <option value="local" ${b.mealStyle === "local" ? "selected" : ""}>Local Banarasi & Satvik (${formatMoney(750, c)}/pax/day)</option>
              <option value="mid" ${b.mealStyle === "mid" ? "selected" : ""}>Hotel Dining + Café (${formatMoney(1400, c)}/pax/day)</option>
              <option value="royal" ${b.mealStyle === "royal" ? "selected" : ""}>5-Star & Royal Thalis (${formatMoney(2600, c)}/pax/day)</option>
            </select>
          </div>
          <div class="field">
            <label for="b-hotel">Selected Varanasi Hotel</label>
            <select id="b-hotel">${hotelOptions}</select>
          </div>
          <div class="field">
            <label for="b-room">Room Category (${d.roomsNeeded} room/s)</label>
            <select id="b-room">${roomOptions}</select>
          </div>
          <div class="field">
            <label for="b-vehicle">Transport Vehicle</label>
            <select id="b-vehicle">${vehicleOptions}</select>
          </div>
          <div class="field">
            <label for="b-vdays">Vehicle Sightseeing Days</label>
            <input id="b-vdays" type="number" min="0" max="14" value="${b.vehicleDays}" />
          </div>
          <div class="field">
            <label for="b-boat">Ganga Boat Experience</label>
            <select id="b-boat">${boatOptions}</select>
          </div>
          <div class="field">
            <label for="b-boatslot">Boat Time Slot</label>
            <select id="b-boatslot">
              <option value="sunrise" ${b.boatSlot === "sunrise" ? "selected" : ""}>Sunrise Golden Hour Boat</option>
              <option value="aarti" ${b.boatSlot === "aarti" ? "selected" : ""}>Evening Ganga Aarti Charter</option>
            </select>
          </div>
          <div class="field">
            <label for="b-guide">Ashok's Guide Tier</label>
            <select id="b-guide">${guideOptions}</select>
          </div>
          <div class="field">
            <label for="b-gdays">Guided Days</label>
            <input id="b-gdays" type="number" min="1" max="14" value="${b.guideDays}" />
          </div>
        </div>

        <div class="field" style="margin-top:14px;">
          <label for="b-circuit">Optional Multi-City Package Add-On (UP Triangle / Gaya)</label>
          <select id="b-circuit">${circuitOptions}</select>
        </div>

        <label style="display:flex; align-items:center; gap:9px; margin-top:14px; font-size:0.88rem; font-weight:600; cursor:pointer;">
          <input id="b-airport" type="checkbox" ${b.airportTransfer ? "checked" : ""} />
          Include Round-Trip Airport / Station Pickup & Drop (${formatMoney(d.vehicle.airportTransferInr * 2, c)})
        </label>
      </div>

      <div class="receipt-card">
        <div class="eyebrow" style="margin-bottom:4px; color:var(--gold-bright);">Live Itemized Estimate (${c})</div>
        <h3 style="font-size:1.7rem; margin-bottom:14px;">All-In-One Trip Summary</h3>

        <div class="receipt-line">
          <span>🏨 Stay: ${d.hotel.name} (${d.roomsNeeded} rm × ${b.nights}n)</span>
          <strong class="tabular">${formatMoney(d.stayInr, c)}</strong>
        </div>
        <div class="receipt-line">
          <span>🍽️ Dining & Refreshments (${d.totalGuests} pax × ${b.nights}d)</span>
          <strong class="tabular">${formatMoney(d.diningInr, c)}</strong>
        </div>
        <div class="receipt-line">
          <span>🚘 Transport & Transfers (${b.vehicleDays}d${d.parkingInr ? ` + ${formatMoney(d.parkingInr, c)} off-site parking` : ""})</span>
          <strong class="tabular">${formatMoney(d.vehicleInr, c)}</strong>
        </div>
        <div class="receipt-line">
          <span>⛵ Private Boat (${d.boat.name})</span>
          <strong class="tabular">${formatMoney(d.boatInr, c)}</strong>
        </div>
        <div class="receipt-line">
          <span>🧭 Licensed Guide (${d.guide.name} × ${b.guideDays}d)</span>
          <strong class="tabular">${formatMoney(d.guideInr, c)}</strong>
        </div>
        <div class="receipt-line">
          <span>🚩 Circuit Package (${d.circuit.duration})</span>
          <strong class="tabular">${formatMoney(d.circuitInr, c)}</strong>
        </div>

        <div class="receipt-total">
          <div>
            <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; color:rgba(251,247,239,0.75);">Estimated Group Total</div>
            <div style="font-size:0.84rem; color:#f6d58f;">≈ <strong class="tabular">${formatMoney(d.perPersonInr, c)}</strong> per person (${d.totalGuests} travelers)</div>
          </div>
          <div class="receipt-total__num tabular">${formatMoney(d.subtotalInr, c)}</div>
        </div>

        <p style="font-size:0.76rem; color:rgba(251,247,239,0.74); margin:10px 0 16px;">
          * Transparent planning estimate. Excludes optional Kashi Vishwanath Sugam Darshan (₹300/pax), Sarnath ASI entry, and hotel GST/seasonal festival surges (Dev Deepawali / Maha Shivaratri).
        </p>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp" style="width:100%;">
            💬 Send This Exact Trip Budget to Ashok on WhatsApp
          </a>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <a href="tel:+919935288171" class="btn btn--gold btn--sm">📞 Call +91 99352 88171</a>
            <button type="button" class="btn btn--ghost-light btn--sm" id="copy-budget-btn">📋 Copy Itinerary Text</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const mobileAmt = document.getElementById("mobile-budget-amount");
  if (mobileAmt) mobileAmt.textContent = formatMoney(d.subtotalInr, c);
  const mobileWa = document.getElementById("mobile-wa-btn");
  if (mobileWa) mobileWa.href = waHref;

  const bindNum = (id, key, minVal) => {
    const el = root.querySelector(id);
    if (el) el.addEventListener("change", () => { state.budget[key] = Math.max(minVal, Number(el.value) || minVal); notify(); });
  };
  const bindSel = (id, key, extraFn) => {
    const el = root.querySelector(id);
    if (el) el.addEventListener("change", () => { state.budget[key] = el.value; if (extraFn) extraFn(); notify(); });
  };

  bindNum("#b-adults", "adults", 1);
  bindNum("#b-children", "children", 0);
  bindNum("#b-nights", "nights", 1);
  bindNum("#b-vdays", "vehicleDays", 0);
  bindNum("#b-gdays", "guideDays", 1);
  bindSel("#b-meals", "mealStyle");
  bindSel("#b-hotel", "hotelId", () => { state.budget.roomIndex = 0; state.activeHotelId = state.budget.hotelId; });
  bindSel("#b-room", "roomIndex", () => { state.budget.roomIndex = Number(state.budget.roomIndex); });
  bindSel("#b-vehicle", "vehicleId");
  bindSel("#b-boat", "boatId");
  bindSel("#b-boatslot", "boatSlot");
  bindSel("#b-guide", "guideId");
  bindSel("#b-circuit", "circuitId");

  const airportEl = root.querySelector("#b-airport");
  if (airportEl) airportEl.addEventListener("change", () => { state.budget.airportTransfer = airportEl.checked; notify(); });

  const copyBtn = root.querySelector("#copy-budget-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = decodeURIComponent(waHref.split("text=")[1] || "");
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "✓ Copied!";
        setTimeout(() => { copyBtn.textContent = "📋 Copy Itinerary Text"; }, 1800);
      } catch {
        copyBtn.textContent = "Use WhatsApp Button ↑";
      }
    });
  }
}