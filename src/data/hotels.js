// Curated Varanasi Hotels across all budgets + Room Tiers + Amenities + Parking + Google Maps Distances

export const HOTELS = [
  {
    id: "taj-nadesar",
    name: "Taj Nadesar Palace",
    tier: "ultra",
    tierLabel: "Ultra-Luxury Heritage Estate",
    area: "Nadesar Palace Grounds (Cantonment)",
    rating: "4.9 ★ Palace Heritage",
    image: "assets/images/heritage-haveli.jpg",
    summary: "18th-century royal palace amidst 42 acres of mango orchards, jasmine fields, and private putting greens—hosted royalty and international dignitaries.",
    rooms: [
      { name: "Palace Room (Garden View)", rateInr: 85000, occupancy: "2 Guests + Royal Breakfast" },
      { name: "Historical Suite", rateInr: 105000, occupancy: "2 Guests + Chauffeur Transfer" },
      { name: "Maharaja Suite", rateInr: 135000, occupancy: "3 Guests + Private Butler" }
    ],
    amenities: ["Outdoor Heated Pool", "Jiva Wellness Spa", "42-Acre Orchard & Putting Golf Lawn", "Private Horse Carriage Walk", "24h Royal Butler"],
    parking: {
      included: true,
      label: "Free Private On-Site & Valet Parking Included",
      nearestHub: "Private Palace Courtyard Parking (Included)",
      costPerHourInr: 0,
      costPerDayInr: 0,
      note: "Zero vehicle restrictions; direct car & coach entry right up to the palace porch."
    },
    mapQuery: "Taj Nadesar Palace Varanasi",
    distances: {
      places: [
        { name: "Kashi Vishwanath Dham", dist: "4.8 km", time: "18 min drive" },
        { name: "Dashashwamedh Ghat", dist: "5.2 km", time: "20 min drive" },
        { name: "Assi Ghat", dist: "6.4 km", time: "24 min drive" },
        { name: "Sarnath Buddhist Circuit", dist: "9.2 km", time: "25 min drive" }
      ],
      park: { name: "Company Garden / Cantonment Park", dist: "1.2 km", time: "4 min" },
      hospital: { name: "Kabir Chaura Govt Hospital / Heritage Care", dist: "3.4 km", time: "12 min" },
      mall: { name: "JHV Mall & Multiplex (Mall Road)", dist: "1.6 km", time: "5 min" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "1.0 km", time: "4 min" },
        { name: "LBS International Airport (VNS)", dist: "21.0 km", time: "38 min" }
      ]
    }
  },
  {
    id: "brijrama-palace",
    name: "BrijRama Palace (Darbhanga Ghat)",
    tier: "ultra",
    tierLabel: "Ultra-Luxury Ghat-Front Palace",
    area: "Darbhanga Ghat (Pedestrian Riverfront)",
    rating: "4.8 ★ Riverfront Heritage",
    image: "assets/images/sunrise-boat.jpg",
    summary: "1812 sandstone palace cantilevered directly over Darbhanga Ghat—walk 5 minutes to Dashashwamedh Ganga Aarti or arrive via royal Bajra boat.",
    rooms: [
      { name: "Nadidhara Heritage Room", rateInr: 45000, occupancy: "2 Guests + Breakfast & Hi-Tea" },
      { name: "Dhananjaya Ganga View Room", rateInr: 56000, occupancy: "2 Guests + Boat Transfer" },
      { name: "Maharaja Riverfront Suite", rateInr: 72000, occupancy: "3 Guests + Private Aarti Deck" }
    ],
    amenities: ["Bada Aangan Courtyard", "Udayan Riverfront Terrace", "Private Boat Transfers", "Evening Classical Flute & Sitar", "No Pool / Lawn (Cliff-Side Palace)"],
    parking: {
      included: false,
      label: "No On-Site Parking (Car-Free Ghat Heritage Zone)",
      nearestHub: "Beniabagh Underground Parking (Cars) / Godowlia Parking (2-Wheelers)",
      costPerHourInr: 40,
      costPerDayInr: 150,
      note: "Vehicles drop off at Rajghat/Assi jetty for complimentary hotel boat arrival, or park at Beniabagh Underground Parking (1.1 km; ₹40/hr or ₹150–₹200/day) with guided walk/e-rickshaw."
    },
    mapQuery: "BrijRama Palace Darbhanga Ghat Varanasi",
    distances: {
      places: [
        { name: "Dashashwamedh Ghat (Aarti)", dist: "0.35 km", time: "5 min walk" },
        { name: "Kashi Vishwanath Dham", dist: "0.70 km", time: "9 min walk" },
        { name: "Assi Ghat", dist: "2.4 km", time: "12 min boat / 18 min walk" },
        { name: "Sarnath Buddhist Circuit", dist: "11.0 km", time: "35 min drive" }
      ],
      park: { name: "Beniabagh Park Plaza", dist: "1.1 km", time: "12 min walk" },
      hospital: { name: "Marwari Hospital (Godowlia/Chowk)", dist: "1.4 km", time: "10 min" },
      mall: { name: "PDR Mall (Luxa Road)", dist: "1.3 km", time: "9 min" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "5.2 km", time: "22 min" },
        { name: "LBS International Airport (VNS)", dist: "26.0 km", time: "52 min" }
      ]
    }
  },
  {
    id: "guleria-kothi",
    name: "Guleria Kothi by Ganga",
    tier: "ultra",
    tierLabel: "Luxury Heritage River Kothi",
    area: "Ghasi Tola / Near Panchganga Ghat",
    rating: "4.8 ★ Boutique Heritage",
    image: "assets/images/kashi-corridor.jpg",
    summary: "Restored 18th-century sandstone kothi in atmospheric Pakka Mahal lanes—intimate river balconies, rooftop dining, and direct corridor proximity.",
    rooms: [
      { name: "Ghat Courtyard Room", rateInr: 25000, occupancy: "2 Guests + Breakfast" },
      { name: "Ganga View Heritage Suite", rateInr: 34000, occupancy: "2 Guests + Boat Pick-up" },
      { name: "Royal Balcony Suite", rateInr: 39000, occupancy: "3 Guests + River Terrace" }
    ],
    amenities: ["Meditation & Prayer Hall", "Ganga-Facing Rooftop Deck", "Winter Chulha Al Fresco Dining", "Heritage Library", "No Pool / Lawn (Riverfront Mansion)"],
    parking: {
      included: false,
      label: "No On-Site Parking (Historic Old-City Lanes)",
      nearestHub: "Maidagin Town Hall Parking / Beniabagh Underground Parking",
      costPerHourInr: 40,
      costPerDayInr: 120,
      note: "Cars are restricted 8 AM–10 PM inside Chowk lanes. Park at Town Hall Maidagin (1.1 km; ₹30–₹40/hr or ₹120/day); hotel escorts luggage or arranges riverboat pickup."
    },
    mapQuery: "Guleria Kothi Varanasi",
    distances: {
      places: [
        { name: "Manikarnika Ghat", dist: "0.35 km", time: "5 min walk" },
        { name: "Kashi Vishwanath Dham", dist: "0.85 km", time: "11 min walk" },
        { name: "Panchganga Ghat", dist: "0.40 km", time: "5 min walk" },
        { name: "Dashashwamedh Ghat", dist: "1.3 km", time: "15 min walk" }
      ],
      park: { name: "Town Hall Garden (Maidagin)", dist: "1.0 km", time: "11 min walk" },
      hospital: { name: "Kabir Chaura Govt Hospital", dist: "1.3 km", time: "10 min" },
      mall: { name: "PDR Mall (Luxa Road)", dist: "1.9 km", time: "14 min" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "4.7 km", time: "22 min" },
        { name: "LBS International Airport (VNS)", dist: "25.0 km", time: "48 min" }
      ]
    }
  },
  {
    id: "taj-ganges",
    name: "Taj Ganges, Varanasi",
    tier: "luxury",
    tierLabel: "5-Star Modern Luxury & Lawns",
    area: "Nadesar Palace Grounds (Cantonment)",
    rating: "4.7 ★ 5-Star Sanctuary",
    image: "assets/images/luxury-pool-lawn.jpg",
    summary: "Sprawling 12-acre 5-star sanctuary with resort pool, Jiva Spa, tranquil lawns, and effortless coach/car access—ideal for NRI & family comfort.",
    rooms: [
      { name: "Superior Room (Garden / City)", rateInr: 14500, occupancy: "2 Guests" },
      { name: "Deluxe Pool-View Room", rateInr: 19500, occupancy: "2 Guests + Breakfast" },
      { name: "Executive Luxury Suite", rateInr: 28000, occupancy: "3 Guests + Lounge Access" }
    ],
    amenities: ["Large Outdoor Swimming Pool", "Jiva Holistic Spa", "24h Health Club & Yoga Lawn", "Expansive Banquet Lawns", "Varuna Fine Dining"],
    parking: {
      included: true,
      label: "Free On-Site Covered & Open Parking Included",
      nearestHub: "Private Hotel Basement & Driveway Parking (Included)",
      costPerHourInr: 0,
      costPerDayInr: 0,
      note: "Ample parking for Sedans, Innova Crystas, Tempo Travellers, and 45-seater tour buses."
    },
    mapQuery: "Taj Ganges Varanasi",
    distances: {
      places: [
        { name: "Kashi Vishwanath Dham", dist: "5.2 km", time: "20 min drive" },
        { name: "Dashashwamedh Ghat", dist: "5.6 km", time: "22 min drive" },
        { name: "Sarnath Buddhist Circuit", dist: "9.0 km", time: "24 min drive" },
        { name: "Bharat Mata Mandir", dist: "2.8 km", time: "10 min drive" }
      ],
      park: { name: "Nadesar Cantonment Park", dist: "1.0 km", time: "4 min" },
      hospital: { name: "Kabir Chaura Govt Hospital", dist: "3.3 km", time: "12 min" },
      mall: { name: "JHV Mall (The Mall Road)", dist: "1.5 km", time: "5 min" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "1.1 km", time: "5 min" },
        { name: "LBS International Airport (VNS)", dist: "21.0 km", time: "36 min" }
      ]
    }
  },
  {
    id: "ramada-jhv",
    name: "Ramada Plaza by Wyndham JHV",
    tier: "luxury",
    tierLabel: "5-Star Upscale Business & Family",
    area: "The Mall Road, Cantonment",
    rating: "4.5 ★ 5-Star Cantonment",
    image: "assets/images/luxury-pool-lawn.jpg",
    summary: "Upscale international hotel adjacent to JHV Mall in leafy Cantonment—valued by families wanting spacious suites, pool, and quick Sarnath & Airport access.",
    rooms: [
      { name: "Deluxe Room", rateInr: 11500, occupancy: "2 Guests" },
      { name: "Club Executive Room", rateInr: 14800, occupancy: "2 Guests + Breakfast" },
      { name: "Plaza Heritage Suite", rateInr: 19500, occupancy: "3 Guests" }
    ],
    amenities: ["Outdoor Swimming Pool", "Fitness Club & Spa", "Garden Lawns & Banquet", "Bar & Teppanyaki Live Counter", "Adjacent Mall Access"],
    parking: {
      included: true,
      label: "Free On-Site Secure Valet Parking Included",
      nearestHub: "Hotel Compound & Valet Lot (Included)",
      costPerHourInr: 0,
      costPerDayInr: 0,
      note: "Easy drive-in access from Airport Highway and Cantt station without old-city traffic."
    },
    mapQuery: "Ramada Plaza by Wyndham JHV Varanasi",
    distances: {
      places: [
        { name: "Kashi Vishwanath Dham", dist: "5.8 km", time: "22 min drive" },
        { name: "Dashashwamedh Ghat", dist: "6.1 km", time: "24 min drive" },
        { name: "Sarnath Buddhist Circuit", dist: "8.6 km", time: "22 min drive" },
        { name: "Assi Ghat", dist: "6.9 km", time: "26 min drive" }
      ],
      park: { name: "Cantonment Nehru Garden", dist: "0.9 km", time: "3 min" },
      hospital: { name: "Kabir Chaura Hospital / Heritage", dist: "3.6 km", time: "13 min" },
      mall: { name: "JHV Mall & Cineplex", dist: "0.1 km", time: "1 min walk" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "2.2 km", time: "8 min" },
        { name: "LBS International Airport (VNS)", dist: "19.5 km", time: "34 min" }
      ]
    }
  },
  {
    id: "suryauday-haveli",
    name: "Amritara Suryauday Haveli",
    tier: "boutique",
    tierLabel: "4-Star Heritage Ghat Boutique",
    area: "Shivala Ghat (Riverfront)",
    rating: "4.6 ★ Royal Nepal Haveli",
    image: "assets/images/assi-ghat.jpg",
    summary: "Built by the royal family of Nepal right on tranquil Shivala Ghat—celebrated for peaceful sunrise balconies, rooftop high-tea, and evening classical music.",
    rooms: [
      { name: "Standard Heritage Room", rateInr: 11000, occupancy: "2 Guests + Breakfast" },
      { name: "Deluxe Ganga View Room", rateInr: 16500, occupancy: "2 Guests + Rooftop Hi-Tea" },
      { name: "Maharani Riverfront Suite", rateInr: 23500, occupancy: "3 Guests" }
    ],
    amenities: ["Ghat-Front Rooftop Terrace", "Quiet Reading Library", "Evening Classical Music / Ghazal", "Morning Yoga", "No Pool / Lawn"],
    parking: {
      included: false,
      label: "No On-Site Parking (Car-Free Shivala Ghat Steps)",
      nearestHub: "Assi Ghat Govt Parking / Shivala Outer Car Stand",
      costPerHourInr: 30,
      costPerDayInr: 120,
      note: "Drop off at Shivala Main Road or Assi Parking (0.65 km; ₹30/hr or ₹120/day); guided 5-min walk or complimentary boat pickup."
    },
    mapQuery: "Amritara Suryauday Haveli Shivala Ghat Varanasi",
    distances: {
      places: [
        { name: "Assi Ghat (Subah-e-Banaras)", dist: "0.90 km", time: "10 min walk" },
        { name: "Dashashwamedh Ghat", dist: "1.8 km", time: "15 min walk" },
        { name: "Kashi Vishwanath Dham", dist: "2.3 km", time: "18 min" },
        { name: "Durga Kund & Sankat Mochan", dist: "2.2 km", time: "10 min drive" }
      ],
      park: { name: "Sant Ravidas Smarak Park", dist: "1.5 km", time: "7 min" },
      hospital: { name: "Apex Hospital / Sir Sunderlal BHU", dist: "2.9 km", time: "12 min" },
      mall: { name: "IP Vijaya Mall (Bhelupur)", dist: "2.0 km", time: "9 min" },
      transit: [
        { name: "Banaras Railway Station (BSBS)", dist: "4.6 km", time: "18 min" },
        { name: "LBS International Airport (VNS)", dist: "27.0 km", time: "54 min" }
      ]
    }
  },
  {
    id: "hotel-surya",
    name: "Hotel Surya, Kaiser Palace",
    tier: "boutique",
    tierLabel: "4-Star Heritage Garden Boutique",
    area: "The Mall Road, Cantonment",
    rating: "4.4 ★ Colonial Palace",
    image: "assets/images/hero-ghats.jpg",
    summary: "Atmospheric 19th-century colonial mansion set around mango trees, a serene courtyard pool, Ayurvedic spa, and beloved Mangi Ferra café.",
    rooms: [
      { name: "Luxury Heritage Room", rateInr: 4800, occupancy: "2 Guests" },
      { name: "Premium Balcony Room", rateInr: 6800, occupancy: "2 Guests + Breakfast" },
      { name: "Kaiser Duplex Garden Suite", rateInr: 10500, occupancy: "3–4 Guests" }
    ],
    amenities: ["Outdoor Swimming Pool", "Ayurveda & Spa", "Mango-Tree Garden Lawn", "Mangi Ferra Café & SOL Bar", "Yoga Pavilion"],
    parking: {
      included: true,
      label: "Free On-Site Compound Parking Included",
      nearestHub: "Private Hotel Garden Parking (Included)",
      costPerHourInr: 0,
      costPerDayInr: 0,
      note: "Spacious shaded car parking directly inside hotel gates."
    },
    mapQuery: "Hotel Surya Kaiser Palace Varanasi",
    distances: {
      places: [
        { name: "Kashi Vishwanath Dham", dist: "5.4 km", time: "20 min drive" },
        { name: "Dashashwamedh Ghat", dist: "5.8 km", time: "22 min drive" },
        { name: "Sarnath Buddhist Circuit", dist: "8.8 km", time: "22 min drive" },
        { name: "Bharat Mata Mandir", dist: "3.1 km", time: "11 min drive" }
      ],
      park: { name: "Cantonment Park", dist: "0.8 km", time: "3 min" },
      hospital: { name: "Kabir Chaura Govt Hospital", dist: "3.5 km", time: "13 min" },
      mall: { name: "JHV Mall", dist: "0.45 km", time: "5 min walk" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "2.0 km", time: "7 min" },
        { name: "LBS International Airport (VNS)", dist: "19.8 km", time: "35 min" }
      ]
    }
  },
  {
    id: "palace-on-ganges",
    name: "Palace on Ganges (Assi Ghat)",
    tier: "boutique",
    tierLabel: "3-Star Heritage Riverfront",
    area: "Assi Ghat Promenade",
    rating: "4.3 ★ Assi Ghat Favorite",
    image: "assets/images/assi-ghat.jpg",
    summary: "Steps away from morning Subah-e-Banaras at Assi Ghat, featuring Indian state-themed heritage rooms, ayurvedic spa, and scenic rooftop dining.",
    rooms: [
      { name: "Heritage Standard Room", rateInr: 5800, occupancy: "2 Guests" },
      { name: "Deluxe River View Room", rateInr: 8200, occupancy: "2 Guests + Breakfast" },
      { name: "Ganga Terrace Family Suite", rateInr: 10800, occupancy: "3 Guests" }
    ],
    amenities: ["Rooftop Ganga Restaurant", "In-House Wellness Spa", "2-Min Walk to Assi Ghat", "Travel & Boat Desk"],
    parking: {
      included: false,
      label: "Adjacent Municipal Car Parking (Assi Ghat Lot)",
      nearestHub: "Assi Ghat Government Open Car Parking (Directly Outside)",
      costPerHourInr: 30,
      costPerDayInr: 100,
      note: "Cars drive all the way up to Assi Ghat lot outside the property (₹30/hr or ~₹100/day municipal slip; valet coordination on request)."
    },
    mapQuery: "Palace on Ganges Assi Ghat Varanasi",
    distances: {
      places: [
        { name: "Assi Ghat (Subah-e-Banaras)", dist: "0.10 km", time: "2 min walk" },
        { name: "Tulsi & Sankat Mochan Mandir", dist: "1.4 km", time: "6 min" },
        { name: "Dashashwamedh Ghat", dist: "2.5 km", time: "12 min" },
        { name: "Kashi Vishwanath Dham", dist: "3.0 km", time: "15 min" }
      ],
      park: { name: "Sant Ravidas Smarak Park", dist: "0.75 km", time: "8 min walk" },
      hospital: { name: "Sir Sunderlal Hospital (BHU)", dist: "2.6 km", time: "10 min" },
      mall: { name: "IP Vijaya Mall (Bhelupur)", dist: "2.4 km", time: "10 min" },
      transit: [
        { name: "Banaras Railway Station (BSBS)", dist: "4.8 km", time: "18 min" },
        { name: "LBS International Airport (VNS)", dist: "28.0 km", time: "55 min" }
      ]
    }
  },
  {
    id: "temple-on-ganges",
    name: "Hotel Temple on Ganges",
    tier: "value",
    tierLabel: "3-Star Pilgrim & Family Comfort",
    area: "Dumraon Colony, Assi Ghat (100m walk)",
    rating: "4.3 ★ Family & NRI Favorite",
    image: "assets/images/sarnath-stupa.jpg",
    summary: "Warm family-run stay 100 meters from Assi Ghat with quiet inner courtyard, sunrise yoga deck, rooftop café, and rare on-site parking near the river.",
    rooms: [
      { name: "Economy / Standard AC Room", rateInr: 3600, occupancy: "2 Guests" },
      { name: "Deluxe Balcony / River View", rateInr: 5600, occupancy: "2 Guests + Breakfast" },
      { name: "Family Quad Terrace Room", rateInr: 8400, occupancy: "4 Guests" }
    ],
    amenities: ["Rooftop River-View Dining", "Morning Yoga Terrace", "Quiet Inner Courtyard", "Rare Near-Ghat Parking"],
    parking: {
      included: true,
      label: "Free Limited On-Site Parking Included",
      nearestHub: "Hotel Forecourt / Assi Ghat Overflow Lot (150m)",
      costPerHourInr: 0,
      costPerDayInr: 0,
      note: "Fits sedans & SUVs on-site by prior note; Assi public parking (₹100/day) is 2 minutes away for Tempo Travellers."
    },
    mapQuery: "Hotel Temple on Ganges Assi Ghat Varanasi",
    distances: {
      places: [
        { name: "Assi Ghat", dist: "0.15 km", time: "2 min walk" },
        { name: "Durga Kund Mandir", dist: "1.1 km", time: "5 min" },
        { name: "Kashi Vishwanath Dham", dist: "3.1 km", time: "16 min" },
        { name: "BHU Vishwanath Temple", dist: "2.8 km", time: "10 min" }
      ],
      park: { name: "Sant Ravidas Park", dist: "0.65 km", time: "7 min walk" },
      hospital: { name: "Heritage Hospital (Lanka) / BHU", dist: "2.7 km", time: "10 min" },
      mall: { name: "IP Vijaya Mall", dist: "2.3 km", time: "9 min" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "6.2 km", time: "24 min" },
        { name: "LBS International Airport (VNS)", dist: "28.5 km", time: "56 min" }
      ]
    }
  },
  {
    id: "hotel-alka",
    name: "Hotel Alka (Meer Ghat)",
    tier: "value",
    tierLabel: "Budget & Pilgrim Riverfront",
    area: "Meer Ghat (5 min walk to Kashi Vishwanath)",
    rating: "4.1 ★ Budget Ghat Classic",
    image: "assets/images/ganga-aarti.jpg",
    summary: "Beloved heritage-lane budget stay directly overlooking the Ganga between Dashashwamedh and Kashi Vishwanath—unbeatable walking distance for temple darshan.",
    rooms: [
      { name: "Budget Standard Room", rateInr: 1900, occupancy: "2 Guests" },
      { name: "AC Deluxe Room", rateInr: 3200, occupancy: "2 Guests" },
      { name: "Ganga-Facing Palace Room", rateInr: 4500, occupancy: "2–3 Guests" }
    ],
    amenities: ["Ganga-Facing Garden Terrace Restaurant", "5-Min Walk to Kashi Vishwanath Gate", "Budget Pilgrim Friendly", "No Pool / Club"],
    parking: {
      included: false,
      label: "No On-Site Parking (Car-Free Temple Corridor)",
      nearestHub: "Beniabagh Underground Parking (0.95 km) / Godowlia Parking",
      costPerHourInr: 40,
      costPerDayInr: 120,
      note: "Drop off at Godowlia/Beniabagh Underground Parking (₹40/hr or ₹120/day for cars); 10-min walk or e-rickshaw to Meer Ghat lane."
    },
    mapQuery: "Hotel Alka Meer Ghat Varanasi",
    distances: {
      places: [
        { name: "Kashi Vishwanath Dham", dist: "0.45 km", time: "5 min walk" },
        { name: "Dashashwamedh Ghat", dist: "0.40 km", time: "5 min walk" },
        { name: "Manikarnika Ghat", dist: "0.55 km", time: "7 min walk" },
        { name: "Assi Ghat", dist: "2.7 km", time: "18 min" }
      ],
      park: { name: "Beniabagh Park", dist: "0.95 km", time: "11 min walk" },
      hospital: { name: "Marwari Hospital (Chowk)", dist: "1.1 km", time: "9 min" },
      mall: { name: "PDR Mall (Luxa Road)", dist: "1.4 km", time: "10 min" },
      transit: [
        { name: "Varanasi Junction (Cantt Station)", dist: "4.9 km", time: "22 min" },
        { name: "LBS International Airport (VNS)", dist: "25.8 km", time: "50 min" }
      ]
    }
  },
  {
    id: "diamond-hotel",
    name: "Diamond Hotel (Bhelupur)",
    tier: "value",
    tierLabel: "Value Family Hotel + Free Parking",
    area: "Bhelupur, Next to IP Vijaya Mall",
    rating: "4.2 ★ Family & Car-Friendly",
    image: "assets/images/kashi-corridor.jpg",
    summary: "Clean central family hotel outside the vehicle-restricted zone—drive straight to the porch with free parking, elevator access for elders, and Bistro Benares dining.",
    rooms: [
      { name: "Executive AC Room", rateInr: 3800, occupancy: "2 Guests" },
      { name: "Banaras Signature Room", rateInr: 4900, occupancy: "2 Guests + Breakfast" },
      { name: "Family Suite", rateInr: 6200, occupancy: "3–4 Guests" }
    ],
    amenities: ["Bistro Benares Restaurant", "Elevator & Senior-Friendly Access", "Private Event Lawn / Hall", "24h Travel Desk"],
    parking: {
      included: true,
      label: "Free On-Site Private Car Parking Included",
      nearestHub: "Hotel Private Parking Compound (Included)",
      costPerHourInr: 0,
      costPerDayInr: 0,
      note: "Situated outside the ghat traffic cordon—ideal for self-drive families and Tempo Travellers."
    },
    mapQuery: "Diamond Hotel Bhelupur Varanasi",
    distances: {
      places: [
        { name: "Assi Ghat", dist: "1.9 km", time: "8 min drive" },
        { name: "Dashashwamedh Ghat", dist: "2.3 km", time: "11 min drive" },
        { name: "Kashi Vishwanath Dham", dist: "2.7 km", time: "13 min drive" },
        { name: "Durga Kund & Tulsi Manas", dist: "1.2 km", time: "5 min drive" }
      ],
      park: { name: "Shaheed Udyan (Sigra Park)", dist: "2.0 km", time: "8 min" },
      hospital: { name: "Apex Hospital (DLW/Durgakund)", dist: "2.1 km", time: "8 min" },
      mall: { name: "IP Vijaya Mall", dist: "0.25 km", time: "3 min walk" },
      transit: [
        { name: "Banaras Railway Station (BSBS)", dist: "3.2 km", time: "12 min" },
        { name: "LBS International Airport (VNS)", dist: "26.0 km", time: "48 min" }
      ]
    }
  }
];