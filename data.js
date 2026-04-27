// =============================================================
// The Pioneer Project — shared seed data
// Loaded by both index.html and yi.html. Acts as the in-memory
// fallback when Supabase is not configured.
//
// Canonical record fields (destinations, recentPosts) are in
// English. Yiddish overlays per slug live under PIONEER_SEED.yi
// so the Yiddish renderer can show translated names, pitches,
// and labels without duplicating the canonical record.
// =============================================================
window.PIONEER_SEED = window.PIONEER_SEED || {};

window.PIONEER_SEED.destinations = [
  {
    slug: 'mexico-city', name: 'Mexico City', country: 'Mexico',
    status: 'INVESTIGATING',
    pitch: 'Long-established kehillos in Polanco and Tecamachalco. Multiple kollelim, robust kashrus, full chinuch ladder. Strong dollar, growing remote-work base.',
    savings_text: '~55–60% lower cost of living vs Lakewood',
    interest: 14, posts: 23
  },
  {
    slug: 'buenos-aires', name: 'Buenos Aires', country: 'Argentina',
    status: 'DEBATED',
    pitch: 'One of the largest frum populations in Latin America. Multiple kollelim, kosher restaurants, schools across the hashkafa spectrum. Currency volatility cuts both ways.',
    savings_text: '~60–65% lower (USD-denominated income)',
    interest: 9, posts: 18
  },
  {
    slug: 'panama-city', name: 'Panama City', country: 'Panama',
    status: 'PROMISING',
    pitch: 'Compact, established Sephardi kehillah. USD economy, EST/CST time zones, no language barrier for remote work, smooth banking.',
    savings_text: '~45–55% lower cost of living',
    interest: 11, posts: 12
  },
  {
    slug: 'budapest', name: 'Budapest', country: 'Hungary',
    status: 'INVESTIGATING',
    pitch: 'Re-emerging community with Chabad and yeshivish presence. EU access, low rent, growing English-speaking remote workforce.',
    savings_text: '~55–65% lower cost of living',
    interest: 6, posts: 9
  },
  {
    slug: 'gibraltar', name: 'Gibraltar', country: 'Gibraltar',
    status: 'PROPOSED',
    pitch: 'Small, tight, English-speaking kehillah with old roots. Eruv, mikvaos, multiple shuls in walking distance. Cost-of-living question is open.',
    savings_text: 'Savings unclear — needs data',
    interest: 3, posts: 5
  },
  {
    slug: 'casablanca', name: 'Casablanca', country: 'Morocco',
    status: 'PROPOSED',
    pitch: 'Historic Moroccan kehillah, full kashrus and mikvaos, French-speaking. Open questions on chinuch in English and on absorption for Ashkenazi families.',
    savings_text: '~60% lower cost of living',
    interest: 4, posts: 7
  },
  {
    slug: 'tzfat', name: 'Tzfat', country: 'Israel',
    status: 'DEBATED',
    pitch: 'Old yishuv, deep mesorah, low rent for Israel. Wage disparity hits hardest — but remote US-salary income inverts the math entirely.',
    savings_text: '~40–50% lower than Lakewood',
    interest: 17, posts: 26
  },
  {
    slug: 'arad', name: 'Arad', country: 'Israel',
    status: 'INVESTIGATING',
    pitch: 'Charedi growth town with new neighborhoods, multiple kollelim, real estate at a fraction of merkaz prices.',
    savings_text: '~50–60% lower than Lakewood',
    interest: 12, posts: 15
  },
  {
    slug: 'johannesburg', name: 'Johannesburg', country: 'South Africa',
    status: 'PROPOSED',
    pitch: 'Established, English-speaking kehillah with shuls, mikvaos, schools, and a working eruv across Glenhazel. Currency and security trade-offs to weigh.',
    savings_text: '~55–65% lower cost of living',
    interest: 5, posts: 8
  },
  {
    slug: 'antwerp', name: 'Antwerp', country: 'Belgium',
    status: 'DEBATED',
    pitch: 'Major frum hub with Yiddish-speaking yeshivos and full infrastructure. Cost-of-living premium vs other targets, but unrivaled chinuch density.',
    savings_text: '~25–35% lower — premium destination',
    interest: 7, posts: 14
  }
];

window.PIONEER_SEED.recentPosts = [
  {
    type: 'DATA', dest_slug: 'mexico-city',
    title: 'Tecamachalco rent comps, March 2026',
    excerpt: 'Pulled 14 listings from local frum WhatsApp groups. 3-bedroom apartments within walking distance to two shuls running $900–$1,300/mo. Comparable Lakewood rentals are $2,400–$3,200.',
    handle: 'cheshbon-yashar', self_tag: 'COUPLE-CONSIDERING', on_ground: false,
    minutes_ago: 47
  },
  {
    type: 'SHAYLA', dest_slug: 'tzfat',
    title: 'Mesivta-age boys: realistic chinuch options for an English-speaking family?',
    excerpt: "My oldest is 12. We're seriously weighing Tzfat for the next 4 years. The cheder situation is clear, but mesivta is where I'm unsure. Asked our Rav b'kitzur, but want to hear from people on the ground.",
    handle: 'baal-cheshbon', self_tag: 'PARENT', on_ground: false,
    minutes_ago: 132
  },
  {
    type: 'STORY', dest_slug: 'panama-city',
    title: 'Two years in Punta Pacifica — what we wish we had known.',
    excerpt: "Wife works remote for a US firm, I'm in the Sephardi kollel three sedarim. Net savings rate is around 38% of household income. The real surprise was how much the kehillah folded us in.",
    handle: 'yungerman-22', self_tag: 'KOLLEL-COUPLE', on_ground: true,
    minutes_ago: 240
  },
  {
    type: 'CRITIQUE', dest_slug: 'antwerp',
    title: "Antwerp doesn't belong on the savings list.",
    excerpt: 'Love the kehillah, but on the cost-of-living question alone the gap to Lakewood is small once you factor in schooling and transit. Belongs as a chinuch destination, not a savings destination.',
    handle: 'mareh-makom', self_tag: 'OBSERVER', on_ground: false,
    minutes_ago: 510
  },
  {
    type: 'PROPOSAL', dest_slug: 'arad',
    title: 'Garin proposal: 8 chassanim/kallahs targeting Elul 2026',
    excerpt: 'Six couples have already had vaad meetings with a rosh kollel willing to absorb the group. Looking for two more. Posting here in case anyone is iyun-ing this.',
    handle: 'rosh-garin', self_tag: 'ASKAN', on_ground: false,
    minutes_ago: 720
  }
];

// =============================================================
// Yiddish overlay — same slugs, translated text. Used by yi.html.
// =============================================================
window.PIONEER_SEED.yi = {
  destinations: {
    'mexico-city':  { name: 'מעקסיקא סיטי',     country: 'מעקסיקא',
                      pitch: 'א לאנג־באשטייענדע קהילה אין פּאלאנקא און טעקאמאטשאלקא. עטליכע כוללים, שטארקע כשרות, א פולע חינוך־ליטער. שטארקער דאלאר, וואקסנדיגע באזע פון רימאוט־ארבעטערס.',
                      savings_text: '~55–60% ביליגערע הוצאות פון לעיקווד' },
    'buenos-aires': { name: 'בוענאס איירעס',     country: 'ארגענטינא',
                      pitch: 'איינע פון די גרעסטע פרומע באפעלקערונגען אין לאטיין־אמעריקע. עטליכע כוללים, כשרע רעסטוראנען, שולעס איבער די השקפה־ספעקטרום. וואלוטע־וואקלעניש שניידט פון ביידע זייטן.',
                      savings_text: '~60–65% ביליגער (פרנסה אין דאלאר)' },
    'panama-city':  { name: 'פאנאמא סיטי',       country: 'פאנאמא',
                      pitch: 'א קאמפאקטע, באשטייענדע ספרדישע קהילה. דאלאר־עקאנאמיע, EST צייט־זאנע, קיין שפראך־בעריער פאר רימאוט־ארבעט, גלאטע באנקירונג.',
                      savings_text: '~45–55% ביליגערע הוצאות' },
    'budapest':     { name: 'בודאפעסט',          country: 'אונגארן',
                      pitch: 'א ווידער־אויפלעבנדע קהילה מיט חב״ד און א ישיבישע פרעזענץ. צוטריט צו די EU, נידעריגע דירה־קאסטן, וואקסנדיגע ענגליש־רעדנדע באזע פון רימאוט־ארבעטערס.',
                      savings_text: '~55–65% ביליגערע הוצאות' },
    'gibraltar':    { name: 'דזשיבראלטאר',       country: 'דזשיבראלטאר',
                      pitch: 'א קליינע, ענגע, ענגליש־רעדנדע קהילה מיט אלטע ווארצלן. ערוב, מקוואות, עטליכע שולן אין שפאצירן־ווייט. די הוצאות־פראגע איז נאך אפן.',
                      savings_text: 'שפארעכץ אומקלאר — דארף צאלן' },
    'casablanca':   { name: 'קאסאבלאנקא',        country: 'מאראקא',
                      pitch: 'היסטארישע מאַראַקאנער קהילה, פולע כשרות און מקוואות, פראנצויזיש־רעדנדיג. אפענע פראגעס איבער חינוך אין ענגליש און צי אַשכּנזישע פאמיליעס קענען זיך אריינקלייבן.',
                      savings_text: '~60% ביליגערע הוצאות' },
    'tzfat':        { name: 'צפת',               country: 'ארץ ישראל',
                      pitch: 'אלטער יישוב, טיפע מסורה, נידעריגע דירה־קאסטן פאר ארץ ישראל. די לוין־הפרש שלאגט אם שטארקסטן — אבער א רימאוט־פאראנט פרנסה אין דאלאר דרייט אום דעם גאנצן חשבון.',
                      savings_text: '~40–50% ביליגער פון לעיקווד' },
    'arad':         { name: 'ערד',               country: 'ארץ ישראל',
                      pitch: 'א חרדישע וואקסנדיגע שטאט מיט נייע שכונות, עטליכע כוללים, און דירות פאר א פראקציע פון די מרכז־פרייזן.',
                      savings_text: '~50–60% ביליגער פון לעיקווד' },
    'johannesburg': { name: 'דזשאהאַנעסבורג',     country: 'דרום אפריקא',
                      pitch: 'באשטייענדע, ענגליש־רעדנדע קהילה מיט שולן, מקוואות, שולעס, און אן ארבעטנדיגע ערוב איבער גלענהייזעל. וואלוטע און זיכערהייט פראגעס צום אפוועגן.',
                      savings_text: '~55–65% ביליגערע הוצאות' },
    'antwerp':      { name: 'אנטווערפן',         country: 'בעלגיע',
                      pitch: 'א הויפט־פרומער קנופ מיט יידיש־רעדנדע ישיבות און פולע אינפראסטרוקטור. העכערע הוצאות־פרעמיע אקעגן אנדערע ציל־ערטער, אבער א באזונדערע דיכטיגקייט פון חינוך.',
                      savings_text: '~25–35% ביליגער — א פרעמיע־מקום' }
  },
  statusLabels: {
    'PROPOSED':       'פארגעשלאגן',
    'INVESTIGATING':  'אונטערגעזוכט',
    'DEBATED':        'אין דיסקוסיע',
    'PROMISING':      'האפנונגספול',
    'NOT VIABLE':     'נישט פאסיג'
  },
  fieldDefs: [
    { key: 'cost_vs_lakewood',  label: 'הוצאות פארגלייכט מיט לעיקווד' },
    { key: 'savings_estimate',  label: 'געשאצטע שפארעכץ (דאלאר־פרנסה, ארטיגע הוצאות)' },
    { key: 'kosher_rating',     label: 'כשרות־אינפראסטרוקטור (1–5)' },
    { key: 'kollelim',          label: 'פארהאנדענע כוללים' },
    { key: 'remote_work',       label: 'ארבעטן פון דער היים באדינגונגען (אינטערנעט, צייט־זאנע, באנקירונג)' },
    { key: 'shul_mikvah_eruv',  label: 'שול / מקווה / ערוב' },
    { key: 'chinuch_early',     label: 'חינוך — פריע יארן' },
    { key: 'chinuch_school',    label: 'חינוך — שול־עלטער' },
    { key: 'visa',              label: 'וויזע וועג' },
    { key: 'return_path',       label: 'צוריק־קומען וועג' },
    { key: 'us_tax',            label: 'אמעריקאנער שטייער־באמערקונגען' },
    { key: 'language',          label: 'שפראך' },
    { key: 'safety',            label: 'זיכערהייט' },
    { key: 'antisemitism',      label: 'אנטיסעמיטיזם־ריזיקע' }
  ]
};
