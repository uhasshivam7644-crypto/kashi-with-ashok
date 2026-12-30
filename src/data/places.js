// Places to Visit in Varanasi:
// 1. Unified Ghats Profile (Clubbed single section with all 84+ ghat dropdown + Summer/Winter seasonal timings)
// 2. Clean Non-Ghat Landmarks & Temples (Photo + Name front cards -> Tap for full-backdrop modal)
//    Official booking links appear ONLY where tickets/passes are booked on an official portal.

export const UNIFIED_GHATS_PLACE = {
  id: "varanasi-ghats-unified",
  name: "Sacred Ghats of Varanasi (Assi to Namo & 84 Ghats)",
  hiName: "काशी के पावन ८४ घाट",
  image: "assets/images/assi-ghat.jpg",
  hoursShort: "Open 24h • Seasonal Dawn & Evening Aarti",
  entryTime: "Summer Dawn 4:50 AM / Winter Dawn 5:40 AM (Subah-e-Banaras)",
  closeTime: "Summer Aarti 6:45–7:30 PM / Winter Aarti 6:00–6:45 PM (Dashashwamedh)",
  entryFee: "Free Ghat Access • Private Rowboat ₹1,400–₹2,200 • Motorboat ₹2,800–₹4,000",
  officialUrl: null,
  officialLabel: null,
  fullHistory: "Stretching along a luminous five-kilometer crescent of the Ganga from Assi Ghat in the south past Chet Singh Fort, Harishchandra, Darbhanga, Dashashwamedh, Kashi Vishwanath Corridor (Lalita Ghat), Manikarnika, Scindia, Panchganga, and Rajghat to Namo Ghat and Adi Keshav in the north, Varanasi's 84+ ghats form one of the oldest continuously living riverfronts on earth. Each ghat carries centuries of royal patronage from Maratha, Rajput, Bengali, and Nepali dynasties—blending dawn Vedic chants, classical music at Subah-e-Banaras, pilgrim ablutions, sandstone palatial facades, eternal cremation rituals, and the grand nightly seven-priest fire Aarti at Dashashwamedh.",
  ashokTip: "Because Subah-e-Banaras and Dashashwamedh Ganga Aarti follow sunrise and sunset, timings shift by 45–60 minutes between Summer and Winter. Use the ghat selector and seasonal clock right here or explore all 84 ghats in the 3D sliding window below."
};

export const VARANASI_PLACES = [
  {
    id: "kashi-vishwanath",
    name: "Shri Kashi Vishwanath Dham",
    hiName: "श्री काशी विश्वनाथ धाम",
    image: "assets/images/kashi-corridor.jpg",
    hoursShort: "2:30 AM – 11:00 PM",
    entryTime: "Gates Open 2:30 AM • Mangala Aarti 3:00–4:00 AM • General Darshan 4:00 AM–11:00 PM",
    closeTime: "11:00 PM (Bhog break 11:15 AM–12:20 PM; Shayan Aarti 10:30–11:00 PM)",
    entryFee: "Free General Darshan • Sugam Darshan ₹300 (Official Portal)",
    officialUrl: "https://shrikashivishwanath.org",
    officialLabel: "Book Sugam Darshan & Aarti (shrikashivishwanath.org)",
    fullHistory: "Revered as one of the twelve sacred Jyotirlingas of Lord Shiva, Shri Kashi Vishwanath is the spiritual axis of Varanasi where pilgrims have prayed for millennia for spiritual liberation. Destroyed and rebuilt several times through history, the present sanctum was constructed in 1780 by Maharani Ahilyabai Holkar of Indore, its twin shikharas gilded in pure gold by Maharaja Ranjit Singh of Punjab in 1839, and today unified directly with the sacred Ganga at Lalita Ghat via the sculpted pink Chunar-sandstone Kashi Vishwanath Corridor.",
    ashokTip: "Carry valid photo ID (Aadhaar/Passport) for Sugam Darshan; mobile phones and bags must go into free cloakroom lockers outside. Ashok coordinates seamless early-morning entry right after your sunrise Ganga snan."
  },
  {
    id: "sarnath",
    name: "Sarnath — Dhamek Stupa & Museum",
    hiName: "सारनाथ (धमेख स्तूप एवं संग्रहालय)",
    image: "assets/images/sarnath-stupa.jpg",
    hoursShort: "Stupa 6 AM–6 PM • Museum 9 AM–5 PM",
    entryTime: "Archaeological Ruins Sunrise–Sunset • ASI Museum 9:00 AM–5:00 PM",
    closeTime: "Museum Closed Fridays • Photography banned inside Museum galleries",
    entryFee: "Ruins + Museum: Indians ₹5–₹25 • Foreign Nationals ₹250–₹300",
    officialUrl: "https://asi.paygov.org.in/asi-webapp/#/ticketbooking",
    officialLabel: "ASI Official E-Ticket Booking (asi.paygov.org.in)",
    fullHistory: "Set amid quiet manicured Deer Park lawns just 10 km northeast of Varanasi, Sarnath is the hallowed site where Gautama Buddha delivered his first sermon (Dharmachakrapravartana) after attaining Enlightenment in Bodh Gaya, founding the Buddhist Sangha. Excavated monasteries spanning Mauryan, Kushan, and Gupta dynasties surround the towering 5th-century cylindrical Dhamek Stupa, the inscribed sandstone base of Emperor Ashoka's pillar, and the adjoining ASI Museum preserving India's iconic four-lion National Emblem capital.",
    ashokTip: "Never plan Sarnath Museum on a Friday when galleries stay closed! Book ASI tickets online via the official portal (Sarnath Circle) to skip queues and get a small e-ticket discount."
  },
  {
    id: "durga-kund",
    name: "Durga Kund Mandir",
    hiName: "दुर्गा कुंड मंदिर",
    image: "assets/images/durga-kund.jpg",
    hoursShort: "5:30 AM – 10:30 PM",
    entryTime: "5:30 AM Daily • Evening Aarti ~7:30 PM",
    closeTime: "10:30 PM (Brief noon cleansing break ~1:00–2:30 PM)",
    entryFee: "Free Entry",
    officialUrl: null,
    officialLabel: null,
    fullHistory: "Built in the 18th century in classic Nagara multi-tiered shikhara architecture by the Rani of Natore (Bengal), this vivid vermilion-ochre temple honors Goddess Durga in her fierce protective aspect. Unlike carved human-made icons, the central image is revered as swayambhu (self-manifested), and the temple's eastern terrace overlooks a grand stepped rectangular masonry tank (Durga Kund) that historically connected to the Ganga via subterranean channels.",
    ashokTip: "Pair Durga Kund, Tulsi Manas Mandir, and Sankat Mochan in one tranquil southern loop—they lie within 1.5 km of each other."
  },
  {
    id: "sankat-mochan",
    name: "Sankat Mochan Hanuman Mandir",
    hiName: "संकट मोचन हनुमान मंदिर",
    image: "assets/images/kashi-corridor.jpg",
    hoursShort: "4:30 AM – 10:30 PM (Tue/Sat Midnight)",
    entryTime: "4:30 AM – 12:00 PM & 3:00 PM – 10:30 PM",
    closeTime: "10:30 PM (Open till 12:00 Midnight on Tuesdays & Saturdays)",
    entryFee: "Free Entry (Deposit Phones at Free Cloakroom)",
    officialUrl: null,
    officialLabel: null,
    fullHistory: "Founded in the 16th century by the revered poet-saint Goswami Tulsidas on the very spot amidst tranquil gardens where he experienced a divine vision of Lord Hanuman, Sankat Mochan ('Reliever of Troubles') holds deep devotion for Banaras residents. Beyond daily chanting and fragrant besan laddu offerings, the temple courtyard is famous worldwide for hosting the annual Sankat Mochan Sangeet Samaroh, a week-long overnight classical music festival featuring India's greatest maestros.",
    ashokTip: "Tuesdays and Saturdays bring deeply devotional evening crowds; keep phones and cameras safely inside your car or free entrance lockers."
  },
  {
    id: "tulsi-manas",
    name: "Tulsi Manas Mandir",
    hiName: "तुलसी मानस मंदिर",
    image: "assets/images/heritage-haveli.jpg",
    hoursShort: "5:30 AM – 12 PM • 3:30 – 9 PM",
    entryTime: "5:30 AM – 12:00 PM & 3:30 PM – 9:00 PM Daily",
    closeTime: "9:00 PM (Closed Afternoon 12:00–3:30 PM)",
    entryFee: "Free Temple Entry • ₹10–₹20 Upper Ramayana Diorama",
    officialUrl: null,
    officialLabel: null,
    fullHistory: "Constructed in luminous white Makrana marble in 1964 near the quiet southern quarters of Varanasi, Tulsi Manas Mandir stands on the revered ground where saint-poet Tulsidas composed the Ramcharitmanas in the 16th century. Walking through its cool pillared halls feels like stepping inside a living scripture—every interior marble wall is delicately engraved with sacred verses and scenes from Lord Rama's life, framed by manicured lawns and an upstairs animated Ramayana exhibit.",
    ashokTip: "Kids and elders especially love the upper-floor animated Ramayana diorama right before heading to adjacent Durga Kund."
  },
  {
    id: "kaal-bhairav",
    name: "Kaal Bhairav Mandir (Kotwal of Kashi)",
    hiName: "काल भैरव मंदिर (काशी के कोतवाल)",
    image: "assets/images/ganga-aarti.jpg",
    hoursShort: "5:00 AM – 9:30 PM",
    entryTime: "5:00 AM Daily • Midday Break 1:30 PM – 3:00 PM",
    closeTime: "9:30 PM (Evening Aarti ~8:00 PM)",
    entryFee: "Free Entry",
    officialUrl: null,
    officialLabel: null,
    fullHistory: "Tucked inside the historic Visheshwarganj quarter of old Banaras, Kaal Bhairav Mandir honors Lord Shiva's fierce guardian manifestation—traditionally revered as the 'Kotwal' (Chief Magistrate) of Kashi. According to timeless Banarasi custom, no stay or pilgrimage in Varanasi is complete without seeking Kaal Bhairav's permission and receiving the protective black-thread blessing (kandora) from the sanctum priests beneath ancient silver masks and oil lamps.",
    ashokTip: "Easily combined on foot from the northern end of Kashi Vishwanath Corridor or Maidagin parking; Ashok takes you straight through the cleanest lane entrance."
  },
  {
    id: "bharat-mata",
    name: "Bharat Mata Mandir",
    hiName: "भारत माता मंदिर",
    image: "assets/images/sarnath-stupa.jpg",
    hoursShort: "8:00 AM – 8:00 PM",
    entryTime: "Open Daily 8:00 AM (Campus gates open 5:00 AM – 10:30 PM)",
    closeTime: "8:00 PM Daily",
    entryFee: "Free Entry",
    officialUrl: null,
    officialLabel: null,
    fullHistory: "Built by nationalist and philanthropist Babu Shiv Prasad Gupta and inaugurated by Mahatma Gandhi in 1936 on the Mahatma Gandhi Kashi Vidyapith campus, Bharat Mata Mandir stands completely unique among Indian temples. Rather than traditional deity statues, its tranquil hall centers around a monumental three-dimensional relief map of undivided India sculpted in gleaming white Makrana marble—faithfully rendering the Himalayas, plains, plateaus, rivers, and oceans to exact topographical scale.",
    ashokTip: "A calm 15-minute stop conveniently on the road between Varanasi Cantonment hotels and the old city."
  },
  {
    id: "bhu-vishwanath",
    name: "New Vishwanath Temple (BHU)",
    hiName: "काशी हिंदू विश्वविद्यालय विश्वनाथ मंदिर",
    image: "assets/images/durga-kund.jpg",
    hoursShort: "5:00 AM – 9:00 PM",
    entryTime: "5:00 AM – 12:00 PM & 1:00 PM – 9:00 PM Daily",
    closeTime: "9:00 PM (Midday break 12:00–1:00 PM)",
    entryFee: "Free Entry (Open Parking on BHU Campus)",
    officialUrl: null,
    officialLabel: null,
    fullHistory: "Envisioned by Banaras Hindu University founder Pandit Madan Mohan Malaviya and built over three decades by the Birla family at the heart of BHU's leafy 1,300-acre campus, New Vishwanath Temple rises nearly 250 feet in warm Chunar sandstone and white marble. Open welcomingly to visitors of all backgrounds, its spacious verandas display inscribed verses from the Bhagavad Gita and Upanishads amidst peaceful gardens far removed from old-city congestion.",
    ashokTip: "Visit late afternoon for peaceful marble verandas, zero crowding, and nearby Bharat Kala Bhavan museum inside BHU."
  },
  {
    id: "ramnagar-fort",
    name: "Ramnagar Fort & Royal Museum",
    hiName: "रामनगर किला एवं संग्रहालय",
    image: "assets/images/ramnagar-fort.jpg",
    hoursShort: "10:00 AM – 5:00 PM",
    entryTime: "10:00 AM Daily (Opposite Assi/Tulsi across Ganga)",
    closeTime: "5:00 PM (Closed during major royal Dussehra/Muharram events)",
    entryFee: "Indians ₹50–₹80 • Foreign Nationals ₹200 • Students ₹20 (Gate Ticket)",
    officialUrl: null,
    officialLabel: null,
    fullHistory: "Standing proudly on the eastern bank of the Ganga opposite Assi and Tulsi Ghats, Ramnagar Fort was built in 1750 by Kashi Naresh Maharaja Balwant Singh in warm Chunar sandstone in classic Mughal-Rajput palace style. Inside its riverside courtyards, the Saraswati Bhawan Royal Museum preserves an extraordinary collection of the Varanasi royal family—vintage American automobiles, gilded silver howdahs, medieval royal armories, rare handwritten manuscripts, and an intricate astronomical clock showing astrological constellations.",
    ashokTip: "Cross by pontoon bridge in winter/spring or via Rajghat/Ramnagar Shastri bridge—pair with famous Ramnagar Lassi right outside the fort gate!"
  }
];
