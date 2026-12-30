// Dedicated Multi-City Pilgrimage Packages Data
// Package 1: Varanasi + Ayodhya + Prayagraj (UP Spiritual Triangle)
// Package 2: Varanasi + Ayodhya + Prayagraj + Gaya (Grand Maha-Tirtha & Pind Daan / Bodh Gaya)

export const DEEP_CIRCUIT_PLACES = {
  varanasi: [
    {
      id: "pkg-vns-vishwanath",
      name: "Shri Kashi Vishwanath Dham & Corridor",
      image: "assets/images/kashi-corridor.jpg",
      hoursShort: "2:30 AM – 11:00 PM",
      entryTime: "Gates Open 2:30 AM • General Darshan 4:00 AM–11:00 PM",
      closeTime: "11:00 PM (Bhog break 11:15 AM–12:20 PM)",
      entryFee: "Free Entry • Sugam Darshan ₹300",
      officialUrl: "https://shrikashivishwanath.org",
      officialLabel: "Official Portal (shrikashivishwanath.org)",
      fullHistory: "Revered as one of the twelve sacred Jyotirlingas of Lord Shiva, Shri Kashi Vishwanath is the spiritual heart of Varanasi. Rebuilt in 1780 by Maharani Ahilyabai Holkar and gilded in pure gold by Maharaja Ranjit Singh in 1839, the temple now connects directly to Lalita Ghat on the Ganga through the sculpted Chunar-sandstone Kashi Vishwanath Corridor for effortless pilgrim darshan.",
      ashokTip: "Carry Aadhaar/Passport for Sugam Darshan; Ashok handles cloakroom logistics and early-morning queue entry."
    },
    {
      id: "pkg-vns-ghats",
      name: "Assi Subah-e-Banaras & Dashashwamedh Aarti",
      image: "assets/images/ganga-aarti.jpg",
      hoursShort: "Dawn 4:50/5:40 AM • Dusk 6:45/6:00 PM",
      entryTime: "Subah-e-Banaras Dawn • Evening Ganga Aarti Dusk",
      closeTime: "24h Ghat Access • Seasonal 45–60 min sunset shift",
      entryFee: "Free Steps • Private Boat ₹1,400–₹4,000",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "From the tranquil Vedic chants, classical music, and sunrise boat launches of Assi Ghat (Subah-e-Banaras) past Manikarnika to the dramatic seven-priest nightly Ganga Aarti at Dashashwamedh Ghat, Varanasi's riverfront offers a complete morning-to-twilight immersion in living devotion along historic royal stone palaces.",
      ashokTip: "In Winter (Oct–Mar) reach Dashashwamedh by 5:15 PM; in Summer (Apr–Sep) by 6:00 PM."
    },
    {
      id: "pkg-vns-sarnath",
      name: "Sarnath (Dhamek Stupa & ASI Museum)",
      image: "assets/images/sarnath-stupa.jpg",
      hoursShort: "Stupa 6 AM–6 PM • Museum 9 AM–5 PM",
      entryTime: "Stupa Sunrise–Sunset • Museum 9:00 AM–5:00 PM",
      closeTime: "Museum Closed Fridays",
      entryFee: "Indians ₹5–₹25 • Foreigners ₹250–₹300",
      officialUrl: "https://asi.paygov.org.in/asi-webapp/#/ticketbooking",
      officialLabel: "ASI E-Tickets (asi.paygov.org.in)",
      fullHistory: "Set inside tranquil Deer Park lawns 10 km from Varanasi, Sarnath is where Gautama Buddha delivered his first sermon (Dharmachakrapravartana) to five disciples. Walk among ancient monastic ruins, the imposing 5th-century Dhamek Stupa, Ashoka's inscribed pillar base, Mulagandha Kuti Vihara frescoes, and the ASI Museum housing India's four-lion National Emblem.",
      ashokTip: "Book ASI online tickets for Sarnath Circle beforehand; avoid planning the museum on Fridays."
    },
    {
      id: "pkg-vns-temples",
      name: "Kaal Bhairav, Sankat Mochan & Durga Kund",
      image: "assets/images/durga-kund.jpg",
      hoursShort: "5:00 AM – 10:30 PM",
      entryTime: "Morning 5:00 AM • Afternoon rest breaks vary by shrine",
      closeTime: "9:30–10:30 PM (Sankat Mochan till Midnight Tue/Sat)",
      entryFee: "Free Entry",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Discover the spiritual guardian trio of old Kashi: Kotwal Kaal Bhairav in Visheshwarganj (whose blessing tradition says every pilgrim must seek), Tulsidas-founded Sankat Mochan Hanuman Mandir amid quiet groves, and the 18th-century vermilion Nagara-style Durga Kund overlooking its historic stepped tank.",
      ashokTip: "Leave phones in your car or cloakrooms outside Sankat Mochan before entering."
    }
  ],
  prayagraj: [
    {
      id: "triveni-sangam",
      name: "Triveni Sangam Confluence",
      image: "assets/images/sunrise-boat.jpg",
      hoursShort: "Open 24h • Boats 6 AM – 6 PM",
      entryTime: "Best Sunrise Holy Dip 5:30 AM – 9:30 AM",
      closeTime: "Boats close at Sunset (~6:00 PM)",
      entryFee: "Free Ghat • Boat Charter ₹600–₹1,400",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Revered as Tirtharaj Prayag—the king of pilgrimage centers—Triveni Sangam is the dramatic visible confluence where the turquoise waters of the Yamuna meet the pale-golden Ganga alongside the mythical subterranean Saraswati. Crossing by painted wooden boat to take a holy dip and offer ancestral prayers is the centerpiece of Prayagraj, venue of the historic Magh Mela and Kumbh Mela.",
      ashokTip: "Ashok pre-fixes licensed boats from Arail Ghat or Sangam Nose so you witness the two-tone river merge cleanly without tout overcharging."
    },
    {
      id: "bade-hanuman",
      name: "Bade Hanuman Ji & Akshayavat (Prayagraj Fort)",
      image: "assets/images/assi-ghat.jpg",
      hoursShort: "5:00 AM – 10:00 PM",
      entryTime: "5:00 AM Daily (Midday break 2:00–4:00 PM)",
      closeTime: "10:00 PM",
      entryFee: "Free Entry",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Located right beside the Sangam embankments, the sunken Bade Hanuman Ji shrine houses a unique 20-foot reclining idol of Lord Hanuman believed to be naturally bathed by monsoon Ganga waters. Adjacent inside the historic 16th-century Prayagraj Fort walls stand the immortal Akshayavat sacred banyan tree and the subterranean Patalpuri shrine.",
      ashokTip: "Traditional pilgrimage sequence pairs morning Sangam Snan directly with Bade Hanuman darshan."
    },
    {
      id: "anand-bhavan",
      name: "Anand Bhavan & Alopi Devi Shaktipeeth",
      image: "assets/images/heritage-haveli.jpg",
      hoursShort: "Anand Bhavan 9:30 AM–5 PM (Closed Mon)",
      entryTime: "9:30 AM (Alopi Devi Temple 5:00 AM–9:30 PM)",
      closeTime: "5:00 PM (Anand Bhavan closed Mondays)",
      entryFee: "Anand Bhavan ₹70 • Alopi Devi Free",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Alopi Devi Mandir is a uniquely revered Shaktipeeth where devotees honor a wooden swinging carriage (doli) rather than an anthropomorphic idol, marking the final spot where Goddess Sati's essence rested. Nearby, Anand Bhavan preserves the stately early-20th-century Nehru family residence, freedom-movement archives, and Jawahar Planetarium.",
      ashokTip: "On Mondays when Anand Bhavan closes, Ashok substitutes historic Khusro Bagh & Chandrashekhar Azad Park."
    }
  ],
  ayodhya: [
    {
      id: "ram-mandir",
      name: "Shri Ram Janmabhoomi Mandir",
      image: "assets/images/ayodhya-sangam.jpg",
      hoursShort: "Darshan 7:00 AM – 6:45 PM (Gates 4 AM–10 PM)",
      entryTime: "Morning 7:00–11:30 AM • Afternoon 1:35–6:45 PM",
      closeTime: "Shayan Aarti 9:30 PM (Bhog break 12–1:30 PM)",
      entryFee: "Free Darshan & Online Passes (Official Trust)",
      officialUrl: "https://online.srjbtkshetra.org",
      officialLabel: "Official Ram Mandir Passes (srjbtkshetra.org)",
      fullHistory: "Monumentally crafted in intricately carved Bansi Paharpur pink sandstone using traditional Nagara architecture without a single ounce of iron, Shri Ram Janmabhoomi Mandir rises at the heart of Ayodhya. Inside its serene marble sanctum, pilgrims behold the five-year-old Balak Ram Lalla idol sculpted in dark Krishna Shila stone amidst grand pillared mandapas.",
      ashokTip: "Book free online Sugam Darshan or Aarti passes weeks ahead on srjbtkshetra.org; phones and smartwatches stay in the free Ram Path cloakroom."
    },
    {
      id: "hanuman-garhi",
      name: "Hanuman Garhi, Kanak Bhawan & Dashrath Mahal",
      image: "assets/images/kashi-corridor.jpg",
      hoursShort: "5:00 AM – 10:00 PM",
      entryTime: "Hanuman Garhi 5:00 AM • Kanak Bhawan 8 AM–12 PM & 4–9 PM",
      closeTime: "9:00 PM – 10:00 PM",
      entryFee: "Free Entry",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Following cherished Ayodhya pilgrimage custom, devotees climb the 76 steps of the 10th-century fortress temple Hanuman Garhi first to seek Lord Hanuman's permission before visiting Ram Lalla. Minutes away on the Ram Kot promenade stand gold-crowned Kanak Bhawan—gifted to Devi Sita by Queen Kaikeyi—and the ancient pillared courtyard of Raja Dashrath's Mahal.",
      ashokTip: "All three sit on one pleasant walkable Ram Kot loop best explored before 10:30 AM."
    },
    {
      id: "saryu-ghat",
      name: "Saryu Ghat, Ram Ki Paidi & Guptar Ghat",
      image: "assets/images/ganga-aarti.jpg",
      hoursShort: "Open 24h • Evening Saryu Aarti ~6:30 PM",
      entryTime: "Sunrise Snan & Boating 5:15 AM • Dusk Aarti ~6:15–7 PM",
      closeTime: "Open 24 Hours",
      entryFee: "Free",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Lining the tranquil Saryu River near historic Nageshwarnath Temple, the sweeping sandstone steps of Ram Ki Paidi glow every evening with oil lamps, rhythmic conch shells, and devotional Saryu Aarti. Upstream lies serene, tree-shaded Guptar Ghat, revered in epic tradition as the spot where Lord Rama stepped into the Saryu at the conclusion of his earthly incarnation.",
      ashokTip: "Attend evening Saryu Aarti on Ram Ki Paidi steps and enjoy serene riverfront views without the rush of main Ram Path."
    }
  ],
  gaya: [
    {
      id: "vishnupad",
      name: "Vishnupad Mandir & Phalgu Pind Daan",
      image: "assets/images/ayodhya-sangam.jpg",
      hoursShort: "6:00 AM – 8:30 PM",
      entryTime: "6:00 AM Daily • Pind Daan Morning 6:00 AM – 1:00 PM",
      closeTime: "8:30 PM (Electronics prohibited inside)",
      entryFee: "Free Entry • Transparent Pind Daan ₹2,500–₹8,500",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Rebuilt in sculpted dark basalt stone by Queen Ahilyabai Holkar in 1787 beside the sandy banks of the Phalgu River, Vishnupad Mandir enshrines Lord Vishnu's sacred 40-centimeter Dharma Shila footprint within an octagonal silver-plated basin. Recognized across Hinduism as the supreme seat for Pitra Paksha and annual ancestral Pind Daan, families gather here in deep gratitude to pray for the liberation of forebears.",
      ashokTip: "Ashok coordinates vetted Gayawal Panda / Tirth Purohit priests with fixed Samagri & Dakshina upfront so families experience serene, dignified rituals."
    },
    {
      id: "gaya-akshayavat-mangla",
      name: "Akshayavat Gaya, Mangla Gauri & Pretshila Hill",
      image: "assets/images/durga-kund.jpg",
      hoursShort: "6:00 AM – 8:00 PM",
      entryTime: "6:00 AM Daily (Core Pind Daan Vedi Circuit)",
      closeTime: "8:00 PM",
      entryFee: "Free Entry",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Traditional Gaya Shradh rituals progress smoothly across sacred vedis from the Phalgu riverbanks and hillside Ramshila/Pretshila shrines to the ancient hilltop Mangla Gauri Shaktipeeth, culminating respectfully under Gaya's immortal Akshayavat Banyan tree where priests offer final blessings for family peace and ancestral fulfillment.",
      ashokTip: "Plan 6:30 AM to 1:30 PM for the full Vedi circuit before heading 15 km south to peaceful Bodh Gaya."
    },
    {
      id: "mahabodhi",
      name: "Mahabodhi Temple (UNESCO Bodh Gaya)",
      image: "assets/images/bodhgaya-temple.jpg",
      hoursShort: "5:00 AM – 9:00 PM",
      entryTime: "5:00 AM • Morning Sutta Chanting 5:30 AM • Evening 6:00 PM",
      closeTime: "9:00 PM (Strict Security; No Phones Inside)",
      entryFee: "Free Entry (Camera ₹100; Free Phone Cloakroom)",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "A UNESCO World Heritage sanctuary originally founded by Emperor Ashoka in the 3rd century BCE, the soaring 55-meter carved Mahabodhi Temple marks the exact place where Siddhartha Gautama attained Supreme Enlightenment. Beside the sanctum spreads the sacred Bodhi Tree shading the Vajrasana diamond seat, surrounded by peaceful circumambulation paths, golden stupas, and chanting monks from across the Buddhist world.",
      ashokTip: "Deposit phones in the free gate locker and sit quietly beneath the Bodhi Tree during the 6:00 PM evening chanting."
    },
    {
      id: "great-buddha-dungeshwari",
      name: "80ft Great Buddha, Monasteries & Dungeshwari Caves",
      image: "assets/images/sarnath-stupa.jpg",
      hoursShort: "7:00 AM – 5:30 PM",
      entryTime: "7:00 AM – 12:00 PM & 2:00 PM – 5:30 PM",
      closeTime: "5:30 PM",
      entryFee: "Free Entry",
      officialUrl: null,
      officialLabel: null,
      fullHistory: "Just beyond the Mahabodhi complex rises the majestic 80-foot Chunar-sandstone Great Buddha statue framed by serene gardens and distinctive monasteries built by the Thai, Japanese, Tibetan, and Bhutanese communities. Across the tranquil Niranjana river lie Sujata Kuti—honoring the village woman whose milk-rice revived the ascetic Siddhartha—and the peaceful hilltop Dungeshwari meditation caves.",
      ashokTip: "Bridging Bodh Gaya with Sarnath connects both the site of Buddha's Enlightenment and the site of His First Sermon."
    }
  ]
};

export const CIRCUIT_COLUMNS = {
  triangle: {
    id: "up-triangle-3n4d",
    slug: "triangle",
    badge: "Package 1 • 3 Sacred Cities • 4 Nights / 5 Days",
    title: "Varanasi + Ayodhya + Prayagraj Package",
    subtitle: "The UP Spiritual Triangle — Kashi Vishwanath, Triveni Sangam & Shri Ram Janmabhoomi",
    heroImage: "assets/images/ayodhya-sangam.jpg",
    pricePerPersonInr: 18500,
    routeSummary: "Varanasi (2N) → Prayagraj (1N, 125 km / 2.5–3h) → Ayodhya (1N, 165 km / 3.5–4h) → Varanasi Return (210 km / 4.5h)",
    teaserPoints: [
      "Private AC car + Ganga & Triveni Sangam boats included",
      "3–4 star vetted stays with breakfast across all 3 cities",
      "Ashok's full temple, aarti & Ram Mandir pass assistance"
    ],
    packageSummary: "Designed for Indian families, senior citizens, and NRIs wanting calm, seamless darshan across Lord Shiva's Kashi, the holy Triveni Sangam confluence in Prayagraj, and Shri Ram Janmabhoomi in Ayodhya—with zero rush, elder-friendly pacing, and transparent pricing.",
    dayByDay: [
      { day: "Day 1", title: "Varanasi Arrival & Evening Ganga Aarti", desc: "Airport/station pickup, hotel check-in, sunset boat glide past the ghats and prime front-row Dashashwamedh Ganga Aarti." },
      { day: "Day 2", title: "Kashi Sunrise, Vishwanath Corridor & Sarnath", desc: "Early Subah-e-Banaras at Assi Ghat, Kashi Vishwanath Dham & Kaal Bhairav darshan, afternoon Sarnath Dhamek Stupa & ASI Museum." },
      { day: "Day 3", title: "Varanasi → Prayagraj (125 km / 3 hrs)", desc: "Scenic morning drive to Prayagraj; licensed Sangam confluence boat & holy dip, Bade Hanuman Ji, Akshayavat Fort & Anand Bhavan." },
      { day: "Day 4", title: "Prayagraj → Ayodhya Dham (165 km / 4 hrs)", desc: "Hanuman Garhi, Kanak Bhawan, Shri Ram Janmabhoomi Darshan, Dashrath Mahal and evening Ram Ki Paidi Saryu Aarti." },
      { day: "Day 5", title: "Morning Ayodhya Calm & Departure", desc: "Optional Guptar Ghat morning walk followed by transfer to Ayodhya or Varanasi airport / railway station." }
    ],
    staysNote: "Standard tier includes 3-Star Comfort Hotels (Temple on Ganges / Diamond / UPSTDC Ilawart / Ram Path Boutique) with daily breakfast; upgradeable to Taj, BrijRama, or Praveg Saryu.",
    citySections: [
      { city: "Varanasi (Kashi)", distNote: "Starting Hub • 2 Nights", places: DEEP_CIRCUIT_PLACES.varanasi },
      { city: "Prayagraj (Tirtharaj)", distNote: "125 km from Varanasi • 2.5–3 hrs", places: DEEP_CIRCUIT_PLACES.prayagraj },
      { city: "Ayodhya Dham", distNote: "165 km from Prayagraj / 210 km from Varanasi", places: DEEP_CIRCUIT_PLACES.ayodhya }
    ]
  },
  grandGaya: {
    id: "maha-tirtha-6n7d",
    slug: "gaya",
    badge: "Package 2 • 4 Sacred Cities • 6 Nights / 7 Days",
    title: "Varanasi + Ayodhya + Prayagraj + Gaya Package",
    subtitle: "The Grand Maha-Tirtha — Kashi Moksha, Gaya Ji Pind Daan, Bodh Gaya, Sangam & Ayodhya",
    heroImage: "assets/images/bodhgaya-temple.jpg",
    pricePerPersonInr: 29500,
    routeSummary: "Varanasi (2N) ↔ Gaya Ji & Bodh Gaya (1N, 245 km / 5.5h NH-19) → Prayagraj (1N, 125 km) → Ayodhya (2N, 165 km)",
    teaserPoints: [
      "Complete 4-city itinerary incl. Gaya Ji Pind Daan & Bodh Gaya",
      "Transparent Gayawal Panda coordination (no tout pressure)",
      "Private AC Innova/Sedan, Ganga & Sangam boats + breakfast"
    ],
    packageSummary: "Our complete ancestral Moksha and Enlightenment pilgrimage. Combines sacred Pind Daan at Gaya's Vishnupad Mandir and tranquil contemplation at UNESCO Mahabodhi Temple with the entire Kashi–Prayagraj–Ayodhya circuit—guided personally with vetted hotels across all four cities.",
    dayByDay: [
      { day: "Day 1", title: "Varanasi Arrival & Evening Boat Aarti", desc: "Private pickup from LBS Airport or Cantt Station, check-in and serene evening Ganga Aarti viewing from a private boat." },
      { day: "Day 2", title: "Kashi Temples, Old Lanes & Sarnath", desc: "Subah-e-Banaras sunrise, Kashi Vishwanath Dham, Sankat Mochan, Durga Kund and afternoon Sarnath Buddhist Circuit." },
      { day: "Day 3", title: "Varanasi → Bodh Gaya (245 km / 5.5 hrs)", desc: "Drive east via NH-19 Grand Trunk Road to Bodh Gaya; evening monk chanting under the sacred Bodhi Tree at Mahabodhi Temple." },
      { day: "Day 4", title: "Gaya Ji Pind Daan & Monasteries → Varanasi", desc: "Dawn Vishnupad Mandir, Phalgu River & Akshayavat Pind Daan with vetted Gayawal Panda; 80ft Great Buddha & monasteries; return to Varanasi." },
      { day: "Day 5", title: "Varanasi → Prayagraj Sangam (125 km / 3 hrs)", desc: "Morning drive for private Sangam confluence boat, Bade Hanuman Ji, Akshayavat & Anand Bhavan; overnight Prayagraj." },
      { day: "Day 6", title: "Prayagraj → Ayodhya Dham (165 km / 4 hrs)", desc: "Shri Ram Janmabhoomi Darshan, Hanuman Garhi, Kanak Bhawan, Dashrath Mahal & evening Ram Ki Paidi Saryu Aarti." },
      { day: "Day 7", title: "Morning Saryu Walk & Departure", desc: "Unrushed Guptar Ghat morning visit and drop-off at Ayodhya or Varanasi airport / railway station." }
    ],
    staysNote: "Includes 3–4 Star Hotels across all 4 cities (incl. BSTDC Siddharth Vihar / Mahabodhi Resort in Bodh Gaya + daily breakfast). Pind Daan Samagri & Dakshina itemized cleanly upfront (₹2,500–₹8,500 by ritual scope).",
    citySections: [
      { city: "Gaya Ji & Bodh Gaya (Bihar)", distNote: "245 km from Varanasi • 5–6 hrs via NH-19", places: DEEP_CIRCUIT_PLACES.gaya },
      { city: "Varanasi (Kashi)", distNote: "Core Hub • 2+ Nights", places: DEEP_CIRCUIT_PLACES.varanasi },
      { city: "Prayagraj (Tirtharaj)", distNote: "125 km from Varanasi • 2.5–3 hrs", places: DEEP_CIRCUIT_PLACES.prayagraj },
      { city: "Ayodhya Dham", distNote: "165 km from Prayagraj • 3.5–4 hrs", places: DEEP_CIRCUIT_PLACES.ayodhya }
    ]
  }
};

export const CIRCUIT_ADDONS = [
  {
    id: "none",
    name: "Varanasi + Sarnath Only (No Outstation Add-On)",
    duration: "Core Kashi Stay",
    pricePerPersonInr: 0,
    highlights: "Focus exclusively on Kashi's 84 Ghats, Vishwanath Corridor, Ganga Aarti & Sarnath."
  },
  {
    id: "prayagraj-day",
    name: "Prayagraj Sangam Day Excursion (Ex-Varanasi)",
    duration: "1 Full Day (125 km each way)",
    pricePerPersonInr: 3600,
    highlights: "Private AC car + Sangam Boat + Bade Hanuman + Akshayavat + Guide."
  },
  {
    id: "up-triangle-3n4d",
    name: "Varanasi + Ayodhya + Prayagraj Package (4N/5D)",
    duration: "4 Nights / 5 Days",
    pricePerPersonInr: 18500,
    highlights: "3-city UP Spiritual Triangle with hotels, breakfast, AC vehicle, Ganga & Sangam boats & guiding."
  },
  {
    id: "gaya-bodhgaya-1n2d",
    name: "Gaya Ji (Pind Daan) + Bodh Gaya Add-On (1N/2D)",
    duration: "1 Night / 2 Days (245 km each way)",
    pricePerPersonInr: 9200,
    highlights: "1N Bodh Gaya stay, AC car, Vishnupad Pind Daan coordination & Mahabodhi tour."
  },
  {
    id: "maha-tirtha-6n7d",
    name: "Varanasi + Ayodhya + Prayagraj + Gaya Package (6N/7D)",
    duration: "6 Nights / 7 Days",
    pricePerPersonInr: 29500,
    highlights: "Complete 4-city Maha-Tirtha circuit including Gaya Ji, Bodh Gaya, Sangam, Ayodhya & Kashi."
  }
];
