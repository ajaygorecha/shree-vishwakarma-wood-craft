// Bilingual dictionary. English (en) is the PRIMARY language and is written into HTML source.
// Gujarati (gu) is the toggle. Grouped: nav.*, cta.*, footer.*, home.*, prod.*, etc.
export const strings = {
  en: {
    // used by tests — do not remove
    "cta.whatsapp":"Chat on WhatsApp",
    "only.en":"English only",

    // nav
    "nav.home":"Home", "nav.furniture":"Furniture", "nav.products":"Products",
    "nav.about":"About", "nav.contact":"Contact", "nav.pricing":"Get Price",
    "nav.privacy":"Privacy Policy", "nav.lang":"ગુજરાતી",

    // cta
    "cta.enquiry":"Enquire", "cta.requestPrice":"Get Price",
    "cta.getQuote":"Get a Quote", "cta.viewProducts":"View Catalogue",
    "cta.viewFurniture":"See Furniture", "cta.whatsappNow":"Ask on WhatsApp",

    // footer
    "footer.tagline":"Custom furniture, wooden doors and woodcraft, handmade in Halvad and delivered across the region.",
    "footer.links":"Quick Links", "footer.contactHead":"Contact", "footer.serveHead":"Service Area",
    "footer.serveArea":"Halvad, Morbi, Maliya, Tankara, Dhrangadhra and within 50 km.",
    "footer.hours":"Mon–Sat · 9:00–20:00", "footer.indiamart":"Buy on IndiaMART",
    "footer.rights":"All rights reserved.",
    "contact.address":"1/2, Behind Nexa Showroom, Maliya Highway, Halvad – 363330",

    // hero
    "home.eyebrow":"Halvad • Custom Furniture & Woodcraft",
    "home.heroTitle":"Custom furniture, doors & woodcraft — built to order",
    "home.heroSub":"Shree Vishwakarma Wood Craft designs and builds tables, chairs, sofas, TV units, beds and wooden doors in solid wood — plus door handles, beading strips and plastering trowels for the trade.",
    "home.heroBadge":"10+ years of craft",
    "home.trust1b":"10+", "home.trust1s":"years of craft",
    "home.trust2b":"100%", "home.trust2s":"made to order",
    "home.trust3b":"50 km", "home.trust3s":"delivery & service",

    // why
    "home.whyEyebrow":"Why choose us", "home.whyTitle":"Craft that lasts a lifetime",
    "why.f1t":"Made to your size", "why.f1d":"Every piece is built to your measurements and design.",
    "why.f2t":"Seasoned solid wood", "why.f2d":"Durable, well-seasoned timber — not particle board.",
    "why.f3t":"Handcrafted finish", "why.f3d":"Traditional joinery and a smooth, lasting finish.",
    "why.f4t":"Delivery & fitting", "why.f4d":"Delivered and fitted across Halvad + 50 km.",

    // furniture showcase
    "home.furnEyebrow":"What we make", "home.furnTitle":"Furniture, made to order",
    "home.furnSub":"From a single chair to a full home — designed and built in solid wood.",
    "home.furnCta":"See all furniture",
    "home.madeTag":"Made to order",

    // hardware section
    "home.hwEyebrow":"For the trade", "home.hwTitle":"Wooden hardware & tools",
    "home.hwSub":"Priced products for carpenters, contractors and masons.",
    "home.priceHidden":"Price on request",

    // craftsmanship band
    "home.craftEyebrow":"Our craft", "home.craftTitle":"From raw timber to finished piece",
    "home.craftDesc":"We season the wood, shape it by hand, and finish every joint — so your furniture lasts for years.",
    "home.craft1":"Seasoned, selected timber",
    "home.craft2":"Hand-built joinery",
    "home.craft3":"Smooth, durable finish",

    // furniture product names/descriptions
    "prod.table.name":"Dining & Center Tables", "prod.table.desc":"Solid-wood dining, coffee and center tables, made to your size.",
    "prod.chair.name":"Chairs & Seating", "prod.chair.desc":"Sturdy, comfortable wooden chairs and seating.",
    "prod.sofa.name":"Wooden Sofa Sets", "prod.sofa.desc":"Custom wooden sofa frames and sets.",
    "prod.tvunit.name":"TV Units", "prod.tvunit.desc":"Wall and floor TV units with storage.",
    "prod.bed.name":"Beds & Cots", "prod.bed.desc":"Double and single beds with headboards and storage.",
    "prod.door.name":"Wooden Doors", "prod.door.desc":"Solid wooden doors and frames, made to fit.",
    "prod.custom.name":"Custom Furniture", "prod.custom.desc":"Any piece, built to your design and measurements.",

    // hardware product names/descriptions
    "prod.doorHandle.name":"Wooden Door Handle", "prod.doorHandle.desc":"Hand-shaped handles for doors and cabinets.",
    "prod.beading.name":"Beading Strip (Bidding Patti)", "prod.beading.desc":"Finishing strips in traditional sizes.",
    "prod.trowel.name":"Wood Plastering Trowel", "prod.trowel.desc":"Wooden plastering trowels (Gurmala / Kadiya na Randha) for masons.",

    // indiamart
    "home.imartEyebrow":"Across Gujarat", "home.imartTitle":"Buy hardware wholesale on IndiaMART",
    "home.imartDesc":"For traders, carpenters and masons across Gujarat — order our wooden hardware via IndiaMART.",
    "home.imartCta":"View on IndiaMART",

    // testimonials
    "home.testiEyebrow":"Testimonials", "home.testiTitle":"Trusted by families & the trade",
    "home.t1":"They built our dining table and TV unit exactly to size — excellent finish.",
    "home.t1n":"Ramesh Suthar", "home.t1r":"Homeowner, Morbi",
    "home.t2":"Our wooden door and bed were delivered on time and fitted perfectly.",
    "home.t2n":"Nita Patel", "home.t2r":"Customer, Halvad",
    "home.t3":"Reliable for bulk beading strips and handles at fair rates.",
    "home.t3n":"Altaf Shaikh", "home.t3r":"Contractor, Dhrangadhra",

    // faq
    "home.faqEyebrow":"FAQ", "home.faqTitle":"Frequently asked questions",
    "home.q1":"Do you make furniture to custom sizes?",
    "home.a1":"Yes — tables, chairs, sofas, TV units, beds and doors are all built to your measurements and design.",
    "home.q2":"How do I get a price?",
    "home.a2":"Share your requirement on WhatsApp (a photo or rough sketch helps) and we'll give you a quote. Hardware products have an instant estimate calculator on the site.",
    "home.q3":"Which areas do you serve?",
    "home.a3":"Halvad and 50 km around — Morbi, Maliya, Tankara, Dhrangadhra — with delivery and fitting. Hardware ships across Gujarat via IndiaMART.",
    "home.q4":"What wood do you use?",
    "home.a4":"Seasoned, durable solid timber suited to each piece — we'll advise the best option for your budget.",
    "home.q5":"Do you also repair furniture?",
    "home.a5":"Yes, we also repair and maintain wooden furniture, though our main work is building new, custom pieces.",

    // contact teaser
    "home.contactEyebrow":"Get in touch", "home.contactTitle":"Start your project today",
    "home.ct1t":"Visit us", "home.ct2t":"WhatsApp / Call", "home.ct3t":"Working hours",

    // products / catalogue page
    "products.eyebrow":"Catalogue", "products.title":"Furniture & Wooden Products",
    "products.sub":"Made-to-order furniture and priced wooden hardware — all in one place.",
    "products.searchPlaceholder":"Search…",
    "products.filterAll":"All", "products.filterFurniture":"Furniture", "products.filterHardware":"Hardware & Tools",
    "products.none":"Nothing found.", "crumb.home":"Home", "crumb.furniture":"Furniture",

    // lead form + calculator
    "lead.eyebrow":"Get a price",
    "lead.note":"Share your details — you'll see an estimate instantly and can confirm on WhatsApp.",
    "lead.noteFurniture":"Share your details and we'll send you a free quote on WhatsApp.",
    "lead.product":"Product", "lead.name":"Full name", "lead.phone":"WhatsApp / phone number",
    "lead.submit":"Continue", "lead.errName":"Please enter your name.",
    "lead.errPhone":"Enter a valid phone number (at least 7 digits).",
    "calc.size":"Size", "calc.grade":"Grade", "calc.gradeFull":"Full colour", "calc.gradeB":"B grade",
    "calc.qtyInch":"Length (inches)", "calc.qtyFoot":"Length (feet)", "calc.qtyPiece":"Quantity (pieces)",
    "calc.unitInch":"inch", "calc.unitFoot":"foot", "calc.unitPiece":"piece",
    "calc.estimate":"Estimated price", "calc.confirmWa":"Confirm on WhatsApp",
    "calc.enquiryNote":"Made to order — request a free quote on WhatsApp.",
    "calc.approxNote":"This is an estimate only; the final price is confirmed on WhatsApp.",
    "pr.eyebrow":"Get a price", "pr.title":"Price & Quote Request",
    "pr.sub":"Pick a product, share your details, and get an instant estimate or a custom quote.",

    // about
    "about.eyebrow":"About us", "about.title":"Woodcraft in the tradition of Shree Vishwakarma",
    "about.lead":"A Halvad workshop building custom furniture, wooden doors and woodcraft in solid wood.",
    "about.storyTitle":"Our story",
    "about.p1":"Shree Vishwakarma Wood Craft carries forward a tradition of carpentry and furniture-making. We design and build tables, chairs, sofas, TV units, beds and wooden doors — each piece to the customer's size and taste.",
    "about.p2":"Every piece is built from seasoned, durable solid wood with traditional joinery and a careful finish. Families and the trade trust us for quality and fair pricing.",
    "about.p3":"Alongside furniture we make wooden door handles, beading strips and plastering trowels for carpenters, contractors and masons, and reach customers across Gujarat through IndiaMART.",
    "about.valuesTitle":"Why customers choose us",
    "about.stat1b":"10+", "about.stat1s":"years of craft",
    "about.stat2b":"1000+", "about.stat2s":"pieces built",
    "about.stat3b":"50 km", "about.stat3s":"delivery & service",
    "about.ctaTitle":"Let's build something", "about.ctaSub":"Tell us what you need on WhatsApp today.",
    "crumb.about":"About",

    // contact
    "contact.pageEyebrow":"Contact", "contact.pageTitle":"Get in touch",
    "contact.pageSub":"For custom furniture, a wooden door, or hardware — we're here to help.",
    "contact.visitTitle":"Address", "contact.callTitle":"Phone / WhatsApp", "contact.hoursTitle":"Working hours",
    "contact.formTitle":"Send a message", "contact.fMessage":"Your message",
    "contact.send":"Send on WhatsApp", "contact.mapTitle":"Find us", "crumb.contact":"Contact",

    // privacy
    "privacy.eyebrow":"Legal", "privacy.title":"Privacy Policy",
    "privacy.updated":"Last updated: August 2026",
    "privacy.h1":"What we collect",
    "privacy.b1":"When you fill in a price-request or contact form, we collect your name and phone number. This site is static — that information is not stored on any server; it is used only to build a WhatsApp message.",
    "privacy.h2":"How we use it",
    "privacy.b2":"Your details are used only to respond to your enquiry and to discuss your project or an order on WhatsApp.",
    "privacy.h3":"Sharing",
    "privacy.b3":"We do not sell or share your personal information with third parties. Messages sent over WhatsApp are subject to WhatsApp's own privacy policy.",
    "privacy.h4":"Your rights",
    "privacy.b4":"You can contact us on WhatsApp at any time to ask about the information you have shared.",
    "privacy.h5":"Contact",
    "privacy.b5":"For questions: +91 97239 00494 or our workshop in Halvad.",
    "crumb.privacy":"Privacy Policy",

    // 404
    "nf.title":"Page not found", "nf.sub":"Sorry, the page you're looking for isn't available.",
    "nf.home":"Back to home"
  },
  gu: {
    "cta.whatsapp":"વોટ્સએપ પર ચેટ કરો",

    "nav.home":"હોમ", "nav.furniture":"ફર્નિચર", "nav.products":"પ્રોડક્ટ્સ",
    "nav.about":"અમારા વિશે", "nav.contact":"સંપર્ક", "nav.pricing":"ભાવ જાણો",
    "nav.privacy":"પ્રાઇવસી પોલિસી", "nav.lang":"English",

    "cta.enquiry":"પૂછપરછ", "cta.requestPrice":"ભાવ જાણો",
    "cta.getQuote":"ક્વોટ મેળવો", "cta.viewProducts":"કેટલોગ જુઓ",
    "cta.viewFurniture":"ફર્નિચર જુઓ", "cta.whatsappNow":"વોટ્સએપ પર પૂછો",

    "footer.tagline":"કસ્ટમ ફર્નિચર, લાકડાના દરવાજા અને હસ્તકળા — હળવદમાં હાથબનાવટ, આસપાસના વિસ્તારમાં ડિલિવરી.",
    "footer.links":"ક્વિક લિંક્સ", "footer.contactHead":"સંપર્ક", "footer.serveHead":"સેવા વિસ્તાર",
    "footer.serveArea":"હળવદ, મોરબી, માળિયા, ટંકારા, ધ્રાંગધ્રા અને આસપાસ 50 કિમી.",
    "footer.hours":"સોમ–શનિ · 9:00–20:00", "footer.indiamart":"IndiaMART પર ખરીદો",
    "footer.rights":"સર્વ હક્ક સુરક્ષિત.",
    "contact.address":"1/2, નેક્સા શોરૂમ પાછળ, માળિયા હાઇવે, હળવદ – 363330",

    "home.eyebrow":"હળવદ • કસ્ટમ ફર્નિચર અને હસ્તકળા",
    "home.heroTitle":"કસ્ટમ ફર્નિચર, દરવાજા અને લાકડાની હસ્તકળા — ઓર્ડર પ્રમાણે",
    "home.heroSub":"શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ — ટેબલ, ખુરશી, સોફા, ટીવી યુનિટ, પલંગ અને લાકડાના દરવાજા સોલિડ લાકડામાં બનાવે છે; સાથે સુથારો માટે ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ પણ.",
    "home.heroBadge":"10+ વર્ષનો અનુભવ",
    "home.trust1b":"10+", "home.trust1s":"વર્ષનો અનુભવ",
    "home.trust2b":"100%", "home.trust2s":"ઓર્ડર પ્રમાણે",
    "home.trust3b":"50 કિમી", "home.trust3s":"ડિલિવરી અને સેવા",

    "home.whyEyebrow":"શા માટે અમને પસંદ કરો", "home.whyTitle":"કારીગરી જે જીવનભર ટકે",
    "why.f1t":"તમારા માપ પ્રમાણે", "why.f1d":"દરેક વસ્તુ તમારા માપ અને ડિઝાઇન પ્રમાણે બને છે.",
    "why.f2t":"સીઝન કરેલું સોલિડ લાકડું", "why.f2d":"ટકાઉ, સૂકવેલું લાકડું — પાર્ટિકલ બોર્ડ નહીં.",
    "why.f3t":"હાથબનાવટ ફિનિશ", "why.f3d":"પરંપરાગત જોડાણ અને સુંવાળું, ટકાઉ ફિનિશ.",
    "why.f4t":"ડિલિવરી અને ફિટિંગ", "why.f4d":"હળવદ + 50 કિમીમાં ડિલિવરી અને ફિટિંગ.",

    "home.furnEyebrow":"અમે શું બનાવીએ", "home.furnTitle":"ફર્નિચર, ઓર્ડર પ્રમાણે",
    "home.furnSub":"એક ખુરશીથી લઈને આખા ઘર સુધી — સોલિડ લાકડામાં ડિઝાઇન અને બનાવટ.",
    "home.furnCta":"બધું ફર્નિચર જુઓ",
    "home.madeTag":"ઓર્ડર પ્રમાણે",

    "home.hwEyebrow":"સુથારો માટે", "home.hwTitle":"લાકડાનું હાર્ડવેર અને ટૂલ્સ",
    "home.hwSub":"સુથારો, કોન્ટ્રાક્ટરો અને કડિયા માટે ભાવ સાથેની પ્રોડક્ટ્સ.",
    "home.priceHidden":"ભાવ પૂછપરછ પર",

    "home.craftEyebrow":"અમારી કારીગરી", "home.craftTitle":"કાચા લાકડાથી તૈયાર વસ્તુ સુધી",
    "home.craftDesc":"અમે લાકડું સીઝન કરીએ, હાથે ઘડીએ અને દરેક જોડાણ ફિનિશ કરીએ — જેથી તમારું ફર્નિચર વર્ષો સુધી ટકે.",
    "home.craft1":"સીઝન કરેલું, પસંદ કરેલું લાકડું",
    "home.craft2":"હાથબનાવટનું જોડાણ",
    "home.craft3":"સુંવાળું, ટકાઉ ફિનિશ",

    "prod.table.name":"ડાઇનિંગ અને સેન્ટર ટેબલ", "prod.table.desc":"સોલિડ લાકડાના ડાઇનિંગ, કોફી અને સેન્ટર ટેબલ, તમારા માપે.",
    "prod.chair.name":"ખુરશી અને બેઠક", "prod.chair.desc":"મજબૂત, આરામદાયક લાકડાની ખુરશી.",
    "prod.sofa.name":"લાકડાના સોફા સેટ", "prod.sofa.desc":"કસ્ટમ લાકડાના સોફા ફ્રેમ અને સેટ.",
    "prod.tvunit.name":"ટીવી યુનિટ", "prod.tvunit.desc":"સ્ટોરેજ સાથે વોલ અને ફ્લોર ટીવી યુનિટ.",
    "prod.bed.name":"પલંગ અને ખાટલા", "prod.bed.desc":"હેડબોર્ડ અને સ્ટોરેજ સાથે ડબલ અને સિંગલ પલંગ.",
    "prod.door.name":"લાકડાના દરવાજા", "prod.door.desc":"માપ પ્રમાણે સોલિડ લાકડાના દરવાજા અને ફ્રેમ.",
    "prod.custom.name":"કસ્ટમ ફર્નિચર", "prod.custom.desc":"તમારી ડિઝાઇન અને માપ પ્રમાણે કોઈપણ વસ્તુ.",

    "prod.doorHandle.name":"લાકડાનું ડોર હેન્ડલ", "prod.doorHandle.desc":"દરવાજા અને કબાટ માટે હાથે ઘડેલ હેન્ડલ.",
    "prod.beading.name":"બિડિંગ પટ્ટી", "prod.beading.desc":"પરંપરાગત સાઇઝમાં ફિનિશિંગ પટ્ટી.",
    "prod.trowel.name":"કડિયાનો રંધો (વુડ પ્લાસ્ટરિંગ ટ્રોવેલ)", "prod.trowel.desc":"કડિયા માટે લાકડાના પ્લાસ્ટરિંગ ટ્રોવેલ (ગુરમાળા / કડિયાના રંધા).",

    "home.imartEyebrow":"આખા ગુજરાતમાં", "home.imartTitle":"IndiaMART પર હાર્ડવેર જથ્થાબંધ ખરીદો",
    "home.imartDesc":"ગુજરાતભરના વેપારીઓ, સુથારો અને કડિયા માટે — IndiaMART દ્વારા હાર્ડવેર ઓર્ડર કરો.",
    "home.imartCta":"IndiaMART પર જુઓ",

    "home.testiEyebrow":"ગ્રાહકોના અભિપ્રાય", "home.testiTitle":"પરિવારો અને વેપારીઓનો ભરોસો",
    "home.t1":"અમારું ડાઇનિંગ ટેબલ અને ટીવી યુનિટ માપ પ્રમાણે બનાવ્યું — ફિનિશ ખૂબ સરસ.",
    "home.t1n":"રમેશ સુથાર", "home.t1r":"ઘરમાલિક, મોરબી",
    "home.t2":"અમારો લાકડાનો દરવાજો અને પલંગ સમયસર આવ્યા અને ફિટ પણ પરફેક્ટ.",
    "home.t2n":"નીતા પટેલ", "home.t2r":"ગ્રાહક, હળવદ",
    "home.t3":"જથ્થાબંધ પટ્ટી અને હેન્ડલ માટે વાજબી ભાવે ભરોસાપાત્ર.",
    "home.t3n":"અલ્તાફ શેખ", "home.t3r":"કોન્ટ્રાક્ટર, ધ્રાંગધ્રા",

    "home.faqEyebrow":"સામાન્ય પ્રશ્નો", "home.faqTitle":"વારંવાર પૂછાતા પ્રશ્નો",
    "home.q1":"શું તમે કસ્ટમ માપનું ફર્નિચર બનાવો છો?",
    "home.a1":"હા — ટેબલ, ખુરશી, સોફા, ટીવી યુનિટ, પલંગ અને દરવાજા બધું તમારા માપ અને ડિઝાઇન પ્રમાણે બને છે.",
    "home.q2":"ભાવ કેવી રીતે મળે?",
    "home.a2":"વોટ્સએપ પર તમારી જરૂરિયાત જણાવો (ફોટો કે સ્કેચ મદદરૂપ) — અમે ક્વોટ આપીશું. હાર્ડવેર માટે સાઇટ પર તરત અંદાજ મળે છે.",
    "home.q3":"તમે કયા વિસ્તારમાં સેવા આપો છો?",
    "home.a3":"હળવદ અને આસપાસ 50 કિમી — મોરબી, માળિયા, ટંકારા, ધ્રાંગધ્રા — ડિલિવરી અને ફિટિંગ સાથે. હાર્ડવેર આખા ગુજરાતમાં IndiaMART દ્વારા.",
    "home.q4":"તમે કયું લાકડું વાપરો છો?",
    "home.a4":"દરેક વસ્તુ માટે યોગ્ય સીઝન કરેલું, ટકાઉ સોલિડ લાકડું — તમારા બજેટ પ્રમાણે અમે સલાહ આપીશું.",
    "home.q5":"શું તમે ફર્નિચર રિપેર પણ કરો છો?",
    "home.a5":"હા, અમે લાકડાના ફર્નિચરની રિપેર અને મેન્ટેનન્સ પણ કરીએ છીએ, પણ મુખ્ય કામ નવું કસ્ટમ ફર્નિચર બનાવવાનું છે.",

    "home.contactEyebrow":"સંપર્ક", "home.contactTitle":"આજે જ તમારો પ્રોજેક્ટ શરૂ કરો",
    "home.ct1t":"અમને મળો", "home.ct2t":"વોટ્સએપ / કૉલ", "home.ct3t":"કામના કલાકો",

    "products.eyebrow":"કેટલોગ", "products.title":"ફર્નિચર અને લાકડાની પ્રોડક્ટ્સ",
    "products.sub":"ઓર્ડર પ્રમાણેનું ફર્નિચર અને ભાવ સાથેનું લાકડાનું હાર્ડવેર — બધું એક જગ્યાએ.",
    "products.searchPlaceholder":"શોધો…",
    "products.filterAll":"બધું", "products.filterFurniture":"ફર્નિચર", "products.filterHardware":"હાર્ડવેર અને ટૂલ્સ",
    "products.none":"કંઈ મળ્યું નથી.", "crumb.home":"હોમ", "crumb.furniture":"ફર્નિચર",

    "lead.eyebrow":"ભાવ જાણો",
    "lead.note":"તમારી વિગત આપો — અંદાજ તરત દેખાશે અને વોટ્સએપ પર કન્ફર્મ કરી શકશો.",
    "lead.noteFurniture":"તમારી વિગત આપો — અમે વોટ્સએપ પર ફ્રી ક્વોટ મોકલીશું.",
    "lead.product":"પ્રોડક્ટ", "lead.name":"પૂરું નામ", "lead.phone":"વોટ્સએપ / ફોન નંબર",
    "lead.submit":"આગળ વધો", "lead.errName":"કૃપા કરીને નામ લખો.",
    "lead.errPhone":"માન્ય ફોન નંબર લખો (ઓછામાં ઓછા 7 અંક).",
    "calc.size":"સાઇઝ", "calc.grade":"ગ્રેડ", "calc.gradeFull":"ફુલ કલર", "calc.gradeB":"B ગ્રેડ",
    "calc.qtyInch":"લંબાઈ (ઇંચ)", "calc.qtyFoot":"લંબાઈ (ફૂટ)", "calc.qtyPiece":"નંગ",
    "calc.unitInch":"ઇંચ", "calc.unitFoot":"ફૂટ", "calc.unitPiece":"નંગ",
    "calc.estimate":"અંદાજિત ભાવ", "calc.confirmWa":"વોટ્સએપ પર કન્ફર્મ કરો",
    "calc.enquiryNote":"ઓર્ડર પ્રમાણે — વોટ્સએપ પર ફ્રી ક્વોટ મંગાવો.",
    "calc.approxNote":"આ ફક્ત અંદાજ છે; આખરી ભાવ વોટ્સએપ પર કન્ફર્મ થશે.",
    "pr.eyebrow":"ભાવ જાણો", "pr.title":"ભાવ અને ક્વોટ પૂછપરછ",
    "pr.sub":"પ્રોડક્ટ પસંદ કરો, વિગત ભરો અને તરત અંદાજ કે કસ્ટમ ક્વોટ મેળવો.",

    "about.eyebrow":"અમારા વિશે", "about.title":"શ્રી વિશ્વકર્માની પરંપરામાં લાકડાની હસ્તકળા",
    "about.lead":"હળવદની વર્કશોપ — સોલિડ લાકડામાં કસ્ટમ ફર્નિચર, દરવાજા અને હસ્તકળા બનાવે છે.",
    "about.storyTitle":"અમારી વાર્તા",
    "about.p1":"શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ સુથારી અને ફર્નિચર બનાવવાની પરંપરાને આગળ વધારે છે. અમે ટેબલ, ખુરશી, સોફા, ટીવી યુનિટ, પલંગ અને લાકડાના દરવાજા — દરેક ગ્રાહકના માપ અને પસંદ પ્રમાણે બનાવીએ છીએ.",
    "about.p2":"દરેક વસ્તુ સીઝન કરેલા સોલિડ લાકડામાંથી, પરંપરાગત જોડાણ અને કાળજીભર્યા ફિનિશ સાથે બને છે. પરિવારો અને વેપારીઓ ક્વોલિટી અને વાજબી ભાવ પર ભરોસો રાખે છે.",
    "about.p3":"ફર્નિચર સાથે અમે સુથારો, કોન્ટ્રાક્ટરો અને કડિયા માટે ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ પણ બનાવીએ છીએ, અને IndiaMART દ્વારા આખા ગુજરાતમાં પહોંચીએ છીએ.",
    "about.valuesTitle":"શા માટે ગ્રાહકો અમને પસંદ કરે છે",
    "about.stat1b":"10+", "about.stat1s":"વર્ષનો અનુભવ",
    "about.stat2b":"1000+", "about.stat2s":"વસ્તુઓ બનાવી",
    "about.stat3b":"50 કિમી", "about.stat3s":"ડિલિવરી અને સેવા",
    "about.ctaTitle":"ચાલો કંઈક બનાવીએ", "about.ctaSub":"તમને શું જોઈએ છે તે આજે જ વોટ્સએપ પર જણાવો.",
    "crumb.about":"અમારા વિશે",

    "contact.pageEyebrow":"સંપર્ક", "contact.pageTitle":"અમારો સંપર્ક કરો",
    "contact.pageSub":"કસ્ટમ ફર્નિચર, લાકડાનો દરવાજો કે હાર્ડવેર માટે — અમે તમારી મદદ માટે તૈયાર છીએ.",
    "contact.visitTitle":"સરનામું", "contact.callTitle":"ફોન / વોટ્સએપ", "contact.hoursTitle":"કામના કલાકો",
    "contact.formTitle":"મેસેજ મોકલો", "contact.fMessage":"તમારો સંદેશ",
    "contact.send":"વોટ્સએપ પર મોકલો", "contact.mapTitle":"અમને શોધો", "crumb.contact":"સંપર્ક",

    "privacy.eyebrow":"કાનૂની", "privacy.title":"પ્રાઇવસી પોલિસી",
    "privacy.updated":"છેલ્લે અપડેટ: ઓગસ્ટ 2026",
    "privacy.h1":"અમે કઈ માહિતી લઈએ છીએ",
    "privacy.b1":"જ્યારે તમે ભાવ પૂછપરછ કે સંપર્ક ફોર્મ ભરો છો, ત્યારે અમે તમારું નામ અને ફોન નંબર લઈએ છીએ. આ સાઇટ સ્ટેટિક છે — આ માહિતી કોઈ સર્વર પર સંગ્રહાતી નથી; તે સીધી વોટ્સએપ સંદેશમાં જ વપરાય છે.",
    "privacy.h2":"માહિતીનો ઉપયોગ",
    "privacy.b2":"તમારી માહિતીનો ઉપયોગ ફક્ત તમારી પૂછપરછનો જવાબ આપવા અને પ્રોજેક્ટ/ઓર્ડર વિશે વોટ્સએપ પર વાત કરવા માટે થાય છે.",
    "privacy.h3":"માહિતી શેર કરવી",
    "privacy.b3":"અમે તમારી અંગત માહિતી કોઈ ત્રીજા પક્ષને વેચતા કે શેર કરતા નથી. વોટ્સએપ પર મોકલેલ સંદેશ WhatsApp ની પોતાની પ્રાઇવસી પોલિસી હેઠળ આવે છે.",
    "privacy.h4":"તમારા હક્ક",
    "privacy.b4":"તમે કોઈપણ સમયે વોટ્સએપ પર અમારો સંપર્ક કરી શકો છો.",
    "privacy.h5":"સંપર્ક",
    "privacy.b5":"પ્રશ્નો માટે: +91 97239 00494 અથવા હળવદ સ્થિત અમારી વર્કશોપ.",
    "crumb.privacy":"પ્રાઇવસી પોલિસી",

    "nf.title":"પેજ મળ્યું નથી", "nf.sub":"માફ કરશો, તમે શોધો છો તે પેજ ઉપલબ્ધ નથી.",
    "nf.home":"હોમ પર જાઓ"
  }
};
