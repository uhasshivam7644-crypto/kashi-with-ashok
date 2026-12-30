import { HOTELS } from "../data/hotels.js?v=8";
import { formatMoney } from "../i18n/translations.js?v=8";
import { state, notify } from "../state.js?v=8";

let cachedMapIframe = null;
let cachedMapHotelId = null;

export function renderHotelsAndSidebar() {
  const root = document.getElementById("hotels-workspace-root");
  if (!root) return;

  const tiers = [
    { id: "all", label: `All Price Tiers (${HOTELS.length})` },
    { id: "ultra", label: "Ultra-Luxury & Palaces" },
    { id: "luxury", label: "5-Star Modern Resorts" },
    { id: "boutique", label: "3–4 Star Heritage" },
    { id: "value", label: "Pilgrim & Budget Value" }
  ];

  const filtered = HOTELS.filter((h) => state.hotelTier === "all" || h.tier === state.hotelTier);
  let activeHotel = filtered.find((h) => h.id === state.activeHotelId) || filtered[0] || HOTELS[0];
  state.activeHotelId = activeHotel.id;

  const cardsHtml = filtered
    .map((hotel) => {
      const isSelected = hotel.id === activeHotel.id;
      const minRate = Math.min(...hotel.rooms.map((r) => r.rateInr));
      const maxRate = Math.max(...hotel.rooms.map((r) => r.rateInr));

      const roomsHtml = hotel.rooms
        .map((room, rIdx) => {
          const isBudgetChoice = state.budget.hotelId === hotel.id && state.budget.roomIndex === rIdx;
          return `
            <div class="room-row ${isBudgetChoice ? "is-chosen" : ""}">
              <div>
                <strong>${room.name}</strong>
                <div style="font-size:0.78rem; color:var(--ink-muted);">${room.occupancy}</div>
              </div>
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="tabular" style="font-weight:700; color:var(--saffron);">${formatMoney(room.rateInr, state.currency)}/night</span>
                <button type="button" class="btn btn--sm ${isBudgetChoice ? "btn--gold" : "btn--outline"}" data-pick-room="${hotel.id}:${rIdx}">
                  ${isBudgetChoice ? "✓ Selected" : "Use in Budget"}
                </button>
              </div>
            </div>
          `;
        })
        .join("");

      const parkingMarkup = hotel.parking.included
        ? `
          <div class="parking-box parking-box--ok">
            <strong>🅿️ ${hotel.parking.label}</strong>
            <div style="margin-top:4px;">${hotel.parking.note}</div>
          </div>
        `
        : `
          <div class="parking-box parking-box--warn">
            <strong>⚠️ ${hotel.parking.label}</strong>
            <div style="margin-top:5px;">
              <strong>Nearest Public Parking:</strong> ${hotel.parking.nearestHub}<br/>
              <strong>Parking Fee:</strong> <span class="tabular">${formatMoney(hotel.parking.costPerHourInr, state.currency)}/hr</span> • <span class="tabular">${formatMoney(hotel.parking.costPerDayInr, state.currency)}/day</span>
            </div>
            <div style="margin-top:4px;">${hotel.parking.note}</div>
          </div>
        `;

      return `
        <article class="hotel-card ${isSelected ? "is-selected" : ""}" id="hotel-card-${hotel.id}">
          <div class="hotel-card__summary" data-open-hotel="${hotel.id}" role="button" tabindex="0" aria-expanded="${isSelected}">
            <img class="hotel-card__thumb" src="${hotel.image}" alt="${hotel.name}" loading="lazy" />
            <div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:6px;">
                <span class="tag tag--gold">${hotel.tierLabel}</span>
                <span class="tag ${hotel.parking.included ? "tag--ok" : "tag--warn"}">${hotel.parking.included ? "Free Parking" : "No Hotel Parking"}</span>
              </div>
              <h3 style="font-size:1.38rem; margin-bottom:3px;">${hotel.name}</h3>
              <div style="font-size:0.82rem; color:var(--ink-muted); margin-bottom:6px;">${hotel.area} • ${hotel.rating}</div>
              <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:8px;">
                <span class="tabular" style="font-weight:700; color:var(--saffron);">
                  ${formatMoney(minRate, state.currency)} – ${formatMoney(maxRate, state.currency)} <small style="font-weight:400; color:var(--ink-muted);">/ night</small>
                </span>
                <span style="font-size:0.8rem; font-weight:700; color:var(--ganga-teal);">
                  ${isSelected ? "▲ Map & Details Open" : "▼ Tap to Open Rooms, Parking & Map"}
                </span>
              </div>
            </div>
          </div>

          <div class="hotel-card__body">
            <p style="margin:14px 0 10px; font-size:0.92rem;">${hotel.summary}</p>

            <div class="credential-pills">
              ${hotel.amenities.map((a) => `<span class="tag">${a}</span>`).join("")}
            </div>

            <h4 style="font-family:var(--font-sans); font-size:0.82rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--saffron); margin:14px 0 6px;">
              All Room Categories Served
            </h4>
            <div class="room-list">${roomsHtml}</div>

            ${parkingMarkup}
          </div>
        </article>
      `;
    })
    .join("");

  const encodedQuery = encodeURIComponent(activeHotel.mapQuery);
  const existingIframe = root.querySelector(".maps-embed-frame");
  if (existingIframe && cachedMapHotelId === activeHotel.id) {
    cachedMapIframe = existingIframe;
  } else {
    cachedMapIframe = null;
  }

  const sidebarHtml = `
    <aside class="maps-sidebar" aria-label="Google Maps Hotel Distances Sidebar">
      <div class="eyebrow" style="margin-bottom:4px;">Live Google Maps Distance Sidebar</div>
      <h3 style="font-size:1.45rem;">${activeHotel.name}</h3>
      <p style="font-size:0.82rem; color:var(--ink-muted); margin:4px 0 0;">${activeHotel.area}</p>

      <div id="maps-embed-slot">
        ${
          cachedMapIframe
            ? ""
            : `<iframe
                class="maps-embed-frame"
                title="Google Map for ${activeHotel.name}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed"
              ></iframe>`
        }
      </div>

      <a
        href="https://www.google.com/maps/search/?api=1&query=${encodedQuery}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn--outline btn--sm"
        style="width:100%;"
      >
        Open Exact Pin & Directions on Google Maps ↗
      </a>

      <div class="distance-group-title">Places to Visit from This Hotel</div>
      ${activeHotel.distances.places
        .map(
          (p) => `
          <div class="distance-row">
            <span>${p.name}</span>
            <strong class="tabular">${p.dist} (${p.time})</strong>
          </div>
        `
        )
        .join("")}

      <div class="distance-group-title">Nearest Park, Hospital & Mall</div>
      <div class="distance-row">
        <span>🌳 Park: ${activeHotel.distances.park.name}</span>
        <strong class="tabular">${activeHotel.distances.park.dist} (${activeHotel.distances.park.time})</strong>
      </div>
      <div class="distance-row">
        <span>🏥 Hospital: ${activeHotel.distances.hospital.name}</span>
        <strong class="tabular">${activeHotel.distances.hospital.dist} (${activeHotel.distances.hospital.time})</strong>
      </div>
      <div class="distance-row">
        <span>🛍️ Mall: ${activeHotel.distances.mall.name}</span>
        <strong class="tabular">${activeHotel.distances.mall.dist} (${activeHotel.distances.mall.time})</strong>
      </div>

      <div class="distance-group-title">Railway Station & Airport</div>
      ${activeHotel.distances.transit
        .map(
          (t) => `
          <div class="distance-row">
            <span>🚆 ${t.name}</span>
            <strong class="tabular">${t.dist} (${t.time})</strong>
          </div>
        `
        )
        .join("")}
    </aside>
  `;

  root.innerHTML = `
    <div class="hotel-tabs-bar">
      ${tiers
        .map(
          (t) => `
          <button type="button" class="choice-pill ${state.hotelTier === t.id ? "is-active" : ""}" data-hotel-tier="${t.id}">
            ${t.label}
          </button>
        `
        )
        .join("")}
    </div>

    <div class="hotel-workspace">
      <div class="hotel-selector-list">${cardsHtml}</div>
      ${sidebarHtml}
    </div>
  `;

  if (cachedMapIframe) {
    const slot = root.querySelector("#maps-embed-slot");
    if (slot) slot.appendChild(cachedMapIframe);
  }
  cachedMapHotelId = activeHotel.id;

  // Wire listeners
  root.querySelectorAll("[data-hotel-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.hotelTier = btn.dataset.hotelTier;
      renderHotelsAndSidebar();
    });
  });

  root.querySelectorAll("[data-open-hotel]").forEach((el) => {
    const openHotel = () => {
      state.activeHotelId = el.dataset.openHotel;
      renderHotelsAndSidebar();
    };
    el.addEventListener("click", openHotel);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHotel();
      }
    });
  });

  root.querySelectorAll("[data-pick-room]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const [hId, rIdx] = btn.dataset.pickRoom.split(":");
      state.budget.hotelId = hId;
      state.budget.roomIndex = Number(rIdx);
      notify();
    });
  });
}