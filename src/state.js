import { HOTELS } from "./data/hotels.js?v=8";
import { FLEET_VEHICLES, BOAT_OPTIONS, GUIDE_TIERS } from "./data/fleetAndGuide.js?v=8";
import { CIRCUIT_ADDONS } from "./data/circuits.js?v=8";
import { formatMoney } from "./i18n/translations.js?v=8";

const STORAGE_KEY = "kashi_ashok_prefs_v1";

function loadSavedPrefs() {
  try {
    if (typeof localStorage === "undefined") return {};
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const saved = loadSavedPrefs();

export const state = {
  lang: saved.lang === "hi" ? "hi" : "en",
  currency: ["INR", "USD", "EUR", "GBP"].includes(saved.currency) ? saved.currency : "INR",
  heroSlide: 0,
  reviewIndex: 0,
  guideDetailsOpen: false,
  season: "winter",
  selectedDropdownGhatOrder: 41, // Default: #41 Dashashwamedh Ghat (Famous Ghats dropdown)
  activePlaceModal: null,
  ghatZone: "all",
  ghatSearch: "",
  ghatIndex: 40,
  selectedGhatsForTour: ["Assi Ghat", "Dashashwamedh Ghat", "Manikarnika Ghat", "Namo Ghat (Khidkiya)"],
  hotelTier: "all",
  activeHotelId: "brijrama-palace",
  budget: {
    adults: saved.budget?.adults ?? 2,
    children: saved.budget?.children ?? 0,
    nights: saved.budget?.nights ?? 3,
    hotelId: saved.budget?.hotelId ?? "hotel-surya",
    roomIndex: saved.budget?.roomIndex ?? 1,
    mealStyle: saved.budget?.mealStyle ?? "mid",
    vehicleId: saved.budget?.vehicleId ?? "sedan",
    vehicleDays: saved.budget?.vehicleDays ?? 3,
    airportTransfer: saved.budget?.airportTransfer ?? true,
    boatId: saved.budget?.boatId ?? "rowboat",
    boatSlot: saved.budget?.boatSlot ?? "sunrise",
    guideId: saved.budget?.guideId ?? "full-day",
    guideDays: saved.budget?.guideDays ?? 2,
    circuitId: saved.budget?.circuitId ?? "none"
  },
  customPkg: {
    varanasiDays: saved.customPkg?.varanasiDays ?? 2,
    ayodhyaDays: saved.customPkg?.ayodhyaDays ?? 1,
    prayagrajDays: saved.customPkg?.prayagrajDays ?? 1,
    gayaDays: saved.customPkg?.gayaDays ?? 1,
    adults: saved.customPkg?.adults ?? 2,
    children: saved.customPkg?.children ?? 0,
    hotelTier: saved.customPkg?.hotelTier ?? "comfort",
    mealStyle: saved.customPkg?.mealStyle ?? "mid",
    vehicleId: saved.customPkg?.vehicleId ?? "innova",
    boatPlan: saved.customPkg?.boatPlan ?? "basic",
    guideScope: saved.customPkg?.guideScope ?? "vns-plus-support",
    includePindDaan: saved.customPkg?.includePindDaan ?? false
  }
};

export function savePrefs() {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        lang: state.lang,
        currency: state.currency,
        budget: state.budget,
        customPkg: state.customPkg
      })
    );
  } catch {
    // ignore storage errors
  }
}

const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function notify() {
  savePrefs();
  listeners.forEach((fn) => fn(state));
}

export function computeBudgetBreakdown() {
  const b = state.budget;
  const adults = Math.max(1, Number(b.adults) || 2);
  const children = Math.max(0, Number(b.children) || 0);
  const nights = Math.max(1, Number(b.nights) || 3);
  const vehicleDays = Math.max(0, Number.isFinite(Number(b.vehicleDays)) ? Number(b.vehicleDays) : 3);
  const guideDays = Math.max(1, Number(b.guideDays) || 2);

  const totalGuests = Math.max(1, adults + children);
  const roomsNeeded = Math.max(1, Math.ceil(adults / 2));

  const hotel = HOTELS.find((h) => h.id === b.hotelId) || HOTELS[0];
  const safeRoomIdx = Math.min(Math.max(0, Number(b.roomIndex) || 0), hotel.rooms.length - 1);
  const room = hotel.rooms[safeRoomIdx] || hotel.rooms[0];
  const stayInr = room.rateInr * roomsNeeded * nights;

  const mealPerPersonDay = b.mealStyle === "local" ? 750 : b.mealStyle === "royal" ? 2600 : 1400;
  const diningInr = mealPerPersonDay * totalGuests * nights;

  const vehicle = FLEET_VEHICLES.find((v) => v.id === b.vehicleId) || FLEET_VEHICLES[0];
  const parkingPerDay = hotel.parking.included ? 0 : hotel.parking.costPerDayInr;
  const vehicleInr =
    vehicle.rate8hInr * vehicleDays +
    (b.airportTransfer ? vehicle.airportTransferInr * 2 : 0) +
    (vehicle.id !== "auto-erickshaw" ? parkingPerDay * vehicleDays : 0);

  const boat = BOAT_OPTIONS.find((x) => x.id === b.boatId) || BOAT_OPTIONS[0];
  const boatInr = b.boatSlot === "aarti" ? boat.aartiInr : boat.sunriseInr;

  const guide = GUIDE_TIERS.find((g) => g.id === b.guideId) || GUIDE_TIERS[1];
  const guideInr = guide.priceInr * guideDays;

  const circuit = CIRCUIT_ADDONS.find((c) => c.id === b.circuitId) || CIRCUIT_ADDONS[0];
  const circuitInr = circuit.pricePerPersonInr * totalGuests;

  const subtotalInr = stayInr + diningInr + vehicleInr + boatInr + guideInr + circuitInr;
  const perPersonInr = Math.round(subtotalInr / totalGuests);

  return {
    totalGuests,
    roomsNeeded,
    hotel,
    room,
    vehicle,
    boat,
    guide,
    circuit,
    stayInr,
    diningInr,
    vehicleInr,
    parkingInr: vehicle.id !== "auto-erickshaw" ? parkingPerDay * vehicleDays : 0,
    boatInr,
    guideInr,
    circuitInr,
    subtotalInr,
    perPersonInr
  };
}

export function buildWhatsappBookingUrl(prefix = "") {
  const d = computeBudgetBreakdown();
  const c = state.currency;
  const lines = [
    prefix || "Namaste Ashok Ji! I would like to book / confirm this Kashi trip plan:",
    `• Travelers: ${state.budget.adults} Adults, ${state.budget.children} Children | ${state.budget.nights} Nights (${d.roomsNeeded} room/s)`,
    `• Hotel & Room: ${d.hotel.name} — ${d.room.name} (${formatMoney(d.stayInr, c)})`,
    `• Vehicle: ${d.vehicle.name} x ${state.budget.vehicleDays} days${state.budget.airportTransfer ? " + Airport Pickup/Drop" : ""} (${formatMoney(d.vehicleInr, c)})`,
    `• Boat Experience: ${d.boat.name} (${state.budget.boatSlot}) (${formatMoney(d.boatInr, c)})`,
    `• Guide Package: ${d.guide.name} x ${state.budget.guideDays} day(s) (${formatMoney(d.guideInr, c)})`,
    d.circuit.id !== "none" ? `• Circuit Package: ${d.circuit.name} (${formatMoney(d.circuitInr, c)})` : "• Circuit: Varanasi + Sarnath Core",
    state.selectedGhatsForTour.length ? `• Ghats Highlights: ${state.selectedGhatsForTour.slice(0, 6).join(", ")}` : "",
    `• Estimated Total Budget: ${formatMoney(d.subtotalInr, c)} (${formatMoney(d.perPersonInr, c)} / person)`
  ].filter(Boolean);
  return `https://wa.me/919935288171?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function computeCustomPackageBreakdown() {
  const p = state.customPkg;
  const vnsDays = Math.max(0, Math.min(10, Number(p.varanasiDays) || 0));
  const ayoDays = Math.max(0, Math.min(7, Number(p.ayodhyaDays) || 0));
  const prgDays = Math.max(0, Math.min(5, Number(p.prayagrajDays) || 0));
  const gayDays = Math.max(0, Math.min(7, Number(p.gayaDays) || 0));
  const totalDays = vnsDays + ayoDays + prgDays + gayDays;
  const totalNights = Math.max(0, totalDays - 1);

  const adults = Math.max(1, Number(p.adults) || 2);
  const children = Math.max(0, Number(p.children) || 0);
  const totalGuests = Math.max(1, adults + children);
  const roomsNeeded = Math.max(1, Math.ceil(adults / 2));

  const hotelPerRoomNight = p.hotelTier === "luxury" ? 15500 : p.hotelTier === "heritage" ? 7200 : 3800;
  const stayInr = hotelPerRoomNight * roomsNeeded * totalNights;

  const mealPerPaxDay = p.mealStyle === "local" ? 750 : p.mealStyle === "royal" ? 2600 : 1400;
  const mealsInr = mealPerPaxDay * totalGuests * totalDays;

  const outstationDays = ayoDays + prgDays + gayDays;
  let estKm = vnsDays * 60;
  if (prgDays > 0 && ayoDays > 0) estKm += 500;
  else if (prgDays > 0) estKm += 250;
  else if (ayoDays > 0) estKm += 420;
  if (gayDays > 0) estKm += 490;

  const vehicle = FLEET_VEHICLES.find((v) => v.id === p.vehicleId && v.outstationPerKmInr > 0) || FLEET_VEHICLES[2];
  const vehicleInr =
    totalDays === 0
      ? 0
      : outstationDays > 0
      ? Math.max(estKm, totalDays * 250) * vehicle.outstationPerKmInr
      : vehicle.rate8hInr * vnsDays;

  let boatsInr = 0;
  if (p.boatPlan === "basic") {
    if (vnsDays > 0) boatsInr += 1400;
    if (prgDays > 0) boatsInr += 1100;
  } else if (p.boatPlan === "deluxe") {
    if (vnsDays > 0) boatsInr += 3600;
    if (prgDays > 0) boatsInr += 1400;
  }

  let guideInr = 0;
  if (totalDays > 0) {
    if (p.guideScope === "vns-plus-support") {
      guideInr = vnsDays * 3250;
    } else if (p.guideScope === "full-companion") {
      guideInr = totalDays * 4200;
    } else if (p.guideScope === "foreign-companion") {
      guideInr = totalDays * 4500;
    }
  }

  const pindDaanInr = gayDays > 0 && p.includePindDaan ? 4500 : 0;
  const subtotalInr = stayInr + mealsInr + vehicleInr + boatsInr + guideInr + pindDaanInr;
  const perPersonInr = Math.round(subtotalInr / totalGuests);

  const citySummaryParts = [
    vnsDays ? `Varanasi (${vnsDays}d)` : null,
    prgDays ? `Prayagraj (${prgDays}d)` : null,
    ayoDays ? `Ayodhya (${ayoDays}d)` : null,
    gayDays ? `Gaya & Bodh Gaya (${gayDays}d)` : null
  ].filter(Boolean);

  return {
    vnsDays,
    ayoDays,
    prgDays,
    gayDays,
    totalDays,
    totalNights,
    adults,
    children,
    totalGuests,
    roomsNeeded,
    estKm,
    vehicle,
    stayInr,
    mealsInr,
    vehicleInr,
    boatsInr,
    guideInr,
    pindDaanInr,
    subtotalInr,
    perPersonInr,
    routeLabel: citySummaryParts.length ? citySummaryParts.join(" → ") : "Select days in at least one city"
  };
}

export function buildCustomPkgWhatsappUrl() {
  const d = computeCustomPackageBreakdown();
  const c = state.currency;
  const p = state.customPkg;
  const hotelTierNames = { comfort: "3-Star Comfort", heritage: "4-Star Heritage / Boutique", luxury: "5-Star Luxury" };
  const guideNames = {
    none: "No Guide Needed",
    "vns-plus-support": "Varanasi/Sarnath Licensed Guide + Phone Support",
    "full-companion": "Full Multi-City Companion Guide (EN/HI)",
    "foreign-companion": "Foreign Language Companion (FR/ES/DE/JP)"
  };

  const lines = [
    "Namaste Ashok Ji! I would like to book this CUSTOM Multi-City Package:",
    `• Cities & Days: ${d.routeLabel} (${d.totalDays} Days / ${d.totalNights} Nights)`,
    `• Travelers: ${d.adults} Adults, ${d.children} Children (${d.roomsNeeded} room/s)`,
    `• Stay Tier: ${hotelTierNames[p.hotelTier] || "3-Star Comfort"} (${formatMoney(d.stayInr, c)})`,
    `• Meals Allowance: ${p.mealStyle} (${formatMoney(d.mealsInr, c)})`,
    `• Vehicle: ${d.vehicle.name} (~${d.estKm} km est. • ${formatMoney(d.vehicleInr, c)})`,
    `• River Boats: ${p.boatPlan} (${formatMoney(d.boatsInr, c)})`,
    `• Guide: ${guideNames[p.guideScope] || "Standard"} (${formatMoney(d.guideInr, c)})`,
    d.pindDaanInr ? `• Gaya Ji Vishnupad Pind Daan Coordination: Included (${formatMoney(d.pindDaanInr, c)})` : "",
    `• Estimated Custom Package Total: ${formatMoney(d.subtotalInr, c)} (${formatMoney(d.perPersonInr, c)} / person)`
  ].filter(Boolean);

  return `https://wa.me/919935288171?text=${encodeURIComponent(lines.join("\n"))}`;
}