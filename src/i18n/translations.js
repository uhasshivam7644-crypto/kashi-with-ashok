// Multi-Currency Rates & Multi-Language Dictionaries
export const CURRENCIES = {
  INR: { code: "INR", symbol: "₹", rate: 1, label: "Indian Rupee (₹)", decimals: 0 },
  USD: { code: "USD", symbol: "$", rate: 1 / 93.45, label: "US Dollar ($)", decimals: 0 },
  EUR: { code: "EUR", symbol: "€", rate: 1 / 100.6, label: "Euro (€)", decimals: 0 },
  GBP: { code: "GBP", symbol: "£", rate: 1 / 119.0, label: "British Pound (£)", decimals: 0 }
};

export function formatMoney(inrAmount, currencyCode = "INR") {
  const cfg = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const converted = inrAmount * cfg.rate;
  if (currencyCode === "INR") {
    return `₹${Math.round(converted).toLocaleString("en-IN")}`;
  }
  const rounded = converted < 10 ? converted.toFixed(1) : Math.round(converted).toLocaleString("en-US");
  return `${cfg.symbol}${rounded}`;
}

export const UI_STRINGS = {
  en: {
    brandSub: "VARANASI · INDIA",
    navPlaces: "Places",
    navHotels: "Hotels",
    navTravel: "Travel",
    navPackages: "Packages",
    navBudget: "Trip planner",
    navWhatsapp: "Book on WhatsApp",
    heroEyebrow: "PRIVATE TOURS OF KASHI",
    heroLead: "From sunrise on the Ganga to the sacred lanes of Kashi, explore with your local guide, Ashok Kumar Sahu.",
    heroPlanCta: "Plan your trip →",
    heroExploreCta: "Explore places ⌄",
    guideEyebrow: "YOUR LOCAL GUIDE",
    guideBio: "A Varanasi guide for private walks, temple visits and thoughtfully planned journeys. Ashok helps with stays, cars and the little details of your trip.",
    guideCallCta: "Call Ashok →",
    placesEyebrow: "Sacred Landmarks of Kashi",
    placesTitle: "Places to Visit in Varanasi",
    placesSub: "Explore our unified Ghats Guide (with every ghat dropdown & Summer/Winter ritual shifts) or tap any temple & heritage card below to view backdrop history, timings, and official direct booking links.",
    ghatsEyebrow: "Interactive 3D Riverfront Window",
    ghatsTitle: "All 84 Ghats: South (Assi) to North (Namo & Adi Keshav)",
    ghatsSub: "Browse all 84 traditional ghats and Namo Ghat in exact South-to-North geographical order with live riverfront photography.",
    hotelsEyebrow: "Curated Stays + Live Google Map Distances",
    hotelsTitle: "Varanasi Hotels, Rooms & Parking Guide",
    hotelsSub: "Compare every room category, check on-site vs nearest municipal parking fees, and inspect live Google Maps distances in the sidebar.",
    fleetEyebrow: "Private Cars, Coaches, Boats & Guide Fees",
    fleetTitle: "Tour & Travels Fleet + Licensed Guide Tariffs",
    fleetSub: "Transparent per-day, per-hour, airport transfer, and private boat tariffs aligned with guidevaranasi.com standards.",
    packagesEyebrow: "Complete Multi-City Pilgrimage Packages",
    packagesTitle: "Varanasi + Ayodhya + Prayagraj & Gaya Packages",
    packagesSub: "Choose between our 3-city UP Spiritual Triangle or 4-city Grand Maha-Tirtha including Gaya Ji & Bodh Gaya — open the dedicated Packages page for day-by-day plans and every landmark guide.",
    budgetEyebrow: "All-in-One Transparent Estimator",
    budgetTitle: "Your Complete Trip Budget Summary",
    budgetSub: "Combine your hotel, dining, vehicle, boat, guide language, and optional Ayodhya / Prayagraj / Gaya circuits — then send the itemized itinerary straight to Ashok on WhatsApp."
  },
  hi: {
    brandSub: "वाराणसी · भारत",
    navPlaces: "प्रमुख स्थल",
    navHotels: "होटल",
    navTravel: "वाहन व गाइड",
    navPackages: "तीर्थ पैकेज",
    navBudget: "यात्रा बजट",
    navWhatsapp: "WhatsApp बुकिंग",
    heroEyebrow: "काशी की निजी और आध्यात्मिक यात्रा",
    heroLead: "माँ गंगा के सूर्योदय से काशी की पावन गलियों तक — स्थानीय लाइसेंस प्राप्त गाइड अशोक कुमार साहू के साथ सहज यात्रा करें।",
    heroPlanCta: "यात्रा प्लान करें →",
    heroExploreCta: "प्रमुख स्थल देखें ⌄",
    guideEyebrow: "आपके स्थानीय गाइड",
    guideBio: "निजी काशी दर्शन, मंदिर यात्रा, होटल व्यवस्था, वाहन व संपूर्ण यात्रा मार्गदर्शन के लिए अशोक कुमार साहू सदैव आपके साथ।",
    guideCallCta: "अशोक को कॉल करें →",
    placesEyebrow: "काशी के पावन तीर्थ व धरोहर",
    placesTitle: "वाराणसी के प्रमुख दर्शनीय स्थल",
    placesSub: "सभी 84 घाटों का एकीकृत सेक्शन (घाट ड्रॉपडाउन व गर्मी/सर्दी आरती समय सहित) देखें या किसी भी मंदिर की फोटो पर टैप कर इतिहास व आधिकारिक बुकिंग लिंक खोलें।",
    ghatsEyebrow: "3D इंटरैक्टिव घाट दर्शन",
    ghatsTitle: "दक्षिण (अस्सी घाट) से उत्तर (नमो व आदिकेशव घाट) तक सभी 84 घाट",
    ghatsSub: "भौगोलिक क्रम में प्रत्येक घाट की फोटो, इतिहास व विशेषता देखने के लिए स्लाइड या ड्रैग करें।",
    hotelsEyebrow: "होटल, रूम श्रेणियाँ, पार्किंग व गूगल मैप",
    hotelsTitle: "वाराणसी के प्रमुख होटल, कमरे व पार्किंग विवरण",
    hotelsSub: "सभी रूम श्रेणियाँ देखें, पार्किंग शुल्क जानें और साइडबार में गूगल मैप दूरी देखें।",
    fleetEyebrow: "टूर एंड ट्रेवल्स वाहन व गाइड शुल्क",
    fleetTitle: "कार, टेम्पो ट्रैवलर, बस, नाव व गाइड दरें",
    fleetSub: "guidevaranasi.com मानकों के अनुसार स्पष्ट प्रति दिन, प्रति घंटा व एयरपोर्ट दरें।",
    packagesEyebrow: "मल्टी-सिटी आध्यात्मिक यात्रा पैकेज",
    packagesTitle: "वाराणसी + अयोध्या + प्रयागराज एवं गया पैकेज",
    packagesSub: "दोनों मुख्य तीर्थ पैकेज (3-शहर UP त्रिकोण या 4-शहर गया सहित) देखें और समर्पित पैकेज पेज पर पूरा दैनिक कार्यक्रम व हर मंदिर-घाट की जानकारी पढ़ें।",
    budgetEyebrow: "संपूर्ण यात्रा लागत कैलकुलेटर",
    budgetTitle: "आपकी पूरी यात्रा का पारदर्शी बजट सारांश",
    budgetSub: "अपना होटल, भोजन, वाहन, नाव, गाइड भाषा व अतिरिक्त तीर्थ चुनें और पूरा बजट WhatsApp पर भेजें।"
  }
};

export const INTL_WELCOME_CARDS = [
  {
    code: "fr",
    name: "Français (French)",
    guideNote: "Ashok parle couramment français (Diplômé)",
    greeting: "Namasté ! Visitez Bénarès, les 84 ghats, Sarnath et l'Aarti du Gange avec Ashok Kumar Sahu, guide officiel francophone agréé par le Ministère du Tourisme (ex-Taj & Radisson). Hôtels vérifiés, bateau privé et voiture climatisée inclus sur mesure.",
    cta: "Réserver sur WhatsApp (FR)"
  },
  {
    code: "es",
    name: "Español (Spanish)",
    guideNote: "Ashok habla español con fluidez (Diplomado)",
    greeting: "¡Namasté! Descubre Varanasi, el amanecer en el Ganges, Sarnath y el Triángulo Espiritual con Ashok Kumar Sahu, guía oficial certificado en español. Traslados privados, hoteles seleccionados y precios transparentes sin comisiones ocultas.",
    cta: "Reservar por WhatsApp (ES)"
  },
  {
    code: "ja",
    name: "日本語 (Japanese)",
    guideNote: "日本語専任パートナー手配可 / 英語対応",
    greeting: "ナマステ！インド政府公認ガイドのアショク・クマール・サフが、早朝のガンジス川ボート遊覧、サルナート（初転法輪の地）、ブッダガヤ巡礼、安全なホテルと専用車を明朗会計でご案内いたします。",
    cta: "WhatsAppで日本語相談"
  },
  {
    code: "de",
    name: "Deutsch (German)",
    guideNote: "Deutschsprachiger Partner-Guide verfügbar",
    greeting: "Namaste! Erleben Sie Varanasi, Sarnath und die heiligen Ghats zum Sonnenaufgang mit lizenzierten Guides, geprüften Boutique-Hotels, transparenten Mietwagenpreisen und direkter Google-Maps-Entfernungsübersicht.",
    cta: "Per WhatsApp anfragen (DE)"
  }
];