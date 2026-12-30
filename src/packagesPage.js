import { CIRCUIT_COLUMNS, DEEP_CIRCUIT_PLACES } from "./data/circuits.js?v=8";
import { FLEET_VEHICLES } from "./data/fleetAndGuide.js?v=8";
import { CURRENCIES, UI_STRINGS, INTL_WELCOME_CARDS, formatMoney } from "./i18n/translations.js?v=8";
import { state, subscribe, notify, savePrefs, buildWhatsappBookingUrl, computeCustomPackageBreakdown, buildCustomPkgWhatsappUrl } from "./state.js?v=8";

const params =
  typeof window !== "undefined" && typeof URLSearchParams !== "undefined"
    ? new URLSearchParams(window.location.search)
    : null;
const urlPkg = params?.get("pkg");
let selectedSlug =
  urlPkg === "gaya"
    ? "gaya"
    : urlPkg === "triangle"
    ? "triangle"
    : state.budget.circuitId === "maha-tirtha-6n7d"
    ? "gaya"
    : "triangle";

function applyUiTranslations() {
  const dict = UI_STRINGS[state.lang] || UI_STRINGS.en;
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  const triggerLabel = document.getElementById("locale-trigger-label");
  if (triggerLabel) {
    const cur = CURRENCIES[state.currency];
    triggerLabel.textContent = `${state.lang.toUpperCase()} · ${cur.symbol}`;
  }
}

function renderLocalePopover() {
  const pop = document.getElementById("locale-popover");
  if (!pop) return;

  const currenciesHtml = Object.values(CURRENCIES)
    .map(
      (c) => `
      <button type="button" class="choice-pill ${state.currency === c.code ? "is-active" : ""}" data-set-currency="${c.code}">
        ${c.symbol} ${c.code}
      </button>
    `
    )
    .join("");

  const intlHtml = INTL_WELCOME_CARDS.map((card) => {
    const msg = encodeURIComponent(`${card.greeting}\n\n(Multi-City Package Inquiry — Currency: ${state.currency})`);
    return `
      <div class="intl-card">
        <div class="intl-card__lang"><span>${card.name}</span><span>✓</span></div>
        <div style="font-size:0.72rem; font-weight:700; color:var(--ganga-teal); margin-bottom:4px;">${card.guideNote}</div>
        <p>${card.greeting}</p>
        <a href="https://wa.me/919935288171?text=${msg}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm" style="width:100%;">${card.cta}</a>
      </div>
    `;
  }).join("");

  pop.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <strong style="font-family:var(--font-display); font-size:1.3rem;">Language & Live Currency</strong>
      <button type="button" class="choice-pill" id="close-locale-pop">✕</button>
    </div>
    <div style="margin-bottom:16px;">
      <h4 class="locale-section-title">1. Live Currency Converter</h4>
      <div class="pill-group">${currenciesHtml}</div>
    </div>
    <div style="margin-bottom:16px;">
      <h4 class="locale-section-title">2. Interface Language Toggle</h4>
      <div class="pill-group">
        <button type="button" class="choice-pill ${state.lang === "en" ? "is-active" : ""}" data-set-lang="en">English (Global)</button>
        <button type="button" class="choice-pill ${state.lang === "hi" ? "is-active" : ""}" data-set-lang="hi">हिंदी (Hindi)</button>
      </div>
    </div>
    <div>
      <h4 class="locale-section-title">3. Welcome & Booking Cards (FR · ES · JP · DE)</h4>
      <div class="intl-cards">${intlHtml}</div>
    </div>
  `;

  pop.querySelector("#close-locale-pop")?.addEventListener("click", () => pop.classList.remove("is-open"));
  pop.querySelectorAll("[data-set-currency]").forEach((btn) => {
    btn.addEventListener("click", () => { state.currency = btn.dataset.setCurrency; notify(); });
  });
  pop.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => { state.lang = btn.dataset.setLang; notify(); });
  });
}

function openPlaceModal(place) {
  const modal = document.getElementById("place-backdrop-modal");
  if (!modal) return;
  modal.innerHTML = `
    <div class="backdrop-modal__panel" role="dialog" aria-modal="true" aria-labelledby="modal-place-title">
      <img class="backdrop-modal__bg" src="${place.image}" alt="${place.name}" />
      <div class="backdrop-modal__scrim"></div>
      <div class="backdrop-modal__content">
        <button type="button" class="modal-close" id="close-place-modal" aria-label="Close">✕</button>
        <div class="eyebrow" style="color:var(--gold-bright);">Pilgrimage Landmark Guide</div>
        <h2 id="modal-place-title" style="color:#fff; font-size:clamp(1.8rem, 4vw, 2.7rem); margin-bottom:10px;">${place.name}</h2>
        <p style="font-size:1.02rem; line-height:1.72; color:rgba(251,247,239,0.95); max-width:68ch;">${place.fullHistory}</p>

        <details class="modal-schedule-dropdown">
          <summary class="modal-schedule-dropdown__summary">
            <span>🕒 Entry &amp; Morning Timing, Closing / Break Schedule, Tickets &amp; Rules</span>
            <span class="modal-schedule-dropdown__chevron">View Details ▾</span>
          </summary>
          <div class="modal-meta-grid">
            <div class="modal-meta-box"><span>Entry &amp; Morning Timing</span><strong style="font-size:0.88rem;">${place.entryTime}</strong></div>
            <div class="modal-meta-box"><span>Closing / Break Schedule</span><strong style="font-size:0.88rem;">${place.closeTime}</strong></div>
            <div class="modal-meta-box"><span>Tickets &amp; Rules</span><strong style="font-size:0.88rem;">${place.entryFee}</strong></div>
          </div>
        </details>

        <div style="background:rgba(224,173,78,0.14); border:1px solid rgba(224,173,78,0.42); border-radius:14px; padding:14px 16px; margin-bottom:20px;">
          <strong style="color:#f6d58f; font-size:0.82rem; text-transform:uppercase; letter-spacing:0.08em;">Ashok's Guidance</strong>
          <p style="margin:5px 0 0; font-size:0.9rem; color:#fbf7ef;">${place.ashokTip}</p>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          ${
            place.officialUrl
              ? `<a href="${place.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--gold">🔗 ${place.officialLabel} ↗</a>`
              : ""
          }
          <a href="${buildWhatsappBookingUrl(`Namaste Ashok Ji! Please include ${place.name} in my pilgrimage package.`)}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">💬 Ask Ashok</a>
        </div>
      </div>
    </div>
  `;
  modal.classList.add("is-open");
  if (document.body?.style) document.body.style.overflow = "hidden";
  modal.querySelector("#close-place-modal")?.addEventListener("click", closePlaceModal);
  const schedDetails = modal.querySelector(".modal-schedule-dropdown");
  const schedChev = modal.querySelector(".modal-schedule-dropdown__chevron");
  schedDetails?.addEventListener("toggle", () => {
    if (schedChev) schedChev.textContent = schedDetails.open ? "Hide Details ▲" : "View Details ▾";
  });
}

function closePlaceModal() {
  const modal = document.getElementById("place-backdrop-modal");
  if (modal) modal.classList.remove("is-open");
  if (document.body?.style) document.body.style.overflow = "";
}

function switchPackageSlug(slug, shouldScroll = false) {
  if (!slug) return;
  selectedSlug = slug;
  if (window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("pkg", slug);
    window.history.replaceState({}, "", url.toString());
  }
  renderComparisonColumns();
  renderDeepPackageView();
  if (shouldScroll) {
    document.getElementById("packages-deep-root")?.scrollIntoView({ behavior: "smooth" });
  }
}

function renderComparisonColumns() {
  const root = document.getElementById("packages-comparison-root");
  if (!root) return;
  const c = state.currency;
  const cols = [CIRCUIT_COLUMNS.triangle, CIRCUIT_COLUMNS.grandGaya];

  root.innerHTML = `
    <div class="packages-two-col">
      ${cols
        .map((pkg, idx) => {
          const isActiveView = selectedSlug === pkg.slug;
          return `
            <article
              class="pkg-column ${idx === 1 ? "pkg-column--grand" : ""} ${isActiveView ? "is-focused" : ""}"
              data-card-pkg-slug="${pkg.slug}"
              role="button"
              tabindex="0"
              aria-pressed="${isActiveView}"
            >
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="tag ${idx === 1 ? "tag--warn" : "tag--gold"}">${pkg.badge}</span>
                ${isActiveView ? `<span class="tag tag--ok">✓ Viewing Details Below ↓</span>` : `<span class="tag">Click Card to Switch ↓</span>`}
              </div>
              <h2 style="font-size:1.82rem; margin:10px 0 4px;">${pkg.title}</h2>
              <p style="font-size:0.88rem; font-weight:600; color:var(--saffron); margin:0 0 12px;">${pkg.subtitle}</p>
              <p style="font-size:0.9rem; color:var(--ink-body); margin:0 0 14px;">${pkg.packageSummary}</p>

              <div style="background:var(--bg-ivory); border:1px solid var(--border-light); border-radius:12px; padding:12px 14px; margin-bottom:14px; font-size:0.82rem;">
                <div><strong>Circuit Route:</strong> ${pkg.routeSummary}</div>
                <div style="margin-top:6px;"><strong>Stays & Inclusions:</strong> ${pkg.staysNote}</div>
              </div>

              <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding-top:12px; border-top:1px solid var(--border-light);">
                <div>
                  <div class="price-highlight tabular">${formatMoney(pkg.pricePerPersonInr, c)}</div>
                  <div style="font-size:0.75rem; color:var(--ink-muted);">per person (min 2 travelers)</div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                  <button type="button" class="btn btn--sm ${isActiveView ? "btn--gold" : "btn--outline"}" data-select-pkg-view="${pkg.slug}">
                    ${isActiveView ? "✓ Deep Guide Open" : "Inspect Full Guide ↓"}
                  </button>
                  <button type="button" class="btn btn--sm ${idx === 1 ? "btn--espresso" : "btn--primary"}" data-use-pkg-budget="${pkg.id}">
                    Select & Open Budget →
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;

  root.querySelectorAll("[data-card-pkg-slug]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-use-pkg-budget]")) return;
      if (e.target.closest("[data-select-pkg-view]")) return;
      switchPackageSlug(card.dataset.cardPkgSlug, false);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        switchPackageSlug(card.dataset.cardPkgSlug, false);
      }
    });
  });

  root.querySelectorAll("[data-select-pkg-view]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchPackageSlug(btn.dataset.selectPkgView, true);
    });
  });

  root.querySelectorAll("[data-use-pkg-budget]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.budget.circuitId = btn.dataset.usePkgBudget;
      savePrefs();
      window.location.href = "index.html?v=8#trip-budget";
    });
  });
}

function renderCustomPackageBuilder() {
  const root = document.getElementById("custom-package-builder-root");
  if (!root) return;

  const p = state.customPkg;
  const c = state.currency;
  const d = computeCustomPackageBreakdown();
  const waHref = buildCustomPkgWhatsappUrl();

  const cityInputs = [
    { key: "varanasiDays", label: "Varanasi & Sarnath", sub: "Ghats, Vishwanath, Aarti", val: d.vnsDays, max: 10 },
    { key: "prayagrajDays", label: "Prayagraj", sub: "Triveni Sangam & Temples", val: d.prgDays, max: 5 },
    { key: "ayodhyaDays", label: "Ayodhya Dham", sub: "Ram Mandir & Saryu Aarti", val: d.ayoDays, max: 7 },
    { key: "gayaDays", label: "Gaya & Bodh Gaya", sub: "Vishnupad Pind Daan & Mahabodhi", val: d.gayDays, max: 7 }
  ];

  const highwayVehicles = FLEET_VEHICLES.filter((v) => v.outstationPerKmInr > 0);
  const vehicleOptions = highwayVehicles
    .map(
      (v) =>
        `<option value="${v.id}" ${p.vehicleId === v.id ? "selected" : ""}>${v.name} (${formatMoney(v.outstationPerKmInr, c)}/km)</option>`
    )
    .join("");

  root.innerHTML = `
    <div style="margin-bottom:18px; padding-top:16px; border-top:1px solid var(--border-gold);">
      <div class="eyebrow" style="margin-bottom:4px;">Customize Number of Days Per City</div>
      <h2 style="font-size:clamp(1.7rem, 3.4vw, 2.35rem);">Build &amp; Book Your Custom Multi-City Travel Package</h2>
      <p style="font-size:0.9rem; color:var(--ink-muted); margin:4px 0 0; max-width:74ch;">
        Choose exactly how many days you want in Varanasi, Ayodhya, Prayagraj, and Gaya (set <strong>0 days</strong> for any city you wish to skip)—then pick your hotel tier, AC vehicle, boats, and guide to send your custom package straight to Ashok.
      </p>
    </div>

    <div class="budget-grid">
      <div class="card">
        <h3 style="font-size:1.45rem; margin-bottom:12px;">1. Days to Visit Each City</h3>
        <div class="custom-city-days-grid">
          ${cityInputs
            .map(
              (city) => `
              <div class="city-day-box ${city.val > 0 ? "is-active" : ""}">
                <div>
                  <strong style="font-size:0.95rem; color:var(--ink-deep); display:block;">${city.label}</strong>
                  <span style="font-size:0.74rem; color:var(--ink-muted);">${city.sub}</span>
                </div>
                <div class="stepper-row">
                  <button type="button" class="stepper-btn" data-step-city="${city.key}:-1:${city.max}" aria-label="Decrease ${city.label} days">−</button>
                  <span class="stepper-val tabular">${city.val} <small>${city.val === 1 ? "day" : "days"}</small></span>
                  <button type="button" class="stepper-btn" data-step-city="${city.key}:1:${city.max}" aria-label="Increase ${city.label} days">+</button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>

        <h3 style="font-size:1.38rem; margin:20px 0 12px;">2. Travelers, Stays &amp; Transport Preferences</h3>
        <div class="form-grid">
          <div class="field">
            <label for="cp-adults">Adults (2 Guests / Room)</label>
            <input id="cp-adults" type="number" min="1" max="45" value="${d.adults}" />
          </div>
          <div class="field">
            <label for="cp-children">Children (Under 12)</label>
            <input id="cp-children" type="number" min="0" max="20" value="${d.children}" />
          </div>
          <div class="field">
            <label for="cp-hotel">Hotel Standard Across Cities</label>
            <select id="cp-hotel">
              <option value="comfort" ${p.hotelTier === "comfort" ? "selected" : ""}>3-Star Comfort (${formatMoney(3800, c)}/rm/night)</option>
              <option value="heritage" ${p.hotelTier === "heritage" ? "selected" : ""}>4-Star Heritage / Boutique (${formatMoney(7200, c)}/rm/night)</option>
              <option value="luxury" ${p.hotelTier === "luxury" ? "selected" : ""}>5-Star Luxury (${formatMoney(15500, c)}/rm/night)</option>
            </select>
          </div>
          <div class="field">
            <label for="cp-meals">Daily Meals Allowance</label>
            <select id="cp-meals">
              <option value="local" ${p.mealStyle === "local" ? "selected" : ""}>Local Banarasi &amp; Satvik (${formatMoney(750, c)}/pax/day)</option>
              <option value="mid" ${p.mealStyle === "mid" ? "selected" : ""}>Comfort Hotel Dining (${formatMoney(1400, c)}/pax/day)</option>
              <option value="royal" ${p.mealStyle === "royal" ? "selected" : ""}>Fine Dining &amp; Thalis (${formatMoney(2600, c)}/pax/day)</option>
            </select>
          </div>
          <div class="field">
            <label for="cp-vehicle">Private AC Highway Vehicle</label>
            <select id="cp-vehicle">${vehicleOptions}</select>
          </div>
          <div class="field">
            <label for="cp-boat">River Boat Rides</label>
            <select id="cp-boat">
              <option value="none" ${p.boatPlan === "none" ? "selected" : ""}>No Boat Rides</option>
              <option value="basic" ${p.boatPlan === "basic" ? "selected" : ""}>Sunrise Ganga Boat + Sangam Boat</option>
              <option value="deluxe" ${p.boatPlan === "deluxe" ? "selected" : ""}>Ganga Sunrise + Aarti + Sangam Boat</option>
            </select>
          </div>
          <div class="field" style="grid-column:1 / -1;">
            <label for="cp-guide">Ashok Kumar Sahu — Licensed Guide Coverage</label>
            <select id="cp-guide">
              <option value="none" ${p.guideScope === "none" ? "selected" : ""}>Transport &amp; Stays Only (No Guide)</option>
              <option value="vns-plus-support" ${p.guideScope === "vns-plus-support" ? "selected" : ""}>Varanasi &amp; Sarnath Guided + Outstation Phone Support</option>
              <option value="full-companion" ${p.guideScope === "full-companion" ? "selected" : ""}>Full Multi-City Companion Guide (EN / HI)</option>
              <option value="foreign-companion" ${p.guideScope === "foreign-companion" ? "selected" : ""}>Foreign Language Companion (FR / ES / DE / JP)</option>
            </select>
          </div>
        </div>

        ${
          d.gayDays > 0
            ? `
          <label style="display:flex; align-items:center; gap:9px; margin-top:14px; font-size:0.88rem; font-weight:600; cursor:pointer;">
            <input id="cp-pind" type="checkbox" ${p.includePindDaan ? "checked" : ""} />
            Include Gaya Ji Vishnupad Pind Daan Samagri &amp; Vetted Gayawal Panda Estimate (+${formatMoney(4500, c)})
          </label>
        `
            : ""
        }
      </div>

      <div class="receipt-card">
        <div class="eyebrow" style="margin-bottom:4px; color:var(--gold-bright);">Live Custom Package Quote (${c})</div>
        <h3 style="font-size:1.68rem; margin-bottom:6px;">Your Custom Circuit Summary</h3>
        <div style="font-size:0.83rem; color:#f6d58f; margin-bottom:14px; line-height:1.45;">
          ${d.routeLabel} • <strong>${d.totalDays} Days / ${d.totalNights} Nights</strong>
        </div>

        ${
          d.totalDays === 0
            ? `<p style="color:#ffd8b0; font-size:0.9rem;">Select at least 1 day in Varanasi, Prayagraj, Ayodhya, or Gaya on the left to calculate your custom travel package.</p>`
            : `
          <div class="receipt-line">
            <span>🏨 Multi-City Stays (${d.roomsNeeded} rm × ${d.totalNights}n)</span>
            <strong class="tabular">${formatMoney(d.stayInr, c)}</strong>
          </div>
          <div class="receipt-line">
            <span>🍲 Daily Meals (${d.totalGuests} pax × ${d.totalDays}d)</span>
            <strong class="tabular">${formatMoney(d.mealsInr, c)}</strong>
          </div>
          <div class="receipt-line">
            <span>🚘 ${d.vehicle.name} (~${d.estKm} km)</span>
            <strong class="tabular">${formatMoney(d.vehicleInr, c)}</strong>
          </div>
          <div class="receipt-line">
            <span>⛵ Ganga &amp; Sangam Boats</span>
            <strong class="tabular">${formatMoney(d.boatsInr, c)}</strong>
          </div>
          <div class="receipt-line">
            <span>🧭 Licensed Guide Services</span>
            <strong class="tabular">${formatMoney(d.guideInr, c)}</strong>
          </div>
          ${
            d.pindDaanInr
              ? `<div class="receipt-line"><span>🪔 Gaya Ji Pind Daan Estimate</span><strong class="tabular">${formatMoney(d.pindDaanInr, c)}</strong></div>`
              : ""
          }

          <div class="receipt-total">
            <div>
              <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; color:rgba(251,247,239,0.75);">Custom Package Total</div>
              <div style="font-size:0.84rem; color:#f6d58f;">≈ <strong class="tabular">${formatMoney(d.perPersonInr, c)}</strong> per person (${d.totalGuests} travelers)</div>
            </div>
            <div class="receipt-total__num tabular">${formatMoney(d.subtotalInr, c)}</div>
          </div>

          <p style="font-size:0.76rem; color:rgba(251,247,239,0.74); margin:10px 0 16px;">
            * Transparent custom estimate covering multi-city stays, highway transport (min 250 km/day billing), and guiding. Monument tickets &amp; Sugam Darshan actuals.
          </p>

          <div style="display:flex; flex-direction:column; gap:10px;">
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp" style="width:100%;">
              💬 Book Custom Package on WhatsApp
            </a>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <a href="tel:+919935288171" class="btn btn--gold btn--sm">📞 Call +91 99352 88171</a>
              <button type="button" class="btn btn--ghost-light btn--sm" id="copy-custom-pkg-btn">📋 Copy Custom Plan</button>
            </div>
          </div>
        `
        }
      </div>
    </div>
  `;

  root.querySelectorAll("[data-step-city]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [key, deltaStr, maxStr] = btn.dataset.stepCity.split(":");
      const cur = Number(state.customPkg[key]) || 0;
      const next = Math.max(0, Math.min(Number(maxStr), cur + Number(deltaStr)));
      state.customPkg[key] = next;
      notify();
    });
  });

  const bindNum = (id, key, minVal) => {
    const el = root.querySelector(id);
    if (el) {
      el.addEventListener("change", () => {
        state.customPkg[key] = Math.max(minVal, Number(el.value) || minVal);
        notify();
      });
    }
  };
  const bindSel = (id, key) => {
    const el = root.querySelector(id);
    if (el) {
      el.addEventListener("change", () => {
        state.customPkg[key] = el.value;
        notify();
      });
    }
  };

  bindNum("#cp-adults", "adults", 1);
  bindNum("#cp-children", "children", 0);
  bindSel("#cp-hotel", "hotelTier");
  bindSel("#cp-meals", "mealStyle");
  bindSel("#cp-vehicle", "vehicleId");
  bindSel("#cp-boat", "boatPlan");
  bindSel("#cp-guide", "guideScope");

  root.querySelector("#cp-pind")?.addEventListener("change", (e) => {
    state.customPkg.includePindDaan = e.target.checked;
    notify();
  });

  const copyBtn = root.querySelector("#copy-custom-pkg-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = decodeURIComponent(waHref.split("text=")[1] || "");
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "✓ Copied!";
        setTimeout(() => {
          copyBtn.textContent = "📋 Copy Custom Plan";
        }, 1800);
      } catch {
        copyBtn.textContent = "Use WhatsApp Button ↑";
      }
    });
  }
}

function renderDeepPackageView() {
  const root = document.getElementById("packages-deep-root");
  if (!root) return;
  const c = state.currency;
  const pkg = selectedSlug === "gaya" ? CIRCUIT_COLUMNS.grandGaya : CIRCUIT_COLUMNS.triangle;

  const mobilePrice = document.getElementById("mobile-pkg-price");
  if (mobilePrice) mobilePrice.textContent = formatMoney(pkg.pricePerPersonInr, c);

  const allPlaces = [
    ...DEEP_CIRCUIT_PLACES.varanasi,
    ...DEEP_CIRCUIT_PLACES.prayagraj,
    ...DEEP_CIRCUIT_PLACES.ayodhya,
    ...DEEP_CIRCUIT_PLACES.gaya
  ];

  root.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:14px; margin-bottom:20px; padding-top:16px; border-top:1px solid var(--border-gold);">
      <div>
        <div class="eyebrow">Full Itinerary & Every Place to Visit</div>
        <h2 style="font-size:clamp(1.7rem, 3.5vw, 2.4rem);">${pkg.title}</h2>
      </div>
      <div class="pill-group">
        <button type="button" class="choice-pill ${selectedSlug === "triangle" ? "is-active" : ""}" data-switch-deep="triangle">
          1. Varanasi + Ayodhya + Prayagraj
        </button>
        <button type="button" class="choice-pill ${selectedSlug === "gaya" ? "is-active" : ""}" data-switch-deep="gaya">
          2. Varanasi + Ayodhya + Prayagraj + Gaya
        </button>
      </div>
    </div>

    <!-- Clean Day-by-Day Grid -->
    <div class="card">
      <div class="eyebrow" style="margin-bottom:4px;">Day-by-Day Travel Package Schedule</div>
      <h3 style="font-size:1.45rem; margin-bottom:6px;">${pkg.routeSummary}</h3>
      <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 8px;">${pkg.staysNote}</p>

      <div class="pkg-timeline-grid">
        ${pkg.dayByDay
          .map(
            (d) => `
            <div class="pkg-day-card">
              <div style="font-size:0.74rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--saffron);">${d.day}</div>
              <strong style="font-size:1rem; color:var(--ink-deep); display:block; margin:2px 0 4px;">${d.title}</strong>
              <p style="font-size:0.84rem; color:var(--ink-body); margin:0; line-height:1.5;">${d.desc}</p>
            </div>
          `
          )
          .join("")}
      </div>
    </div>

    <!-- Every City & Place to Visit in Spacious Visual Cards -->
    ${pkg.citySections
      .map(
        (sec) => `
        <section class="pkg-city-section">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:10px;">
            <div>
              <div class="eyebrow" style="margin-bottom:2px;">${sec.distNote}</div>
              <h3 style="font-size:1.6rem;">Places to Visit in ${sec.city}</h3>
            </div>
            <span style="font-size:0.8rem; color:var(--ink-muted);">Tap any photo for full history, timings &amp; tips</span>
          </div>

          <div class="pkg-city-places-grid">
            ${sec.places
              .map(
                (p) => `
                <article class="pkg-deep-place-card">
                  <img
                    src="${p.image}"
                    alt="${p.name}"
                    class="pkg-deep-place-card__img"
                    loading="lazy"
                    data-open-deep-place="${p.id}"
                  />
                  <div class="pkg-deep-place-card__body">
                    <div>
                      <span class="tag tag--gold" style="margin-bottom:6px;">${p.hoursShort}</span>
                      <h4 style="font-size:1.22rem; margin-bottom:5px;">${p.name}</h4>
                      <p style="font-size:0.83rem; color:var(--ink-body); margin:0 0 8px; line-height:1.52;">${p.fullHistory}</p>
                    </div>
                    <div style="padding-top:8px; border-top:1px dashed var(--border-light); font-size:0.78rem;">
                      <div style="color:var(--ink-muted); margin-bottom:6px;"><strong>Fee / Note:</strong> ${p.entryFee}</div>
                      ${
                        p.officialUrl
                          ? `<a href="${p.officialUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:700; color:var(--saffron); text-decoration:none;">🔗 ${p.officialLabel} ↗</a>`
                          : `<span style="font-weight:600; color:var(--ganga-teal);">✓ Free / Gate Entry — Tap photo for full guide</span>`
                      }
                    </div>
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        </section>
      `
      )
      .join("")}

    <!-- Bottom Booking & Trip Budget Sync Bar -->
    <div class="receipt-card" style="margin-top:26px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:18px;">
      <div>
        <div class="eyebrow" style="color:var(--gold-bright); margin-bottom:4px;">Ready to Customize Hotels, Car & Travelers?</div>
        <h3 style="font-size:1.65rem; margin-bottom:4px;">${pkg.title} — ${formatMoney(pkg.pricePerPersonInr, c)} / person</h3>
        <p style="margin:0; font-size:0.86rem; color:rgba(251,247,239,0.82);">Add this circuit straight into the All-in-One Trip Budget Calculator or message Ashok directly on WhatsApp.</p>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <button type="button" class="btn btn--gold" id="deep-add-go-budget">
          Select & Open Trip Budget →
        </button>
        <a
          href="${buildWhatsappBookingUrl(`Namaste Ashok Ji! I want to book ${pkg.title} (${formatMoney(pkg.pricePerPersonInr, c)}/person base).`)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--whatsapp"
        >
          💬 Book on WhatsApp
        </a>
      </div>
    </div>
  `;

  root.querySelectorAll("[data-switch-deep]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPackageSlug(btn.dataset.switchDeep, false);
    });
  });

  root.querySelectorAll("[data-open-deep-place]").forEach((img) => {
    img.addEventListener("click", () => {
      const found = allPlaces.find((x) => x.id === img.dataset.openDeepPlace);
      if (found) openPlaceModal(found);
    });
  });

  root.querySelector("#deep-add-go-budget")?.addEventListener("click", () => {
    state.budget.circuitId = pkg.id;
    savePrefs();
    window.location.href = "index.html?v=8#trip-budget";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.getElementById("locale-trigger-btn");
  const pop = document.getElementById("locale-popover");
  if (trigger && pop) {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      pop.classList.toggle("is-open");
    });
    document.addEventListener("click", (e) => {
      if (pop.classList.contains("is-open") && !pop.contains(e.target) && e.target !== trigger) {
        pop.classList.remove("is-open");
      }
    });
  }

  const modal = document.getElementById("place-backdrop-modal");
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closePlaceModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePlaceModal();
      pop?.classList.remove("is-open");
    }
  });

  subscribe(() => {
    applyUiTranslations();
    renderLocalePopover();
    renderComparisonColumns();
    renderCustomPackageBuilder();
    renderDeepPackageView();
  });

  applyUiTranslations();
  renderLocalePopover();
  renderComparisonColumns();
  renderCustomPackageBuilder();
  renderDeepPackageView();

  if (window.location?.hash) {
    const scrollToHash = () => {
      try {
        const target = document.querySelector(window.location.hash);
        if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      } catch {
        // ignore invalid hash
      }
    };
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => setTimeout(scrollToHash, 50));
    } else {
      scrollToHash();
    }
  }
});