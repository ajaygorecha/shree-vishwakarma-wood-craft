// Bilingual dictionary. English (en) is the PRIMARY language and is written into HTML source.
// Gujarati (gu) is the toggle. Grouped: nav.*, cta.*, footer.*, home.*, prod.*, pd.* (product pages), etc.
export const strings = {
  en: {
    // used by tests — do not remove
    "cta.whatsapp":"Chat on WhatsApp",
    "only.en":"English only",

    // nav
    "nav.home":"Home", "nav.products":"Products",
    "nav.about":"About", "nav.contact":"Contact", "nav.pricing":"Get Price",
    "nav.privacy":"Privacy Policy", "nav.lang":"ગુજરાતી",

    // cta
    "cta.enquiry":"Enquire", "cta.requestPrice":"Get Price",
    "cta.viewProducts":"View Products", "cta.whatsappNow":"Ask on WhatsApp",

    // footer
    "footer.tagline":"Wooden door handles, beading patti and plastering trowels — handmade in Halvad and delivered across Gujarat.",
    "footer.links":"Quick Links", "footer.contactHead":"Contact", "footer.serveHead":"Service Area",
    "footer.serveArea":"Halvad, Morbi, Maliya, Tankara, Dhrangadhra and within 50 km.",
    "footer.hours":"Mon–Sat · 9:00–20:00", "footer.indiamart":"Buy on IndiaMART",
    "footer.rights":"All rights reserved.",
    "contact.address":"1/2, Behind Nexa Showroom, Maliya Highway, Halvad – 363330",

    // hero
    "home.eyebrow":"Halvad • Wooden Handles, Beading & Tools",
    "home.heroTitle":"Wooden door handles, beading patti & plastering trowels — handmade in Halvad",
    "home.heroSub":"Shree Vishwakarma Wood Craft is a Halvad workshop making three wooden products for carpenters, furniture makers and masons — wooden door handles, beading strips (bidding patti) and wood plastering trowels (gurmala). Delivered across Gujarat.",
    "home.heroBadge":"10+ years of craft",
    "home.trust1b":"10+", "home.trust1s":"years of craft",
    "home.trust2b":"100%", "home.trust2s":"handmade",
    "home.trust3b":"50 km", "home.trust3s":"delivery & service",

    // why
    "home.whyEyebrow":"Why choose us", "home.whyTitle":"Craft that lasts on the job",
    "why.f1t":"Made to your size", "why.f1d":"Handles, strips and trowels in the exact sizes your work needs.",
    "why.f2t":"Seasoned solid wood", "why.f2d":"Durable, well-seasoned timber — not particle board.",
    "why.f3t":"Handcrafted finish", "why.f3d":"Shaped by hand with a smooth, lasting finish.",
    "why.f4t":"Delivery across Gujarat", "why.f4d":"Local delivery in Halvad + 50 km, and shipping statewide via IndiaMART.",

    // products section (home)
    "home.hwEyebrow":"Our products", "home.hwTitle":"Three things we make well",
    "home.hwSub":"Wooden door handles, beading patti and plastering trowels — for carpenters, furniture makers and masons.",
    "home.priceHidden":"Price on request",
    "home.viewDetails":"View details",

    // craftsmanship band
    "home.craftEyebrow":"Our craft", "home.craftTitle":"From raw timber to finished piece",
    "home.craftDesc":"We season the wood, shape each piece by hand, and finish it smooth — so it lasts on the job.",
    "home.craft1":"Seasoned, selected timber",
    "home.craft2":"Hand-built and turned",
    "home.craft3":"Smooth, durable finish",

    // product names/descriptions
    "prod.doorHandle.name":"Wooden Door Handle", "prod.doorHandle.desc":"Hand-shaped wooden handles for doors, cabinets and wardrobes.",
    "prod.beading.name":"Beading Strip (Bidding Patti)", "prod.beading.desc":"Wooden beading strips in traditional sizes — Grade A & B.",
    "prod.trowel.name":"Wood Plastering Trowel", "prod.trowel.desc":"Wooden plastering trowels (Gurmala / Kadiya na Randha) for masons.",

    // indiamart
    "home.imartEyebrow":"Across Gujarat", "home.imartTitle":"Buy wholesale on IndiaMART",
    "home.imartDesc":"For traders, carpenters and masons across Gujarat — order our wooden products in bulk via IndiaMART.",
    "home.imartCta":"View on IndiaMART",

    // testimonials
    "home.testiEyebrow":"Testimonials", "home.testiTitle":"Trusted by the trade",
    "home.t1":"Their wooden handles and beading patti are well finished and consistent — my customers are happy.",
    "home.t1n":"Ramesh Suthar", "home.t1r":"Carpenter, Morbi",
    "home.t2":"Reliable beading strips in every size I need, at fair rates.",
    "home.t2n":"Nita Patel", "home.t2r":"Furniture maker, Halvad",
    "home.t3":"We buy plastering trowels in bulk — sturdy, well balanced and always on time.",
    "home.t3n":"Altaf Shaikh", "home.t3r":"Contractor, Dhrangadhra",

    // faq
    "home.faqEyebrow":"FAQ", "home.faqTitle":"Frequently asked questions",
    "home.q1":"What products do you make?",
    "home.a1":"Three wooden products — wooden door handles, beading strips (bidding patti) in Grade A and Grade B, and wood plastering trowels (gurmala / kadiya na randha).",
    "home.q2":"How do I get a price?",
    "home.a2":"Tap Get Price for an instant estimate, or message us on WhatsApp. Prices aren't shown publicly.",
    "home.q3":"Which areas do you serve?",
    "home.a3":"Halvad and 50 km around — Morbi, Maliya, Tankara, Dhrangadhra — with delivery. We ship across Gujarat via IndiaMART.",
    "home.q4":"Do you sell in bulk / wholesale?",
    "home.a4":"Yes — we supply carpenters, furniture makers and masons in bulk across Gujarat through IndiaMART and WhatsApp.",
    "home.q5":"What wood do you use?",
    "home.a5":"Seasoned, durable solid timber suited to each product, shaped and finished by hand.",

    // contact teaser
    "home.contactEyebrow":"Get in touch", "home.contactTitle":"Order or ask a price today",
    "home.ct1t":"Visit us", "home.ct2t":"WhatsApp / Call", "home.ct3t":"Working hours",

    // products / catalogue page
    "products.eyebrow":"Catalogue", "products.title":"Wooden Products",
    "products.sub":"Wooden door handles, beading patti and plastering trowels — handmade in Halvad, delivered across Gujarat.",
    "products.viewDetails":"View details",
    "products.none":"Nothing found.", "crumb.home":"Home",

    // product detail pages (shared labels)
    "pd.eyebrow":"Handmade in Halvad",
    "pd.usesTitle":"What it's used for",
    "pd.materialTitle":"Material & finish",
    "pd.areaTitle":"Ordering, delivery & service area",
    "pd.area":"Handmade in our Halvad workshop and delivered across Halvad + 50 km — Morbi, Maliya, Tankara and Dhrangadhra. We also ship across Gujarat to carpenters, contractors and masons through IndiaMART. Prices are shared on request — tap Get Price for an instant estimate or message WhatsApp +91 97239 00494.",
    "pd.relatedTitle":"Explore our other products",
    "pd.colSize":"Size", "pd.colDim":"Approx. size",

    // product detail — Wooden Door Handle
    "dh.h1":"Wooden Door Handle",
    "dh.intro1":"A wooden door handle (લાકડાનું ડોર હેન્ડલ) is a hand-shaped solid-wood pull fitted to doors, cabinets and wardrobes. Shree Vishwakarma Wood Craft turns each handle by hand in Halvad, Gujarat, from seasoned hardwood for a warm, natural finish that lasts.",
    "dh.intro2":"We make handles to your length and profile, so they suit main doors, room doors, kitchen cabinets and furniture. Ideal for carpenters, furniture makers and interior fit-outs who need a consistent, quality wooden handle.",
    "dh.uses":"Main doors and room doors, kitchen and wardrobe cabinets, drawers and custom furniture. A wooden handle adds a traditional, hand-crafted look that pairs naturally with wooden doors and furniture.",
    "dh.sizesTitle":"Sizes & pricing",
    "dh.sizes":"Wooden door handles are made to the length you need and priced by the inch, so you only pay for the size you order. Share your required length and quantity on WhatsApp, or tap Get Price for an instant estimate.",
    "dh.material":"Turned and shaped by hand from seasoned, durable solid wood, then smoothed and finished so it feels good in the hand and stands up to daily use.",
    "dh.q1":"What sizes of wooden door handle do you make?",
    "dh.a1":"Any length — handles are made to order and priced per inch, so you can order the exact size for your door, cabinet or furniture.",
    "dh.q2":"Can I order wooden handles in bulk for the trade?",
    "dh.a2":"Yes. We supply carpenters, furniture makers and hardware shops in bulk across Gujarat through WhatsApp and IndiaMART.",
    "dh.q3":"How much does a wooden door handle cost?",
    "dh.a3":"Handles are priced by the inch and shared on request. Tap Get Price for an instant estimate or message us on WhatsApp at +91 97239 00494.",

    // product detail — Beading Strip / Bidding Patti
    "bp.h1":"Beading Strip (Bidding Patti)",
    "bp.intro1":"A beading strip — bidding patti (બિડિંગ પટ્ટી) — is a thin wooden moulding used to cover joints, edges and gaps in furniture, doors, panelling and windows. Shree Vishwakarma Wood Craft makes bidding patti in Halvad in a range of traditional sizes and two grades.",
    "bp.intro2":"Available in Full-colour (Grade A) for a premium finish and B grade as an economical option, our beading strips give carpenters and furniture makers a clean, finished edge on every job.",
    "bp.uses":"Finishing the edges and joints of furniture, wooden doors, wall panelling, wardrobes and window frames — hiding gaps and giving a neat, decorative border.",
    "bp.sizesTitle":"Sizes available",
    "bp.sizesIntro":"Beading patti comes in the traditional size codes below, in Full-colour (Grade A) and B grade. It is priced per foot; prices are shared on request.",
    "bp.material":"Made from seasoned solid wood and finished smooth, so it takes polish or paint cleanly and holds a sharp edge.",
    "bp.q1":"What is bidding patti / beading strip used for?",
    "bp.a1":"It is a thin wooden strip used to cover joints, edges and gaps in furniture, doors, panelling and windows, giving a neat, finished border.",
    "bp.q2":"What is the difference between Grade A and B grade beading?",
    "bp.a2":"Full-colour (Grade A) has a premium, even finish; B grade is a more economical option. Both come in the same traditional sizes.",
    "bp.q3":"How is beading patti priced?",
    "bp.a3":"It is priced per foot and shared on request. Tap Get Price for an instant estimate or ask on WhatsApp at +91 97239 00494.",

    // product detail — Wood Plastering Trowel / Gurmala
    "tr.h1":"Wood Plastering Trowel (Gurmala)",
    "tr.intro1":"A wood plastering trowel — gurmala or kadiya na randho (કડિયાનો રંધો) — is a flat wooden float used by masons to spread, level and finish cement plaster on walls and floors. Shree Vishwakarma Wood Craft makes them by hand in Halvad in ten sizes.",
    "tr.intro2":"The wooden face gives a smooth, even plaster finish and a comfortable grip. Built from seasoned solid wood to stand up to daily site use, they're a dependable tool for masons and contractors.",
    "tr.uses":"Spreading, levelling and finishing cement plaster on walls, ceilings and floors. The wooden float leaves a smooth, uniform surface and is easy to control.",
    "tr.sizesTitle":"Sizes available",
    "tr.sizesIntro":"Plastering trowels come in ten sizes (length × width, in inches). Each is sold per piece; prices are shared on request.",
    "tr.material":"Shaped from seasoned, durable solid wood with a smooth working face and a comfortable handle, made to last on site.",
    "tr.q1":"What is a gurmala / kadiya na randho?",
    "tr.a1":"It's a wooden plastering trowel (float) masons use to spread and smooth cement plaster on walls and floors.",
    "tr.q2":"What sizes of plastering trowel do you have?",
    "tr.a2":"Ten sizes from 9×4 up to 24×6 inches, sold per piece — so you can pick the right float for the job.",
    "tr.q3":"Do you supply plastering trowels in bulk?",
    "tr.a3":"Yes, we supply masons, contractors and hardware shops in bulk across Gujarat via WhatsApp and IndiaMART.",

    // lead form + calculator
    "lead.eyebrow":"Get a price",
    "lead.note":"Share your details — you'll see an estimate instantly and can confirm on WhatsApp.",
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
    "pr.sub":"Pick a product, share your details, and get an instant estimate on WhatsApp.",

    // about
    "about.eyebrow":"About us", "about.title":"Woodcraft in the tradition of Shree Vishwakarma",
    "about.lead":"A Halvad workshop making wooden door handles, beading patti and plastering trowels in solid wood.",
    "about.storyTitle":"Our story",
    "about.p1":"Shree Vishwakarma Wood Craft carries forward a tradition of carpentry and woodturning. From our workshop in Halvad we make three wooden products — door handles, beading strips (bidding patti) and plastering trowels (gurmala) — each shaped and finished by hand.",
    "about.p2":"Every piece is made from seasoned, durable solid wood. Carpenters, furniture makers and masons trust us for consistent sizing, quality and fair pricing.",
    "about.p3":"We serve Halvad and the surrounding 50 km with delivery, and reach customers across Gujarat through IndiaMART.",
    "about.valuesTitle":"Why customers choose us",
    "about.stat1b":"10+", "about.stat1s":"years of craft",
    "about.stat2b":"1000+", "about.stat2s":"pieces made",
    "about.stat3b":"50 km", "about.stat3s":"delivery & service",
    "about.ctaTitle":"Let's build something", "about.ctaSub":"Tell us what you need on WhatsApp today.",
    "crumb.about":"About",

    // contact
    "contact.pageEyebrow":"Contact", "contact.pageTitle":"Get in touch",
    "contact.pageSub":"For wooden handles, beading patti or plastering trowels — we're here to help.",
    "contact.visitTitle":"Address", "contact.callTitle":"Phone / WhatsApp", "contact.hoursTitle":"Working hours",
    "contact.formTitle":"Send a message", "contact.fMessage":"Your message",
    "contact.send":"Send on WhatsApp", "contact.mapTitle":"Find us", "crumb.contact":"Contact",

    // privacy
    "privacy.eyebrow":"Legal", "privacy.title":"Privacy Policy",
    "privacy.updated":"Last updated: August 2026",
    "privacy.h1":"What we collect",
    "privacy.b1":"When you fill in a price-request or contact form, we collect your name and phone number. This site is static — that information is not stored on any server; it is used only to build a WhatsApp message.",
    "privacy.h2":"How we use it",
    "privacy.b2":"Your details are used only to respond to your enquiry and to discuss your order on WhatsApp.",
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

    "nav.home":"હોમ", "nav.products":"પ્રોડક્ટ્સ",
    "nav.about":"અમારા વિશે", "nav.contact":"સંપર્ક", "nav.pricing":"ભાવ જાણો",
    "nav.privacy":"પ્રાઇવસી પોલિસી", "nav.lang":"English",

    "cta.enquiry":"પૂછપરછ", "cta.requestPrice":"ભાવ જાણો",
    "cta.viewProducts":"પ્રોડક્ટ્સ જુઓ", "cta.whatsappNow":"વોટ્સએપ પર પૂછો",

    "footer.tagline":"લાકડાના ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ — હળવદમાં હાથબનાવટ, આખા ગુજરાતમાં ડિલિવરી.",
    "footer.links":"ક્વિક લિંક્સ", "footer.contactHead":"સંપર્ક", "footer.serveHead":"સેવા વિસ્તાર",
    "footer.serveArea":"હળવદ, મોરબી, માળિયા, ટંકારા, ધ્રાંગધ્રા અને આસપાસ 50 કિમી.",
    "footer.hours":"સોમ–શનિ · 9:00–20:00", "footer.indiamart":"IndiaMART પર ખરીદો",
    "footer.rights":"સર્વ હક્ક સુરક્ષિત.",
    "contact.address":"1/2, નેક્સા શોરૂમ પાછળ, માળિયા હાઇવે, હળવદ – 363330",

    "home.eyebrow":"હળવદ • લાકડાના હેન્ડલ, બિડિંગ પટ્ટી અને ટૂલ્સ",
    "home.heroTitle":"લાકડાના ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ — હળવદમાં હાથબનાવટ",
    "home.heroSub":"શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ એ હળવદની વર્કશોપ છે જે સુથારો, ફર્નિચર બનાવનારા અને કડિયા માટે ત્રણ લાકડાની પ્રોડક્ટ્સ બનાવે છે — લાકડાના ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ (ગુરમાળા). આખા ગુજરાતમાં ડિલિવરી.",
    "home.heroBadge":"10+ વર્ષનો અનુભવ",
    "home.trust1b":"10+", "home.trust1s":"વર્ષનો અનુભવ",
    "home.trust2b":"100%", "home.trust2s":"હાથબનાવટ",
    "home.trust3b":"50 કિમી", "home.trust3s":"ડિલિવરી અને સેવા",

    "home.whyEyebrow":"શા માટે અમને પસંદ કરો", "home.whyTitle":"કારીગરી જે કામમાં ટકે",
    "why.f1t":"તમારા માપ પ્રમાણે", "why.f1d":"તમારા કામને જોઈએ તે ચોક્કસ સાઇઝમાં હેન્ડલ, પટ્ટી અને ટ્રોવેલ.",
    "why.f2t":"સીઝન કરેલું સોલિડ લાકડું", "why.f2d":"ટકાઉ, સૂકવેલું લાકડું — પાર્ટિકલ બોર્ડ નહીં.",
    "why.f3t":"હાથબનાવટ ફિનિશ", "why.f3d":"હાથે ઘડીને સુંવાળું, ટકાઉ ફિનિશ.",
    "why.f4t":"ગુજરાતભરમાં ડિલિવરી", "why.f4d":"હળવદ + 50 કિમીમાં લોકલ ડિલિવરી અને IndiaMART દ્વારા આખા રાજ્યમાં.",

    "home.hwEyebrow":"અમારી પ્રોડક્ટ્સ", "home.hwTitle":"ત્રણ વસ્તુઓ, જે અમે સરસ બનાવીએ",
    "home.hwSub":"લાકડાના ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ — સુથારો, ફર્નિચર બનાવનારા અને કડિયા માટે.",
    "home.priceHidden":"ભાવ પૂછપરછ પર",
    "home.viewDetails":"વિગત જુઓ",

    "home.craftEyebrow":"અમારી કારીગરી", "home.craftTitle":"કાચા લાકડાથી તૈયાર વસ્તુ સુધી",
    "home.craftDesc":"અમે લાકડું સીઝન કરીએ, દરેક વસ્તુ હાથે ઘડીએ અને સુંવાળી ફિનિશ કરીએ — જેથી તે કામમાં લાંબું ટકે.",
    "home.craft1":"સીઝન કરેલું, પસંદ કરેલું લાકડું",
    "home.craft2":"હાથબનાવટ અને ઘડતર",
    "home.craft3":"સુંવાળું, ટકાઉ ફિનિશ",

    "prod.doorHandle.name":"લાકડાનું ડોર હેન્ડલ", "prod.doorHandle.desc":"દરવાજા, કબાટ અને વોર્ડરોબ માટે હાથે ઘડેલ લાકડાના હેન્ડલ.",
    "prod.beading.name":"બિડિંગ પટ્ટી", "prod.beading.desc":"પરંપરાગત સાઇઝમાં લાકડાની બિડિંગ પટ્ટી — ગ્રેડ A અને B.",
    "prod.trowel.name":"વુડ પ્લાસ્ટરિંગ ટ્રોવેલ", "prod.trowel.desc":"કડિયા માટે લાકડાના પ્લાસ્ટરિંગ ટ્રોવેલ (ગુરમાળા / કડિયાના રંધા).",

    "home.imartEyebrow":"આખા ગુજરાતમાં", "home.imartTitle":"IndiaMART પર જથ્થાબંધ ખરીદો",
    "home.imartDesc":"ગુજરાતભરના વેપારીઓ, સુથારો અને કડિયા માટે — IndiaMART દ્વારા અમારી પ્રોડક્ટ્સ જથ્થાબંધ ઓર્ડર કરો.",
    "home.imartCta":"IndiaMART પર જુઓ",

    "home.testiEyebrow":"ગ્રાહકોના અભિપ્રાય", "home.testiTitle":"વેપારીઓનો ભરોસો",
    "home.t1":"તેમના લાકડાના હેન્ડલ અને બિડિંગ પટ્ટી સરસ ફિનિશ અને એકસમાન — મારા ગ્રાહકો ખુશ.",
    "home.t1n":"રમેશ સુથાર", "home.t1r":"સુથાર, મોરબી",
    "home.t2":"મને જોઈએ તે દરેક સાઇઝમાં ભરોસાપાત્ર બિડિંગ પટ્ટી, વાજબી ભાવે.",
    "home.t2n":"નીતા પટેલ", "home.t2r":"ફર્નિચર બનાવનાર, હળવદ",
    "home.t3":"અમે જથ્થાબંધ પ્લાસ્ટરિંગ ટ્રોવેલ લઈએ — મજબૂત, બેલેન્સ્ડ અને હંમેશા સમયસર.",
    "home.t3n":"અલ્તાફ શેખ", "home.t3r":"કોન્ટ્રાક્ટર, ધ્રાંગધ્રા",

    "home.faqEyebrow":"સામાન્ય પ્રશ્નો", "home.faqTitle":"વારંવાર પૂછાતા પ્રશ્નો",
    "home.q1":"તમે કઈ પ્રોડક્ટ્સ બનાવો છો?",
    "home.a1":"ત્રણ લાકડાની પ્રોડક્ટ્સ — લાકડાના ડોર હેન્ડલ, ગ્રેડ A અને ગ્રેડ B માં બિડિંગ પટ્ટી, અને પ્લાસ્ટરિંગ ટ્રોવેલ (ગુરમાળા / કડિયાના રંધા).",
    "home.q2":"ભાવ કેવી રીતે મળે?",
    "home.a2":"‘ભાવ જાણો’ પર ટેપ કરો — તરત અંદાજ મળશે, અથવા વોટ્સએપ પર મેસેજ કરો. ભાવ જાહેરમાં દેખાડાતા નથી.",
    "home.q3":"તમે કયા વિસ્તારમાં સેવા આપો છો?",
    "home.a3":"હળવદ અને આસપાસ 50 કિમી — મોરબી, માળિયા, ટંકારા, ધ્રાંગધ્રા — ડિલિવરી સાથે. IndiaMART દ્વારા આખા ગુજરાતમાં.",
    "home.q4":"શું જથ્થાબંધ મળે?",
    "home.a4":"હા — અમે સુથારો, ફર્નિચર બનાવનારા અને કડિયાને આખા ગુજરાતમાં IndiaMART અને વોટ્સએપ દ્વારા જથ્થાબંધ સપ્લાય કરીએ છીએ.",
    "home.q5":"તમે કયું લાકડું વાપરો છો?",
    "home.a5":"દરેક પ્રોડક્ટ માટે યોગ્ય સીઝન કરેલું, ટકાઉ સોલિડ લાકડું — હાથે ઘડીને ફિનિશ કરેલું.",

    "home.contactEyebrow":"સંપર્ક", "home.contactTitle":"આજે જ ઓર્ડર કરો કે ભાવ પૂછો",
    "home.ct1t":"અમને મળો", "home.ct2t":"વોટ્સએપ / કૉલ", "home.ct3t":"કામના કલાકો",

    "products.eyebrow":"કેટલોગ", "products.title":"લાકડાની પ્રોડક્ટ્સ",
    "products.sub":"લાકડાના ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ — હળવદમાં હાથબનાવટ, આખા ગુજરાતમાં ડિલિવરી.",
    "products.viewDetails":"વિગત જુઓ",
    "products.none":"કંઈ મળ્યું નથી.", "crumb.home":"હોમ",

    "pd.eyebrow":"હળવદમાં હાથબનાવટ",
    "pd.usesTitle":"ક્યાં વપરાય છે",
    "pd.materialTitle":"લાકડું અને ફિનિશ",
    "pd.areaTitle":"ઓર્ડર, ડિલિવરી અને સેવા વિસ્તાર",
    "pd.area":"હળવદની અમારી વર્કશોપમાં હાથબનાવટ અને હળવદ + 50 કિમી — મોરબી, માળિયા, ટંકારા, ધ્રાંગધ્રા — માં ડિલિવરી. IndiaMART દ્વારા આખા ગુજરાતમાં સુથારો, કોન્ટ્રાક્ટરો અને કડિયાને સપ્લાય. ભાવ પૂછપરછ પર — ‘ભાવ જાણો’ પર ટેપ કરો કે વોટ્સએપ +91 97239 00494 પર મેસેજ કરો.",
    "pd.relatedTitle":"અમારી બીજી પ્રોડક્ટ્સ",
    "pd.colSize":"સાઇઝ", "pd.colDim":"આશરે માપ",

    "dh.h1":"લાકડાનું ડોર હેન્ડલ",
    "dh.intro1":"લાકડાનું ડોર હેન્ડલ એ દરવાજા, કબાટ અને વોર્ડરોબ પર લગાવવામાં આવતું હાથે ઘડેલું સોલિડ લાકડાનું હેન્ડલ છે. શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ હળવદમાં દરેક હેન્ડલ સીઝન કરેલા લાકડામાંથી હાથે ઘડે છે — કુદરતી અને ટકાઉ ફિનિશ સાથે.",
    "dh.intro2":"અમે તમારી લંબાઈ અને ડિઝાઇન પ્રમાણે હેન્ડલ બનાવીએ છીએ — મુખ્ય દરવાજા, રૂમ ડોર, કિચન કબાટ અને ફર્નિચર માટે યોગ્ય. સુથારો, ફર્નિચર બનાવનારા અને ઇન્ટિરિયર માટે આદર્શ.",
    "dh.uses":"મુખ્ય દરવાજા અને રૂમ ડોર, કિચન અને વોર્ડરોબ કબાટ, ડ્રોઅર અને કસ્ટમ ફર્નિચર. લાકડાનું હેન્ડલ પરંપરાગત, હાથબનાવટનો દેખાવ આપે છે જે લાકડાના દરવાજા અને ફર્નિચર સાથે સરસ મેળ ખાય.",
    "dh.sizesTitle":"સાઇઝ અને ભાવ",
    "dh.sizes":"લાકડાના ડોર હેન્ડલ તમારી જરૂરી લંબાઈ પ્રમાણે બને છે અને ઇંચ પ્રમાણે ભાવ થાય છે, એટલે તમે જે સાઇઝ મંગાવો તેટલો જ ભાવ. વોટ્સએપ પર લંબાઈ અને નંગ જણાવો કે ‘ભાવ જાણો’ પર ટેપ કરો.",
    "dh.material":"સીઝન કરેલા, ટકાઉ સોલિડ લાકડામાંથી હાથે ઘડીને સુંવાળું ફિનિશ કરેલું — હાથમાં સરસ લાગે અને રોજિંદા ઉપયોગમાં ટકે.",
    "dh.q1":"તમે કઈ સાઇઝના લાકડાના ડોર હેન્ડલ બનાવો છો?",
    "dh.a1":"કોઈપણ લંબાઈ — હેન્ડલ ઓર્ડર પ્રમાણે બને છે અને ઇંચ પ્રમાણે ભાવ થાય છે, એટલે તમારા દરવાજા કે ફર્નિચર માટે ચોક્કસ સાઇઝ મંગાવી શકાય.",
    "dh.q2":"શું ટ્રેડ માટે જથ્થાબંધ હેન્ડલ મળે?",
    "dh.a2":"હા. અમે સુથારો, ફર્નિચર બનાવનારા અને હાર્ડવેર દુકાનોને આખા ગુજરાતમાં જથ્થાબંધ સપ્લાય કરીએ છીએ — વોટ્સએપ અને IndiaMART દ્વારા.",
    "dh.q3":"લાકડાના ડોર હેન્ડલનો ભાવ કેટલો?",
    "dh.a3":"હેન્ડલ ઇંચ પ્રમાણે ભાવ થાય છે અને પૂછપરછ પર જણાવાય છે. ‘ભાવ જાણો’ પર ટેપ કરો કે +91 97239 00494 પર વોટ્સએપ કરો.",

    "bp.h1":"બિડિંગ પટ્ટી (બીડિંગ સ્ટ્રીપ)",
    "bp.intro1":"બિડિંગ પટ્ટી એ પાતળી લાકડાની પટ્ટી છે જે ફર્નિચર, દરવાજા, પેનલિંગ અને બારીના જોડાણ, ધાર અને ખાલી જગ્યા ઢાંકવા વપરાય છે. શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ હળવદમાં પરંપરાગત સાઇઝમાં અને બે ગ્રેડમાં બિડિંગ પટ્ટી બનાવે છે.",
    "bp.intro2":"ફુલ કલર (ગ્રેડ A) પ્રીમિયમ ફિનિશ માટે અને B ગ્રેડ કિફાયતી વિકલ્પ તરીકે ઉપલબ્ધ — સુથારો અને ફર્નિચર બનાવનારાને દરેક કામમાં સાફ, ફિનિશ્ડ ધાર આપે છે.",
    "bp.uses":"ફર્નિચર, લાકડાના દરવાજા, વોલ પેનલિંગ, વોર્ડરોબ અને બારીની ધાર અને જોડાણ ફિનિશ કરવા — ખાલી જગ્યા ઢાંકી સુઘડ, સુશોભિત બોર્ડર આપે છે.",
    "bp.sizesTitle":"ઉપલબ્ધ સાઇઝ",
    "bp.sizesIntro":"બિડિંગ પટ્ટી નીચેના પરંપરાગત સાઇઝ કોડમાં, ફુલ કલર (ગ્રેડ A) અને B ગ્રેડમાં મળે છે. ભાવ ફૂટ પ્રમાણે થાય છે અને પૂછપરછ પર જણાવાય છે.",
    "bp.material":"સીઝન કરેલા સોલિડ લાકડામાંથી બનેલી અને સુંવાળી ફિનિશ — પોલિશ કે પેઇન્ટ સાફ લે છે અને તીક્ષ્ણ ધાર જાળવે છે.",
    "bp.q1":"બિડિંગ પટ્ટી શેના માટે વપરાય છે?",
    "bp.a1":"તે પાતળી લાકડાની પટ્ટી છે જે ફર્નિચર, દરવાજા, પેનલિંગ અને બારીના જોડાણ, ધાર અને ખાલી જગ્યા ઢાંકી સુઘડ બોર્ડર આપે છે.",
    "bp.q2":"ગ્રેડ A અને B ગ્રેડ પટ્ટીમાં શું ફરક છે?",
    "bp.a2":"ફુલ કલર (ગ્રેડ A) પ્રીમિયમ, એકસમાન ફિનિશ ધરાવે છે; B ગ્રેડ કિફાયતી વિકલ્પ છે. બંને એક જ પરંપરાગત સાઇઝમાં મળે છે.",
    "bp.q3":"બિડિંગ પટ્ટીનો ભાવ કેવી રીતે થાય?",
    "bp.a3":"ભાવ ફૂટ પ્રમાણે થાય છે અને પૂછપરછ પર જણાવાય છે. ‘ભાવ જાણો’ પર ટેપ કરો કે +91 97239 00494 પર વોટ્સએપ કરો.",

    "tr.h1":"કડિયાનો રંધો (વુડ પ્લાસ્ટરિંગ ટ્રોવેલ)",
    "tr.intro1":"કડિયાનો રંધો — ગુરમાળા કે વુડ પ્લાસ્ટરિંગ ટ્રોવેલ — એ સપાટ લાકડાનું સાધન છે જે કડિયા દીવાલ અને ફ્લોર પર સિમેન્ટ પ્લાસ્ટર પાથરવા, સમતલ કરવા અને ફિનિશ કરવા વાપરે છે. શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ હળવદમાં દસ સાઇઝમાં હાથે બનાવે છે.",
    "tr.intro2":"લાકડાની સપાટી પ્લાસ્ટરને સુંવાળું, એકસમાન ફિનિશ આપે છે અને પકડ આરામદાયક રહે છે. સીઝન કરેલા સોલિડ લાકડામાંથી બનેલા — રોજિંદા સાઇટ ઉપયોગ માટે ટકાઉ.",
    "tr.uses":"દીવાલ, છત અને ફ્લોર પર સિમેન્ટ પ્લાસ્ટર પાથરવા, સમતલ કરવા અને ફિનિશ કરવા. લાકડાનો રંધો સુંવાળી, એકસમાન સપાટી આપે છે અને કંટ્રોલ સહેલો રહે છે.",
    "tr.sizesTitle":"ઉપલબ્ધ સાઇઝ",
    "tr.sizesIntro":"પ્લાસ્ટરિંગ ટ્રોવેલ દસ સાઇઝમાં (લંબાઈ × પહોળાઈ, ઇંચમાં) મળે છે. દરેક નંગ પ્રમાણે વેચાય છે; ભાવ પૂછપરછ પર જણાવાય છે.",
    "tr.material":"સીઝન કરેલા, ટકાઉ સોલિડ લાકડામાંથી ઘડેલ — સુંવાળી કાર્યસપાટી અને આરામદાયક હેન્ડલ સાથે, લાંબા સમય સુધી ટકે.",
    "tr.q1":"ગુરમાળા / કડિયાનો રંધો શું છે?",
    "tr.a1":"તે લાકડાનું પ્લાસ્ટરિંગ ટ્રોવેલ (રંધો) છે જે કડિયા દીવાલ અને ફ્લોર પર સિમેન્ટ પ્લાસ્ટર પાથરવા અને સુંવાળું કરવા વાપરે છે.",
    "tr.q2":"તમારી પાસે કઈ સાઇઝના પ્લાસ્ટરિંગ ટ્રોવેલ છે?",
    "tr.a2":"9×4 થી 24×6 ઇંચ સુધીની દસ સાઇઝ, નંગ પ્રમાણે — જેથી કામ પ્રમાણે યોગ્ય રંધો પસંદ કરી શકાય.",
    "tr.q3":"શું જથ્થાબંધ પ્લાસ્ટરિંગ ટ્રોવેલ મળે?",
    "tr.a3":"હા, અમે કડિયા, કોન્ટ્રાક્ટરો અને હાર્ડવેર દુકાનોને આખા ગુજરાતમાં જથ્થાબંધ સપ્લાય કરીએ છીએ — વોટ્સએપ અને IndiaMART દ્વારા.",

    "lead.eyebrow":"ભાવ જાણો",
    "lead.note":"તમારી વિગત આપો — અંદાજ તરત દેખાશે અને વોટ્સએપ પર કન્ફર્મ કરી શકશો.",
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
    "pr.sub":"પ્રોડક્ટ પસંદ કરો, વિગત ભરો અને વોટ્સએપ પર તરત અંદાજ મેળવો.",

    "about.eyebrow":"અમારા વિશે", "about.title":"શ્રી વિશ્વકર્માની પરંપરામાં લાકડાની હસ્તકળા",
    "about.lead":"હળવદની વર્કશોપ — સોલિડ લાકડામાં લાકડાના ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ બનાવે છે.",
    "about.storyTitle":"અમારી વાર્તા",
    "about.p1":"શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ સુથારી અને લાકડું ઘડવાની પરંપરાને આગળ વધારે છે. હળવદની અમારી વર્કશોપમાં અમે ત્રણ લાકડાની પ્રોડક્ટ્સ — ડોર હેન્ડલ, બિડિંગ પટ્ટી અને પ્લાસ્ટરિંગ ટ્રોવેલ (ગુરમાળા) — દરેક હાથે ઘડીને ફિનિશ કરીને બનાવીએ છીએ.",
    "about.p2":"દરેક વસ્તુ સીઝન કરેલા, ટકાઉ સોલિડ લાકડામાંથી બને છે. સુથારો, ફર્નિચર બનાવનારા અને કડિયા એકસમાન સાઇઝ, ક્વોલિટી અને વાજબી ભાવ પર ભરોસો રાખે છે.",
    "about.p3":"અમે હળવદ અને આસપાસના 50 કિમીમાં ડિલિવરી સાથે સેવા આપીએ છીએ અને IndiaMART દ્વારા આખા ગુજરાતમાં ગ્રાહકો સુધી પહોંચીએ છીએ.",
    "about.valuesTitle":"શા માટે ગ્રાહકો અમને પસંદ કરે છે",
    "about.stat1b":"10+", "about.stat1s":"વર્ષનો અનુભવ",
    "about.stat2b":"1000+", "about.stat2s":"વસ્તુઓ બનાવી",
    "about.stat3b":"50 કિમી", "about.stat3s":"ડિલિવરી અને સેવા",
    "about.ctaTitle":"ચાલો કંઈક બનાવીએ", "about.ctaSub":"તમને શું જોઈએ છે તે આજે જ વોટ્સએપ પર જણાવો.",
    "crumb.about":"અમારા વિશે",

    "contact.pageEyebrow":"સંપર્ક", "contact.pageTitle":"અમારો સંપર્ક કરો",
    "contact.pageSub":"લાકડાના હેન્ડલ, બિડિંગ પટ્ટી કે પ્લાસ્ટરિંગ ટ્રોવેલ માટે — અમે તમારી મદદ માટે તૈયાર છીએ.",
    "contact.visitTitle":"સરનામું", "contact.callTitle":"ફોન / વોટ્સએપ", "contact.hoursTitle":"કામના કલાકો",
    "contact.formTitle":"મેસેજ મોકલો", "contact.fMessage":"તમારો સંદેશ",
    "contact.send":"વોટ્સએપ પર મોકલો", "contact.mapTitle":"અમને શોધો", "crumb.contact":"સંપર્ક",

    "privacy.eyebrow":"કાનૂની", "privacy.title":"પ્રાઇવસી પોલિસી",
    "privacy.updated":"છેલ્લે અપડેટ: ઓગસ્ટ 2026",
    "privacy.h1":"અમે કઈ માહિતી લઈએ છીએ",
    "privacy.b1":"જ્યારે તમે ભાવ પૂછપરછ કે સંપર્ક ફોર્મ ભરો છો, ત્યારે અમે તમારું નામ અને ફોન નંબર લઈએ છીએ. આ સાઇટ સ્ટેટિક છે — આ માહિતી કોઈ સર્વર પર સંગ્રહાતી નથી; તે સીધી વોટ્સએપ સંદેશમાં જ વપરાય છે.",
    "privacy.h2":"માહિતીનો ઉપયોગ",
    "privacy.b2":"તમારી માહિતીનો ઉપયોગ ફક્ત તમારી પૂછપરછનો જવાબ આપવા અને ઓર્ડર વિશે વોટ્સએપ પર વાત કરવા માટે થાય છે.",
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
