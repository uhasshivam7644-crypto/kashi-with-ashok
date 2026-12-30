import { VARANASI_PLACES, UNIFIED_GHATS_PLACE } from "./data/places.js?v=8";
import { GHATS_84, FAMOUS_GHAT_ORDERS } from "./data/ghats84.js?v=8";
import { CURRENCIES, UI_STRINGS, INTL_WELCOME_CARDS } from "./i18n/translations.js?v=8";
import { state, subscribe, notify, buildWhatsappBookingUrl } from "./state.js?v=8";
import { initGhatsSlider3D } from "./components/ghatsSlider3D.js?v=8";
import { renderHotelsAndSidebar } from "./components/hotelsAndMap.js?v=8";
import { renderFleetAndGuide, renderTopPackagesBanner, renderCircuitsAndGaya, renderBudgetSummary } from "./components/budgetAndCircuits.js?v=8";

const HERO_SLIDES = [
  {
    image: "assets/images/hero-ghats.jpg",
    location: "Ganga Ghats, Varanasi",
    titleTop: "Discover the soul of",
    titleEm: "Varanasi."
  },
  {
    image: "assets/images/ganga-aarti.jpg",
    location: "Dashashwamedh Ganga Aarti",
    titleTop: "Witness sacred light at",
    titleEm: "Golden Hour."
  },
  {
    image: "assets/images/kashi-corridor.jpg",
    location: "Shri Kashi Vishwanath Dham",
    titleTop: "Walk ancient lanes with",
    titleEm: "Quiet Peace."
  }
];

const REVIEWS = [
  {
    author: "Bob Zandieh · USA",
    quote: "His prompt, professional, courteous, and informative service was exceptional."
  },
  {
    author: "Claire & Marc Dubois · France (French Tour)",
    quote: "Ashok guided us in fluent French through dawn rituals at Assi Ghat and Sarnath with zero forced shopping stops."
  },
  {
    author: "Raghavendra Kulkarni · Bengaluru (Family)",
    quote: "With elderly parents, Ashok arranged our boat, Sugam Darshan, and wheelchair-friendly hotel access seamlessly."
  },
  {
    author: "Dr. Meera Patel · London, UK (NRI)",
    quote: "From Innova transfers to arranging transparent Vishnupad Pind Daan in Gaya, Ashok treated us like family."
  }
];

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

function renderHeroAndGuideStrip() {
  const slide = HERO_SLIDES[state.heroSlide] || HERO_SLIDES[0];
  const imgEl = document.getElementById("hero-slide-img");
  const titleEl = document.getElementById("hero-slide-title");
  const locEl = document.getElementById("hero-slide-loc");
  const countEl = document.getElementById("hero-slide-count");

  if (imgEl) imgEl.src = slide.image;
  if (titleEl) titleEl.innerHTML = `${slide.titleTop} <em>${slide.titleEm}</em>`;
  if (locEl) locEl.textContent = `📍 ${slide.location}`;
  if (countEl) countEl.textContent = `0${state.heroSlide + 1} / 0${HERO_SLIDES.length}`;

  const rev = REVIEWS[state.reviewIndex] || REVIEWS[0];
  const quoteEl = document.getElementById("guide-review-quote");
  const authorEl = document.getElementById("guide-review-author");
  if (quoteEl) quoteEl.textContent = rev.quote;
  if (authorEl) authorEl.textContent = rev.author;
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
    const msg = encodeURIComponent(`${card.greeting}\n\n(Inquiry from guidevaranasi website — Currency: ${state.currency})`);
    return `
      <div class="intl-card">
        <div class="intl-card__lang">
          <span>${card.name}</span>
          <span>✓</span>
        </div>
        <div style="font-size:0.72rem; font-weight:700; color:var(--ganga-teal); margin-bottom:4px;">${card.guideNote}</div>
        <p>${card.greeting}</p>
        <a href="https://wa.me/919935288171?text=${msg}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm" style="width:100%;">
          ${card.cta}
        </a>
      </div>
    `;
  }).join("");

  pop.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <strong style="font-family:var(--font-display); font-size:1.3rem;">Language & Live Currency</strong>
      <button type="button" class="choice-pill" id="close-locale-pop">✕</button>
    </div>

    <div style="margin-bottom:16px;">
      <h4 class="locale-section-title">1. Live Currency Converter (Hotels, Cabs, Menus & Total Budget)</h4>
      <div class="pill-group">${currenciesHtml}</div>
      <div style="font-size:0.74rem; color:var(--ink-muted); margin-top:6px;">
        Approx. conversion benchmark: 1 USD ≈ ₹93.45 • 1 EUR ≈ ₹100.60 • 1 GBP ≈ ₹119.00
      </div>
    </div>

    <div style="margin-bottom:16px;">
      <h4 class="locale-section-title">2. Interface Language Toggle (Full Page)</h4>
      <div class="pill-group">
        <button type="button" class="choice-pill ${state.lang === "en" ? "is-active" : ""}" data-set-lang="en">English (Global)</button>
        <button type="button" class="choice-pill ${state.lang === "hi" ? "is-active" : ""}" data-set-lang="hi">हिंदी (Hindi / Devanagari)</button>
      </div>
    </div>

    <div>
      <h4 class="locale-section-title">3. Welcome & Direct Booking Cards (FR • ES • JP • DE)</h4>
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

function renderUnifiedGhatsAndPlaces() {
  const ghatRoot = document.getElementById("unified-ghats-root");
  const placesRoot = document.getElementById("places-grid-root");

  if (ghatRoot) {
    const famousGhats = GHATS_84.filter((g) => FAMOUS_GHAT_ORDERS.includes(g.order));
    const selectedGhat = famousGhats.find((g) => g.order === Number(state.selectedDropdownGhatOrder)) || famousGhats.find((g) => g.order === 41) || famousGhats[0];
    const isSummer = state.season === "summer";
    const slots = isSummer
      ? [
          { title: "Subah-e-Banaras (Assi Ghat)", time: "4:50 AM – 7:00 AM", note: "Apr–Sep earlier sunrise; Vedic chanting, morning Aarti & yoga." },
          { title: "Dashashwamedh Ganga Aarti", time: "6:45 PM – 7:30 PM", note: "Starts ~45–60 min later at summer sunset. Board boat by 6:05 PM." },
          { title: "Sunrise Boat & Corridor", time: "Boat 5:00 AM • Temple 2:30 AM–11 PM", note: "Midday break 12–4 PM when afternoon sun is high." }
        ]
      : [
          { title: "Subah-e-Banaras (Assi Ghat)", time: "5:40 AM – 7:45 AM", note: "Oct–Mar later sunrise (~50 min shift); crisp morning river mist." },
          { title: "Dashashwamedh Ganga Aarti", time: "6:00 PM – 6:45 PM", note: "Starts ~45–60 min earlier right at dusk! Board boat by 4:45 PM." },
          { title: "Sunrise Boat & Corridor", time: "Boat 6:00 AM • Temple 2:30 AM–11 PM", note: "Peak festival season (Dev Deepawali & Maha Shivaratri)." }
        ];

    const ghatOptionsHtml = famousGhats
      .map(
        (g) => `<option value="${g.order}" ${g.order === selectedGhat.order ? "selected" : ""}>${g.name} (${g.hi}) — ${g.category}</option>`
      )
      .join("");

    ghatRoot.innerHTML = `
      <div class="ghats-unified-card">
        <div class="ghats-unified-grid">
          <div class="ghats-unified-photo" id="open-unified-ghats-modal" role="button" tabindex="0">
            <img src="${selectedGhat.image}" alt="${selectedGhat.name}, Varanasi" />
            <div class="ghats-unified-photo__scrim">
              <span class="place-card__hours">Famous Ghats of Kashi • Assi to Namo</span>
              <div>
                <h3 style="color:#fff; font-size:1.75rem; margin-bottom:4px;">Ghats of Varanasi</h3>
                <p style="font-size:0.84rem; color:rgba(251,247,239,0.88); margin:0 0 8px;">
                  Selected: <strong>${selectedGhat.name}</strong> (${selectedGhat.hi})
                </p>
                <span style="font-size:0.78rem; color:#f6d58f; font-weight:700;">Tap photo for full Ghats overview & official link →</span>
              </div>
            </div>
          </div>

          <div class="ghats-unified-body">
            <div class="eyebrow" style="margin-bottom:4px;">Famous Ghats + Seasonal Ritual Clock</div>
            <h3 style="font-size:1.5rem; margin-bottom:8px;">Famous Ghats & Seasonal Aarti Timings</h3>

            <!-- Famous Ghats Dropdown inside Places section -->
            <div class="ghat-dropdown-box">
              <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
                <label for="places-ghat-select" style="font-size:0.78rem; font-weight:700; color:var(--ink-deep);">
                  Choose a Famous Varanasi Ghat (${famousGhats.length} Highlights):
                </label>
                <a href="#ghats-84" style="font-size:0.75rem; font-weight:700; color:var(--saffron); text-decoration:none;">
                  All 84 in 3D ↓
                </a>
              </div>
              <select id="places-ghat-select" class="ghat-dropdown-select">${ghatOptionsHtml}</select>
              <div style="margin-top:10px; font-size:0.85rem; color:var(--ink-body);">
                <strong style="color:var(--saffron);">${selectedGhat.name}</strong> · <em>${selectedGhat.patron}</em>
                <p style="margin:4px 0 0; font-size:0.83rem;">${selectedGhat.desc}</p>
              </div>
            </div>

            <!-- Screenshot 2 Seasonal Ritual Clock moved exclusively inside this Ghats column -->
            <div class="season-inline-box">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-family:var(--font-display); font-size:1.15rem; color:var(--ink-deep);">
                    ${isSummer ? "☀️ Summer Ghat Timings (Apr–Sep)" : "🪔 Winter Ghat Timings (Oct–Mar)"}
                  </strong>
                  <div style="font-size:0.76rem; color:var(--ink-muted);">Subah-e-Banaras & Ganga Aarti shift 45–60 min by season</div>
                </div>
                <div class="season-switch" role="tablist">
                  <button type="button" class="${isSummer ? "is-active" : ""}" data-set-season="summer">☀️ Summer</button>
                  <button type="button" class="${!isSummer ? "is-active" : ""}" data-set-season="winter">❄️ Winter</button>
                </div>
              </div>

              <div class="timing-inline-grid">
                ${slots
                  .map(
                    (s) => `
                    <div class="timing-mini">
                      <div style="font-size:0.72rem; font-weight:700; color:var(--ganga-teal);">${s.title}</div>
                      <div class="timing-mini__time">${s.time}</div>
                      <div style="font-size:0.74rem; color:var(--ink-muted); line-height:1.4;">${s.note}</div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const openGhatsModalBtn = ghatRoot.querySelector("#open-unified-ghats-modal");
    openGhatsModalBtn?.addEventListener("click", () => openPlaceModal(UNIFIED_GHATS_PLACE));
    openGhatsModalBtn?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPlaceModal(UNIFIED_GHATS_PLACE);
      }
    });
    ghatRoot.querySelector("#places-ghat-select")?.addEventListener("change", (e) => {
      state.selectedDropdownGhatOrder = Number(e.target.value);
      renderUnifiedGhatsAndPlaces();
    });
    ghatRoot.querySelectorAll("[data-set-season]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.season = btn.dataset.setSeason;
        renderUnifiedGhatsAndPlaces();
      });
    });
  }

  if (placesRoot) {
    placesRoot.innerHTML = VARANASI_PLACES.map(
      (p) => `
      <button type="button" class="place-card" data-place-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="place-card__scrim">
          <span class="place-card__hours">${p.hoursShort}</span>
          <div>
            <h3 class="place-card__name">${p.name}</h3>
            <div class="place-card__tap">${p.officialUrl ? "Tap photo for history &amp; official booking →" : "Tap photo for full history &amp; timings →"}</div>
          </div>
        </div>
      </button>
    `
    ).join("");

    placesRoot.querySelectorAll("[data-place-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const place = VARANASI_PLACES.find((x) => x.id === card.dataset.placeId);
        if (place) openPlaceModal(place);
      });
    });
  }
}

function openPlaceModal(place) {
  const modal = document.getElementById("place-backdrop-modal");
  if (!modal) return;
  state.activePlaceModal = place;

  modal.innerHTML = `
    <div class="backdrop-modal__panel" role="dialog" aria-modal="true" aria-labelledby="modal-place-title">
      <img class="backdrop-modal__bg" src="${place.image}" alt="${place.name}" />
      <div class="backdrop-modal__scrim"></div>
      <div class="backdrop-modal__content">
        <button type="button" class="modal-close" id="close-place-modal" aria-label="Close place details">✕</button>
        <div class="eyebrow" style="color:var(--gold-bright);">Sacred Landmark Detail</div>
        <h2 id="modal-place-title" style="color:#fff; font-size:clamp(1.8rem, 4vw, 2.7rem); margin-bottom:4px;">${place.name}</h2>
        ${place.hiName ? `<div class="devanagari" style="color:#f6d58f; font-size:1.05rem; margin-bottom:14px;">${place.hiName}</div>` : ""}

        <p style="font-size:1.02rem; line-height:1.72; color:rgba(251,247,239,0.95); max-width:68ch;">
          ${place.fullHistory}
        </p>

        <details class="modal-schedule-dropdown">
          <summary class="modal-schedule-dropdown__summary">
            <span>🕒 Entry &amp; Morning Timing, Closing / Break Schedule, Tickets &amp; Rules</span>
            <span class="modal-schedule-dropdown__chevron">View Details ▾</span>
          </summary>
          <div class="modal-meta-grid">
            <div class="modal-meta-box">
              <span>Entry &amp; Morning Timing</span>
              <strong style="font-size:0.88rem;">${place.entryTime}</strong>
            </div>
            <div class="modal-meta-box">
              <span>Closing / Break Schedule</span>
              <strong style="font-size:0.88rem;">${place.closeTime}</strong>
            </div>
            <div class="modal-meta-box">
              <span>Tickets &amp; Rules</span>
              <strong style="font-size:0.88rem;">${place.entryFee}</strong>
            </div>
          </div>
        </details>

        <div style="background:rgba(224,173,78,0.14); border:1px solid rgba(224,173,78,0.42); border-radius:14px; padding:14px 16px; margin-bottom:20px;">
          <strong style="color:#f6d58f; font-size:0.82rem; text-transform:uppercase; letter-spacing:0.08em;">Ashok's Insider Guidance</strong>
          <p style="margin:5px 0 0; font-size:0.9rem; color:#fbf7ef;">${place.ashokTip}</p>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          ${
            place.officialUrl
              ? `<a href="${place.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--gold">🔗 ${place.officialLabel} ↗</a>`
              : ""
          }
          <a href="${buildWhatsappBookingUrl(`Namaste Ashok Ji! Please include ${place.name} in my Varanasi guided tour.`)}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">
            💬 Ask Ashok to Arrange Visit
          </a>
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
  state.activePlaceModal = null;
}

function renderAll() {
  applyUiTranslations();
  renderHeroAndGuideStrip();
  renderLocalePopover();
  renderTopPackagesBanner();
  renderUnifiedGhatsAndPlaces();
  renderHotelsAndSidebar();
  renderFleetAndGuide();
  renderCircuitsAndGaya();
  renderBudgetSummary();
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

  document.getElementById("hero-prev-btn")?.addEventListener("click", () => {
    state.heroSlide = (state.heroSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    renderHeroAndGuideStrip();
  });
  document.getElementById("hero-next-btn")?.addEventListener("click", () => {
    state.heroSlide = (state.heroSlide + 1) % HERO_SLIDES.length;
    renderHeroAndGuideStrip();
  });

  document.getElementById("review-next-btn")?.addEventListener("click", () => {
    state.reviewIndex = (state.reviewIndex + 1) % REVIEWS.length;
    renderHeroAndGuideStrip();
  });

  const credBtn = document.getElementById("toggle-guide-cred");
  const credDrawer = document.getElementById("guide-cred-drawer");
  credBtn?.addEventListener("click", () => {
    state.guideDetailsOpen = !state.guideDetailsOpen;
    credDrawer?.classList.toggle("is-open", state.guideDetailsOpen);
    credBtn.textContent = state.guideDetailsOpen ? "Hide Credentials ▲" : "Credentials & Languages ▾";
  });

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
    renderTopPackagesBanner();
    renderUnifiedGhatsAndPlaces();
    renderHotelsAndSidebar();
    renderFleetAndGuide();
    renderCircuitsAndGaya();
    renderBudgetSummary();
  });

  renderAll();
  initGhatsSlider3D();

  // Re-align scroll when arriving with a hash (e.g. index.html#trip-budget) after async module rendering
  if (window.location?.hash) {
    const scrollToHash = () => {
      try {
        const target = document.querySelector(window.location.hash);
        if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      } catch {
        // ignore invalid hash selectors
      }
    };
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => setTimeout(scrollToHash, 60));
    } else {
      scrollToHash();
    }
  }
});