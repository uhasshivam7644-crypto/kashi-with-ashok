// Varanasi Fleet (Cars, SUVs, Tempo Travellers, Buses, Autos, Boats) & Ashok Kumar Sahu Guide Tariffs

export const FLEET_VEHICLES = [
  {
    id: "sedan",
    name: "AC Sedan (Swift Dzire / Etios)",
    category: "Car • Up to 4 Guests",
    capacity: "4 Guests + Luggage",
    rate8hInr: 1800,
    rate12hInr: 2300,
    extraHourInr: 180,
    airportTransferInr: 1050,
    outstationPerKmInr: 12,
    notes: "Ideal for couples & small families. Min 250 km/day billing for Ayodhya/Prayagraj/Gaya; tolls & parking actual."
  },
  {
    id: "ertiga",
    name: "AC Family MPV (Maruti Ertiga)",
    category: "MPV • Up to 6 Guests",
    capacity: "6 Guests + Driver",
    rate8hInr: 2600,
    rate12hInr: 3300,
    extraHourInr: 250,
    airportTransferInr: 1450,
    outstationPerKmInr: 15,
    notes: "Comfortable middle-row seating for elder pilgrims traveling between Varanasi, Sarnath, and Prayagraj."
  },
  {
    id: "innova",
    name: "AC Executive SUV (Toyota Innova Crysta)",
    category: "SUV • Up to 6/7 Guests",
    capacity: "6/7 Guests + Ample Boot",
    rate8hInr: 3500,
    rate12hInr: 4500,
    extraHourInr: 320,
    airportTransferInr: 1850,
    outstationPerKmInr: 18,
    notes: "Top choice for international travelers, NRIs, and multi-day UP Spiritual Triangle / Gaya highway comfort."
  },
  {
    id: "tempo-12",
    name: "12-Seater Luxury Tempo Traveller",
    category: "Van • Up to 12 Guests",
    capacity: "12 Push-Back Seats + AC",
    rate8hInr: 5200,
    rate12hInr: 6500,
    extraHourInr: 450,
    airportTransferInr: 2800,
    outstationPerKmInr: 25,
    notes: "Joint-family favorite with standing headroom, luggage rack, and smooth highway suspension."
  },
  {
    id: "tempo-17",
    name: "17-Seater Tempo Traveller",
    category: "Van • Up to 17 Guests",
    capacity: "17 Seats + High Roof AC",
    rate8hInr: 5800,
    rate12hInr: 7200,
    extraHourInr: 500,
    airportTransferInr: 3200,
    outstationPerKmInr: 27,
    notes: "Parks at Beniabagh / Assi / Sarnath coach bays outside narrow inner-ghat lanes."
  },
  {
    id: "luxury-bus",
    name: "40–45 Seater AC Luxury Coach / Bus",
    category: "Coach • Group Pilgrimages",
    capacity: "40–45 Recliner Seats",
    rate8hInr: 13500,
    rate12hInr: 16500,
    extraHourInr: 950,
    airportTransferInr: 6500,
    outstationPerKmInr: 52,
    notes: "Designed for pilgrimage groups & heritage delegations. Includes toll/permit briefing; driver batta ₹500/night outstation."
  },
  {
    id: "auto-erickshaw",
    name: "Reserved Auto-Rickshaw / E-Rickshaw",
    category: "Local • Narrow Bazaar & Ghat Hopping",
    capacity: "3–4 Guests (Inner Lanes)",
    rate8hInr: 1000,
    rate12hInr: 1350,
    extraHourInr: 140,
    airportTransferInr: 550,
    outstationPerKmInr: 0,
    notes: "Point-to-point inner trips ₹100–₹200; full-day temple/ghat hopping ₹1,000/day where 4-wheelers are restricted (8 AM–10 PM)."
  }
];

export const BOAT_OPTIONS = [
  {
    id: "none",
    name: "No Boat / Walking Only",
    capacity: "—",
    sunriseInr: 0,
    aartiInr: 0,
    desc: "Explore all ghats on foot along the continuous stone river promenade."
  },
  {
    id: "rowboat",
    name: "Private Hand-Rowed Wooden Boat",
    capacity: "Up to 5 Guests",
    sunriseInr: 1400,
    aartiInr: 2200,
    desc: "Silent, oar-powered traditional boat for unhurried dawn photography & intimate Ganga Aarti viewing (life jackets included)."
  },
  {
    id: "motorboat",
    name: "Private CNG Motor Boat (All 84 Ghats)",
    capacity: "Up to 10 Guests",
    sunriseInr: 2800,
    aartiInr: 4000,
    desc: "Covers the full South-to-North river arc from Assi Ghat past Manikarnika to Namo Ghat in 90 minutes."
  },
  {
    id: "bajra",
    name: "Double-Decker Heritage Bajra Boat",
    capacity: "15–35 Guests",
    sunriseInr: 7500,
    aartiInr: 11500,
    desc: "Cushioned upper observation deck with gaddi seating, safety gear, and optional live sitar or chai service."
  }
];

// Aligned with guidevaranasi.com & Ministry of Tourism licensed Varanasi standards
export const GUIDE_TIERS = [
  {
    id: "half-day",
    name: "Half-Day Guided Tour (Up to 4 Hours)",
    priceInr: 1800,
    bestFor: "Sunrise Boat + Old City Walk OR Sarnath Excursion OR Evening Ganga Aarti",
    includes: "Ashok's private narration, ghat & alley navigation, temple protocol assistance, zero forced shopping stops."
  },
  {
    id: "full-day",
    name: "Full-Day Kashi Immersion (Up to 8–9 Hours)",
    priceInr: 3250,
    bestFor: "Morning Subah-e-Banaras + Kashi Vishwanath + Old City + Evening Ganga Aarti (Split-Day Support)",
    includes: "Complete day curation, Sugam Darshan queue guidance, authentic street food hygiene picks, boat & timing coordination."
  },
  {
    id: "foreign-lang",
    name: "Foreign Language Specialist (FR / ES / DE / JP)",
    priceInr: 3800,
    bestFor: "French & Spanish directly by Ashok (Diploma Holder); German & Japanese via licensed specialist partners",
    includes: "Deep mythological, architectural & Buddhist storytelling in fluent native/diploma language."
  },
  {
    id: "outstation-guide",
    name: "Multi-City Outstation Companion (Per Day)",
    priceInr: 4200,
    bestFor: "Prayagraj Sangam, Ayodhya Ram Mandir & Gaya / Bodh Gaya Circuits",
    includes: "Door-to-door logistics, local priest/Pind Daan coordination, and highway itinerary pacing (outstation stay actuals)."
  }
];
