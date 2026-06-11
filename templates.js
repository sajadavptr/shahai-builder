window.TEMPLATES = {};

// ── THEME DEFINITIONS ──────────────────────────────────────────────────────────
const THEME_DEFS = {
  // Contrast targets: body text ≥7:1, secondary ≥4.5:1, muted/metadata ≥3:1
  dark:  { bg:'#080808',s1:'#0a0a0a',s2:'#0d0d0d',s3:'#050505',card:'#141414',border:'#2a2a2a',text:'#ffffff',textSub:'rgba(255,255,255,.82)',textMuted:'#909090',navBg:'rgba(5,5,5,.94)',navBorder:'rgba(255,255,255,.08)',navLink:'rgba(255,255,255,.75)',trustBg:'#111111',trustBorder:'#1f1f1f',trustText:'#909090',footerBg:'#030303',footerBorder:'#161616',footerText:'#6a6a6a',ctaText:'#ffffff',inputBg:'#111111',inputBorder:'#303030',galleryBg:'#080808',statBg:'#050505' },
  light: { bg:'#f5f7fa',s1:'#ffffff',s2:'#f0f2f5',s3:'#f5f7fa',card:'#ffffff',border:'#dde3ec',text:'#0f172a',textSub:'rgba(15,23,42,.78)',textMuted:'#4a5568',navBg:'rgba(255,255,255,.97)',navBorder:'rgba(0,0,0,.10)',navLink:'rgba(15,23,42,.65)',trustBg:'#edf0f5',trustBorder:'#dde3ec',trustText:'#374151',footerBg:'#0f172a',footerBorder:'#1e293b',footerText:'#94a3b8',ctaText:'#0f172a',inputBg:'#f0f2f5',inputBorder:'#c8d3e0',galleryBg:'#f0f2f5',statBg:'#ffffff' },
  warm:  { bg:'#fdf6ee',s1:'#fffaf4',s2:'#fdf6ee',s3:'#faf0e6',card:'#fffaf4',border:'#e0d2c0',text:'#1c0f05',textSub:'rgba(28,15,5,.82)',textMuted:'#6b4f38',navBg:'rgba(253,246,238,.97)',navBorder:'rgba(28,15,5,.10)',navLink:'rgba(28,15,5,.68)',trustBg:'#f3e8d8',trustBorder:'#e0d2c0',trustText:'#5a3e2a',footerBg:'#1c0f05',footerBorder:'#2d1e0f',footerText:'#9a7a60',ctaText:'#1c0f05',inputBg:'#f3e8d8',inputBorder:'#ccbaa6',galleryBg:'#faf0e6',statBg:'#fffaf4' },
  slate: { bg:'#0f172a',s1:'#0f172a',s2:'#1e293b',s3:'#0a1020',card:'#1e293b',border:'#2d4060',text:'#f1f5f9',textSub:'rgba(241,245,249,.85)',textMuted:'#94a3b8',navBg:'rgba(15,23,42,.96)',navBorder:'rgba(255,255,255,.08)',navLink:'rgba(241,245,249,.72)',trustBg:'#1e293b',trustBorder:'#2d4060',trustText:'#94a3b8',footerBg:'#070d1a',footerBorder:'#1e293b',footerText:'#64748b',ctaText:'#ffffff',inputBg:'#0f172a',inputBorder:'#334155',galleryBg:'#0a1020',statBg:'#0f172a' },
};

// ── UNSPLASH FALLBACK PHOTOS PER NICHE ────────────────────────────────────────
// gallery[] = 6 curated niche-specific images shown in the default gallery section
const PHOTOS = {
  barber: {
    hero: 'photo-1503951914875-452162b0f3f1',
    gallery: [
      'photo-1503951914875-452162b0f3f1', // barber cutting hair (side view)
      'photo-1621605815971-fbc98d665033', // close beard trim with razor
      'photo-1599351431202-1e0f0137899a', // hot towel straight-razor shave
      'photo-1512864084823-42eb8b0eb33f', // finished sharp fade on client
      'photo-1560066984-138dadb4c035',    // close-up precise haircut lines
      'photo-1521590832167-7bcbfaa6381f', // barber shop interior ambience
    ],
    fallback: '#1a0808',
  },
  autorepair: {
    hero: 'photo-1487754180451-c456f719a1fc',
    gallery: [
      'photo-1487754180451-c456f719a1fc', // mechanic under hood, tools in hand
      'photo-1492144534655-ae79c964c9d7', // car lifted on hoist in clean garage
      'photo-1568772585407-9361f9bf3a87', // engine repair close-up
      'photo-1617654112368-307921291f42', // mechanic using diagnostic scanner
      'photo-1558618666-fcd25c85cd64',    // brake disc and caliper service
      'photo-1581244277943-fe4a9c777540', // tires stacked in shop
    ],
    fallback: '#08101a',
  },
  plumber: {
    hero: 'photo-1558618666-fcd25c85cd64',
    gallery: [
      'photo-1558618666-fcd25c85cd64', // plumber fixing under-sink pipes
      'photo-1504307651254-35680f356dfd', // copper pipes and fittings close-up
      'photo-1585771724684-38269d6639fd', // water heater tank installation
      'photo-1607400201889-ad354584a830', // wrench on pipe joint
      'photo-1504328345606-18bbc8c9d7d1', // professional plumbing tools laid out
      'photo-1534237710431-e2fc698436d0', // bathroom fixture install
    ],
    fallback: '#05101a',
  },
  electrician: {
    hero: 'photo-1621905252507-b35492cc74b4',
    gallery: [
      'photo-1621905252507-b35492cc74b4', // electrician at breaker / fuse panel
      'photo-1473341304170-971dccb5ac1e', // wiring conduit installation
      'photo-1558618047-3c8c76ca7d13',    // outlet installation in wall
      'photo-1537984822441-cff330075342', // recessed lighting being fitted
      'photo-1581244277943-fe4a9c777540', // electrical tools and wire spools
      'photo-1589939705384-5185137a7f0f', // smart home panel / smart lighting
    ],
    fallback: '#141005',
  },
  cleaning: {
    hero: 'photo-1581578731548-c64695cc6952',
    gallery: [
      'photo-1581578731548-c64695cc6952', // pro cleaner wiping kitchen counter
      'photo-1527515545081-5db817172677', // mop and bucket on hardwood floor
      'photo-1584622650111-993a426fbf0a', // vacuuming carpet
      'photo-1563453392212-326f5e854473', // sparkling clean bathroom
      'photo-1600585154340-be6161a56a0c', // spotless modern kitchen after clean
      'photo-1558618666-fcd25c85cd64',    // cleaning products laid out neatly
    ],
    fallback: '#05141a',
  },
  landscaping: {
    hero: 'photo-1416879595882-3373a0480b5b',
    gallery: [
      'photo-1416879595882-3373a0480b5b', // lush green lawn freshly mowed
      'photo-1558904541-efa843a96f01',    // hedge trimming with shears
      'photo-1530268729831-4b0b9e170218', // autumn leaf removal / cleanup
      'photo-1589923188900-85dae523342b', // backyard garden design / planting
      'photo-1464822759023-fed622ff2c3b', // manicured garden with flower beds
      'photo-1485833077593-4278bba3f11f', // riding mower on wide green lawn
    ],
    fallback: '#051405',
  },
  nailsalon: {
    hero: 'photo-1604654894610-df63bc536371',
    gallery: [
      'photo-1604654894610-df63bc536371', // vibrant gel nail polish applied
      'photo-1604655187312-41bc578f1b76', // detailed nail art design
      'photo-1522337360788-8b13dee7a37e', // pedicure bowl and foot soak
      'photo-1610992015732-2449b0dd2b62', // acrylic extension set close-up
      'photo-1562322140-8baeececf3df',    // manicure cuticle care process
      'photo-1519014816548-bf5fe059798b', // salon interior — clean bright workspace
    ],
    fallback: '#1a0514',
  },
  foodtruck: {
    hero: 'photo-1565123409695-7b5ef63a2efb',
    gallery: [
      'photo-1565123409695-7b5ef63a2efb', // food truck open window with server
      'photo-1568901346375-23c9450c58cd', // juicy smash burger stacked high
      'photo-1550547660-d9450f859349',    // loaded crispy fries with toppings
      'photo-1565299624946-b28f40a0ae38', // street tacos on fresh tortillas
      'photo-1504674900247-0877df9cc836', // colourful food bowl with fresh ingredients
      'photo-1414235077428-338989a2e8c0', // plated street food vibrant presentation
    ],
    fallback: '#1a0a00',
  },
  tattoo: {
    hero: 'photo-1611501275019-9b5cda994e8d',
    gallery: [
      'photo-1611501275019-9b5cda994e8d', // tattoo studio interior — moody lighting
      'photo-1542396601-dca920ea2807',    // artist tattooing fine-line on arm
      'photo-1598371839696-5c5bb00bdc28', // bold traditional tattoo healed
      'photo-1561948955-570b270e7c36',    // full sleeve blackwork detail
      'photo-1590246814883-57c511e4ae61', // artist sketching custom design
      'photo-1464983953574-0892a716854b', // colourful watercolour tattoo close-up
    ],
    fallback: '#0a0514',
  },
  handyman: {
    hero: 'photo-1504328345606-18bbc8c9d7d1',
    gallery: [
      'photo-1504328345606-18bbc8c9d7d1', // handyman with tool belt at work
      'photo-1581244277943-fe4a9c777540', // furniture assembly — allen key
      'photo-1534237710431-e2fc698436d0', // door hinge and lock repair
      'photo-1589939705384-5185137a7f0f', // interior painting roller on wall
      'photo-1558618047-3c8c76ca7d13',    // tile installation and grouting
      'photo-1621905252507-b35492cc74b4', // TV wall mount installation
    ],
    fallback: '#0a0d14',
  },
};

// ── SERVICES PER NICHE (exposed globally for checklist) ───────────────────────
window.NICHE_SERVICES = {
  barber: [
    { title:'Classic Haircut',    desc:'Precision cut tailored to your face shape and personal style.',                price:'$25+', photo:'photo-1560066984-138dadb4c035', icon:`<path d="M6 3v11.5A3.5 3.5 0 009.5 18h0A3.5 3.5 0 0013 14.5V14M6 3l3 3M6 3L3 6M18 3v11.5a3.5 3.5 0 01-3.5 3.5h0a3.5 3.5 0 01-3.5-3.5V14M18 3l-3 3M18 3l3 3M12 14v7"/>` },
    { title:'Skin Fade',          desc:'Seamless gradient from skin to length — sharp, modern, flawless.',             price:'$30+', photo:'photo-1503951914875-452162b0f3f1', icon:`<path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>` },
    { title:'Beard Trim',         desc:'Shape, line and detail your beard to absolute perfection.',                    price:'$18+', photo:'photo-1621605815971-fbc98d665033', icon:`<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>` },
    { title:'Hot Towel Shave',    desc:'Traditional straight-razor shave with a luxurious hot towel ritual.',         price:'$40+', photo:'photo-1599351431202-1e0f0137899a', icon:`<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>` },
    { title:'Hair & Beard Combo', desc:'The full package — precision haircut and complete beard service.',             price:'$45+', photo:'photo-1521590832167-7bcbfaa6381f', icon:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
    { title:'Kids Cut',           desc:'Fun and gentle cuts for the little ones (12 & under).',                       price:'$20+', photo:'photo-1512864084823-42eb8b0eb33f', icon:`<polyline points="20 6 9 17 4 12"/>` },
  ],
  autorepair: [
    { title:'Oil Change',         desc:'Full-service oil & filter replacement — quick, clean, done right.',           price:'$49+', photo:'photo-1487754180451-c456f719a1fc', icon:`<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3-3a1 1 0 000-1.4l-1.6-1.6a1 1 0 00-1.4 0l-3 3z"/><path d="M8.1 19.9l-5-5 9-9 5 5-9 9z"/>` },
    { title:'Brake Service',      desc:'Pads, rotors, calipers — fully inspected and replaced to spec.',              price:'$99+', photo:'photo-1492144534655-ae79c964c9d7', icon:`<circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>` },
    { title:'Transmission',       desc:'Fluid service, rebuild, and complete transmission repair.',                   price:null,  photo:'photo-1568772585407-9361f9bf3a87', icon:`<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>` },
    { title:'Engine Repair',      desc:'Diagnostics, head gaskets, timing, and full engine service.',                 price:null,  photo:'photo-1617654112368-307921291f42', icon:`<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>` },
    { title:'Tire Service',       desc:'Rotation, balance, alignment & professional new tire install.',               price:'$79+', photo:'photo-1492144534655-ae79c964c9d7', icon:`<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>` },
    { title:'AC & Electrical',    desc:'Full AC recharge, leak detection & complete electrical diagnostics.',         price:'$89+', photo:'photo-1487754180451-c456f719a1fc', icon:`<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>` },
  ],
  plumber: [
    { title:'Leak Detection',     desc:'From dripping taps to hidden pipe leaks — found and fixed fast.',            price:null,  photo:'photo-1558618666-fcd25c85cd64', icon:`<path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>` },
    { title:'Drain Cleaning',     desc:'Blocked drains cleared professionally with hydro-jetting equipment.',        price:null,  photo:'photo-1504307651254-35680f356dfd', icon:`<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>` },
    { title:'Water Heater',       desc:'Install, repair, or replace — all types including tankless.',                price:null,  photo:'photo-1585771724684-38269d6639fd', icon:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
    { title:'Pipe Replacement',   desc:'Full repiping, burst pipes, and new pipe installation done right.',          price:null,  photo:'photo-1607400201889-ad354584a830', icon:`<path d="M8 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-2"/>` },
    { title:'Fixture Repair',     desc:'Toilets, sinks, showers — any fixture installed or repaired.',              price:null,  photo:'photo-1558618666-fcd25c85cd64', icon:`<polyline points="20 6 9 17 4 12"/>` },
    { title:'Sewer Line',         desc:'Camera inspection, hydro-jetting, and full sewer line repair.',             price:null,  photo:'photo-1504307651254-35680f356dfd', icon:`<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>` },
  ],
  electrician: [
    { title:'Panel Upgrades',     desc:'Safely upgrade your electrical panel to current modern standards.',          price:null,  photo:'photo-1621905252507-b35492cc74b4', icon:`<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>` },
    { title:'Wiring & Rewiring',  desc:'New installations and full replacement of outdated or unsafe wiring.',      price:null,  photo:'photo-1473341304170-971dccb5ac1e', icon:`<path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>` },
    { title:'Outlets & Switches', desc:'Install, replace, or relocate any outlet or switch — safely.',             price:null,  photo:'photo-1558618047-3c8c76ca7d13', icon:`<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>` },
    { title:'Lighting Install',   desc:'Fixtures, recessed lights, outdoor & complete smart lighting systems.',     price:null,  photo:'photo-1537984822441-cff330075342', icon:`<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>` },
    { title:'EV Charging',        desc:'Level 2 home EV charger professionally installed and tested.',              price:null,  photo:'photo-1621905252507-b35492cc74b4', icon:`<path d="M5 18H3a2 2 0 01-2-2V8a2 2 0 012-2h3.19M15 6h2a2 2 0 012 2v8a2 2 0 01-2 2h-3.19"/><line x1="23" y1="13" x2="23" y2="11"/><polyline points="11 6 7 12 13 12 9 18"/>` },
    { title:'Safety Inspections', desc:'Complete home electrical audit and detailed safety report.',                price:null,  photo:'photo-1473341304170-971dccb5ac1e', icon:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
  ],
  cleaning: [
    { title:'Standard Clean',     desc:'Regular maintenance cleaning for a consistently tidy home.',                price:'$99+', photo:'photo-1581578731548-c64695cc6952', icon:`<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>` },
    { title:'Deep Clean',         desc:'Top-to-bottom thorough clean — every corner and every appliance.',          price:'$199+',photo:'photo-1527515545081-5db817172677', icon:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
    { title:'Move In / Out',      desc:'Complete clean for vacant properties — spotless for inspection.',           price:'$249+',photo:'photo-1584622650111-993a426fbf0a', icon:`<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>` },
    { title:'Office Cleaning',    desc:'Professional commercial cleaning on a fully flexible schedule.',            price:'Custom',photo:'photo-1563453392212-326f5e854473',icon:`<path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>` },
    { title:'Post-Construction',  desc:'Full dust and debris removal after renovations or new builds.',             price:null,  photo:'photo-1581578731548-c64695cc6952', icon:`<polyline points="20 6 9 17 4 12"/>` },
    { title:'Airbnb Turnover',    desc:'Fast, reliable turnovers between guests — every single time.',             price:'$129+',photo:'photo-1527515545081-5db817172677', icon:`<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>` },
  ],
  landscaping: [
    { title:'Lawn Mowing',        desc:'Regular precision cuts to keep your lawn pristine all season long.',        price:'$45+', photo:'photo-1416879595882-3373a0480b5b', icon:`<path d="M17 8C8 10 5.9 16.17 3.82 21L7 22l1-2 2 1 1-2 1.5 1L14 18l-1-2 2-1 1 2 2-1-1-5z"/>` },
    { title:'Hedge Trimming',     desc:'Professionally shape and detail all hedges, shrubs, and plants.',          price:'$60+', photo:'photo-1558904541-efa843a96f01', icon:`<path d="M3 17l9-9 9 9M12 17V3"/>` },
    { title:'Leaf Removal',       desc:'Thorough seasonal cleanup to protect your lawn and boost curb appeal.',    price:null,  photo:'photo-1530268729831-4b0b9e170218', icon:`<path d="M11 20A7 7 0 014 13c0-4 2-8 7-10a8 8 0 016 0c5 2 7 6 7 10a7 7 0 01-7 7h-6z"/>` },
    { title:'Garden Design',      desc:'Custom landscape design and full installation to transform your space.',   price:null,  photo:'photo-1589923188900-85dae523342b', icon:`<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/>` },
    { title:'Mulching',           desc:'Fresh mulch to protect plants and sharpen the overall appearance.',        price:null,  photo:'photo-1416879595882-3373a0480b5b', icon:`<polyline points="20 6 9 17 4 12"/>` },
    { title:'Fertilization',      desc:'Soil treatment and fertilization programs for a lush, healthy lawn.',      price:null,  photo:'photo-1558904541-efa843a96f01', icon:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
  ],
  nailsalon: [
    { title:'Classic Manicure',   desc:'Shaping, cuticle care, massage & your choice of premium polish.',          price:'$28+', photo:'photo-1604654894610-df63bc536371', icon:`<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>` },
    { title:'Classic Pedicure',   desc:'Soak, exfoliate, massage & polish for perfectly happy feet.',              price:'$38+', photo:'photo-1604655187312-41bc578f1b76', icon:`<polyline points="20 6 9 17 4 12"/>` },
    { title:'Gel Manicure',       desc:'Long-lasting gel color that stays chip-free for 2–3 full weeks.',          price:'$45+', photo:'photo-1522337360788-8b13dee7a37e', icon:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
    { title:'Acrylic Full Set',   desc:'Natural-looking acrylic enhancements, completely customized.',              price:'$55+', photo:'photo-1610992015732-2449b0dd2b62', icon:`<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>` },
    { title:'Nail Art',           desc:'Custom designs — glitter, chrome, gems, 3D art & anything you imagine.',   price:'$15+', photo:'photo-1604654894610-df63bc536371', icon:`<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>` },
    { title:'Gel Removal',        desc:'Safe, gentle removal — zero damage to your natural nails.',                price:'$20+', photo:'photo-1604655187312-41bc578f1b76', icon:`<path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>` },
  ],
  foodtruck: [
    { title:'Smash Burger',       desc:'Double smash patty, special sauce, pickles, crispy onions & cheese.',      price:'$12',  photo:'photo-1568901346375-23c9450c58cd', icon:`<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>` },
    { title:'Loaded Street Fries',desc:'Seasoned fries with cheese, jalapeños, bacon & sour cream.',               price:'$9',   photo:'photo-1565299624946-b28f40a0ae38', icon:`<path d="M17 8C8 10 5.9 16.17 3.82 21L7 22l1-2 2 1 1-2 1.5 1L14 18l-1-2 2-1 1 2 2-1-1-5z"/>` },
    { title:'Chicken Wrap',       desc:'Marinated chicken, fresh slaw, avocado & house dressing.',                 price:'$11',  photo:'photo-1550547660-d9450f859349', icon:`<polyline points="20 6 9 17 4 12"/>` },
    { title:'Street Tacos (3)',   desc:'Choice of carne asada or al pastor with fresh salsa verde.',               price:'$13',  photo:'photo-1565123409695-7b5ef63a2efb', icon:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>` },
    { title:'Veggie Bowl',        desc:'Roasted seasonal veg, grains, tahini drizzle & fresh herbs.',              price:'$10',  photo:'photo-1568901346375-23c9450c58cd', icon:`<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/>` },
    { title:'Churro Bites',       desc:'Fresh fried churros with cinnamon sugar & chocolate sauce.',               price:'$6',   photo:'photo-1550547660-d9450f859349', icon:`<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>` },
  ],
  tattoo: [
    { title:'Fine Line',          desc:'Delicate, precise linework. Subtle, timeless, forever elegant.',           price:null,  photo:'photo-1542396601-dca920ea2807', icon:`<path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>` },
    { title:'Traditional',        desc:'Bold outlines, solid fills — American classic that never ages.',           price:null,  photo:'photo-1598371839696-5c5bb00bdc28', icon:`<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>` },
    { title:'Neo-Traditional',    desc:'Classic motifs elevated with modern color and masterful shading.',         price:null,  photo:'photo-1561948955-570b270e7c36', icon:`<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/>` },
    { title:'Blackwork',          desc:'Bold black ink — geometric patterns, tribal, and intricate mandalas.',     price:null,  photo:'photo-1611501275019-9b5cda994e8d', icon:`<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>` },
    { title:'Realism',            desc:'Photorealistic portraits, wildlife, and breathtaking landscapes.',         price:null,  photo:'photo-1542396601-dca920ea2807', icon:`<path d="M1 6s1-5 5-5 5 5 5 5-1 5-5 5-5-5-5-5zM22 6s-1-5-5-5-5 5-5 5 1 5 5 5 5-5 5-5z"/>` },
    { title:'Watercolor',         desc:'Soft paint-like washes of vivid color — unique, no outlines.',            price:null,  photo:'photo-1598371839696-5c5bb00bdc28', icon:`<path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>` },
  ],
  handyman: [
    { title:'Drywall Repair',     desc:'Holes, cracks, water damage — patched, sanded & painted to match.',       price:null,  photo:'photo-1504328345606-18bbc8c9d7d1', icon:`<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3-3a1 1 0 000-1.4l-1.6-1.6a1 1 0 00-1.4 0l-3 3z"/><path d="M8.1 19.9l-5-5 9-9 5 5-9 9z"/>` },
    { title:'Furniture Assembly', desc:'Any flat-pack or ready-to-assemble furniture done fast and right.',        price:null,  photo:'photo-1581244277943-fe4a9c777540', icon:`<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>` },
    { title:'Door & Lock Service',desc:'Sticking doors, broken locks, hinges & brand new hardware.',              price:null,  photo:'photo-1534237710431-e2fc698436d0', icon:`<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>` },
    { title:'Interior Painting',  desc:'Touch-ups, accent walls, or full room repaints — done clean.',            price:null,  photo:'photo-1589939705384-5185137a7f0f', icon:`<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>` },
    { title:'Tile & Grout',       desc:'Re-grout, re-caulk, replace cracked tiles — any room, any size.',        price:null,  photo:'photo-1504328345606-18bbc8c9d7d1', icon:`<polyline points="20 6 9 17 4 12"/>` },
    { title:'TV & Shelf Mounting',desc:'TV wall mounts, floating shelves, closet systems — perfectly level.',     price:null,  photo:'photo-1581244277943-fe4a9c777540', icon:`<path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>` },
  ],
};

// ── PER-NICHE CONFIG ──────────────────────────────────────────────────────────
const NICHE_CONFS = {
  barber:      { badge:'Premium Barbershop',        h1Extra:'Barbershop',  galleryTitle:'Our Work',        trust:['Licensed Barbers','Walk-ins Welcome','5-Star Rated','Clean & Modern'],           stats:[['500+','Happy Clients'],['10+','Years Exp.'],['4.9★','Avg Rating'],['100%','Satisfaction']], reviews:[{name:'Marcus J.',date:'2 weeks ago',rating:5,text:"Best fade in the city. The attention to detail is unreal."},{name:'Devon W.',date:'1 month ago',rating:5,text:"Clean shop, great vibes, even better cuts. Booked same day."},{name:'Chris M.',date:'3 weeks ago',rating:5,text:"Hot towel shave was incredible. Will definitely be back."}] },
  autorepair:  { badge:'Trusted Auto Repair',       h1Extra:'Auto Repair', galleryTitle:'Inside Our Shop', trust:['ASE Certified','OEM Parts','Transparent Pricing','Same-Day Service'],            stats:[['2000+','Cars Repaired'],['15+','Years in Business'],['4.9★','Google Rating'],['1 Year','Parts Warranty']], reviews:[{name:'Dave R.',date:'1 week ago',rating:5,text:"Same-day service, transparent pricing. No upselling — just honest work."},{name:'Sandra T.',date:'3 weeks ago',rating:5,text:"Diagnosed my car for free when others charged. These guys are the real deal."},{name:'Mike L.',date:'1 month ago',rating:5,text:"5 years of fair prices and fast turnarounds. Wouldn't trust anyone else."}] },
  plumber:     { badge:'24/7 Emergency Plumbing',   h1Extra:'Plumbing',    galleryTitle:'Our Work',        trust:['24/7 Emergency','Licensed & Bonded','Free Estimates','No Hidden Fees'],           stats:[['1500+','Jobs Completed'],['12+','Years Exp.'],['60 Min','Avg. Response'],['4.8★','Rating']], reviews:[{name:'Karen S.',date:'5 days ago',rating:5,text:"Burst pipe at 11pm. Plumber here within 45 minutes. Couldn't be more relieved."},{name:'Tom H.',date:'2 weeks ago',rating:5,text:"Clear pricing, no hidden fees, job done right first time."},{name:'Priya M.',date:'1 month ago',rating:5,text:"Free estimate, competitive price. Will only call these guys from now on."}] },
  electrician: { badge:'Licensed Electrician',      h1Extra:'Electric',    galleryTitle:'Our Work',        trust:['Licensed & Insured','Free Estimates','100% Code Compliant','Emergency Service'],   stats:[['800+','Projects Done'],['12+','Years Exp.'],['100%','Code Compliant'],['4.9★','Rating']], reviews:[{name:'James P.',date:'3 days ago',rating:5,text:"House rewired on time, on budget. Everything passed inspection first try."},{name:'Olivia K.',date:'2 weeks ago',rating:5,text:"Very professional and knowledgeable. Highly recommend."},{name:'Robert N.',date:'1 month ago',rating:5,text:"Quick Saturday emergency response. Fixed safely and explained everything."}] },
  cleaning:    { badge:'Professional Cleaning',     h1Extra:'Cleaning',    galleryTitle:'Before & After',  trust:['Eco-Friendly','Insured & Bonded','Satisfaction Guaranteed','Pet & Child Safe'],    stats:[['1200+','Homes Cleaned'],['8+','Years Exp.'],['98%','Client Retention'],['4.9★','Rating']], reviews:[{name:'Jessica R.',date:'1 week ago',rating:5,text:"My house has never looked this clean. Booked a recurring plan immediately."},{name:'Ahmed B.',date:'3 weeks ago',rating:5,text:"Move-out clean was spotless. Got my full deposit back. Worth every penny."},{name:'Laura M.',date:'1 month ago',rating:5,text:"Eco-friendly products, friendly team. Love coming home after they've been."}] },
  landscaping: { badge:'Landscaping & Lawn Care',   h1Extra:'Landscaping', galleryTitle:'Transformations', trust:['Residential & Commercial','Fully Insured','Free Estimates','Same-Week Service'],   stats:[['800+','Properties Served'],['10+','Years Exp.'],['4.9★','Google Rating'],['Weekly','Plans Available']], reviews:[{name:'Brian T.',date:'4 days ago',rating:5,text:"Transformed our backyard from a jungle into something out of a magazine."},{name:'Lisa N.',date:'2 weeks ago',rating:5,text:"Always consistent, always on schedule. Best-looking lawn on the block."},{name:'Carlos V.',date:'1 month ago',rating:5,text:"Quote same day, showed up on time. The garden design is stunning."}] },
  nailsalon:   { badge:'Luxury Nail Salon',         h1Extra:null,          galleryTitle:'Our Work',        trust:['Gel & Acrylic Specialists','Nail Art Studio','Walk-ins Welcome','Sterilized Tools'],stats:[['600+','Happy Clients'],['5+','Years Exp.'],['4.9★','Rating'],['Walk-ins','Welcome']], reviews:[{name:'Mia K.',date:'3 days ago',rating:5,text:"Gel nails lasted a full month. The nail art was intricate and exactly what I asked for."},{name:'Tanya F.',date:'2 weeks ago',rating:5,text:"Cleanest salon ever. Tools sanitized in front of you. My go-to from now on."},{name:'Rachel S.',date:'3 weeks ago',rating:5,text:"Walked in without appointment, walked out with the most beautiful set I've ever had."}] },
  foodtruck:   { badge:'Street Food Done Right',    h1Extra:null,          galleryTitle:'Our Food',        trust:['Fresh Ingredients Daily','Handmade Recipes','Catering Available','Find Us Daily'],  stats:[['500+','Orders/Week'],['3+','Years Rolling'],['4.8★','Rating'],['Catering','Available']], reviews:[{name:'Jordan B.',date:'2 days ago',rating:5,text:"Best smash burger I've ever had. The fries are addictive."},{name:'Fatima O.',date:'1 week ago',rating:5,text:"Office catering for 40 people. Showed up on time. The food was phenomenal."},{name:'Eric C.',date:'3 weeks ago',rating:5,text:"Street tacos are absolutely legit. Fresh tortillas, quality meat, proper salsa."}] },
  tattoo:      { badge:'Custom Tattoo Studio',      h1Extra:'Studio',      galleryTitle:'Our Work',        trust:['Licensed & Inspected','Single-Use Needles','100% Custom Designs','Free Consultation'],stats:[['1000+','Tattoos Done'],['8+','Years Exp.'],['4.9★','Rating'],['100%','Custom Work']], reviews:[{name:'Alex R.',date:'1 week ago',rating:5,text:"Fine line sleeve beyond anything I imagined. Artist spent 2 hours on design alone."},{name:'Zoe B.',date:'2 weeks ago',rating:5,text:"Studio is spotless. Consultation made me feel at ease as a first-timer."},{name:'Marcus W.',date:'1 month ago',rating:5,text:"Third piece from this studio. Every one has been a work of art."}] },
  handyman:    { badge:'Handyman Services',         h1Extra:'Handyman',    galleryTitle:'Recent Jobs',     trust:['Licensed & Insured','Flat-Rate Pricing','Fast Response','Done Right First Time'],   stats:[['900+','Jobs Completed'],['7+','Years Exp.'],['4.9★','Google Rating'],['$0','Hidden Fees']], reviews:[{name:'Sarah B.',date:'3 days ago',rating:5,text:"Fixed everything on my punch list in one afternoon. Quoted upfront, not a cent more."},{name:'Daniel P.',date:'2 weeks ago',rating:5,text:"Entire bedroom set assembled in under 3 hours. Already booked for bathroom tiles."},{name:'Nancy W.',date:'1 month ago',rating:5,text:"Called at 8am, here by 10am. Fixed my drywall perfectly. Highly recommend."}] },
};

// ── HELPERS ───────────────────────────────────────────────────────────────────
function uImg(id, w, h) { return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`; }
function starsHtml(n) { const f=Math.round(n||5); return `<span style="color:#f59e0b;font-size:1rem;letter-spacing:2px">${'★'.repeat(f)}${'☆'.repeat(5-f)}</span>`; }

// Convert any Google Maps URL or plain address into an embed URL
function mapsToEmbed(input) {
  if (!input) return null;
  if (input.includes('output=embed')) return input;
  if (input.includes('google.com/maps')) {
    const place = input.match(/\/place\/([^/@?&#]+)/);
    if (place) return `https://maps.google.com/maps?q=${encodeURIComponent(decodeURIComponent(place[1].replace(/\+/g,' ')))}&output=embed&z=15&iwloc=`;
    const coord = input.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coord) return `https://maps.google.com/maps?q=${coord[1]},${coord[2]}&output=embed&z=16&iwloc=`;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(input)}&output=embed&z=15&iwloc=`;
}

// ── BASE HTML ─────────────────────────────────────────────────────────────────
function baseHTML(title, accent, theme, body) {
  const t = THEME_DEFS[theme] || THEME_DEFS.dark;
  return `<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{font-family:'Plus Jakarta Sans',sans-serif;background:${t.bg};color:${t.text};overflow-x:hidden}
a{text-decoration:none}img{max-width:100%;display:block}section{scroll-margin-top:60px}

@keyframes heroIn{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes fadeUp{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:none}}
@keyframes orbFloat{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(calc(-50% + 28px),calc(-50% - 18px)) scale(1.12)}}
@keyframes shimmer{0%{background-position:200% center}100%{background-position:-200% center}}
@keyframes gradShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@media(prefers-reduced-motion:reduce){.hero-orb,.svc-card{animation:none!important;transition:none!important}}
.reveal{opacity:0;transform:translateY(28px);transition:opacity .72s cubic-bezier(.22,1,.36,1),transform .72s cubic-bezier(.22,1,.36,1)}
.reveal.in{opacity:1;transform:none}
.reveal-s{opacity:0;transform:scale(.96);transition:opacity .6s ease,transform .6s ease}
.reveal-s.in{opacity:1;transform:scale(1)}
.d1{transition-delay:.08s}.d2{transition-delay:.16s}.d3{transition-delay:.24s}.d4{transition-delay:.32s}.d5{transition-delay:.4s}.d6{transition-delay:.48s}

/* Nav */
.nav-links{display:flex;gap:24px;align-items:center}
.ham-btn{display:none;flex-direction:column;gap:5.5px;background:none;border:none;cursor:pointer;padding:8px;border-radius:7px}
.ham-btn span{display:block;width:22px;height:2px;background:${t.text};border-radius:2px;transition:all .28s}
.ham-btn.open span:nth-child(1){transform:translateY(7.5px) rotate(45deg)}
.ham-btn.open span:nth-child(2){opacity:0;transform:scaleX(0)}
.ham-btn.open span:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}
#mobileMenu{display:none;position:fixed;top:60px;left:0;right:0;background:${t.navBg};backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border-bottom:1px solid ${t.navBorder};padding:16px 5% 22px;flex-direction:column;gap:4px;z-index:99}
#mobileMenu.open{display:flex}
#mobileMenu a{display:block;padding:12px 16px;color:${t.text};font-weight:600;font-size:.92rem;border-radius:9px;border:1px solid transparent;transition:all .15s}
#mobileMenu a:hover{background:${t.card};border-color:${t.border}}
.mob-cta-link{background:${accent}!important;color:#000!important;text-align:center;font-weight:800!important;margin-top:8px}

/* Grids */
.services-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:32px;text-align:center}
.reviews-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.footer-grid{display:grid;grid-template-columns:1.6fr repeat(3,1fr);gap:40px;margin-bottom:48px}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start}

/* Service card */
.svc-card{background:${t.card};border:1px solid ${t.border};border-radius:16px;overflow:hidden;
  transition:border-color .28s,box-shadow .28s,transform .35s cubic-bezier(.34,1.56,.64,1);cursor:default;
  transform-style:preserve-3d;will-change:transform}
.svc-card:hover{border-color:${accent}88;box-shadow:0 22px 55px ${accent}1e,0 4px 16px rgba(0,0,0,.18)}
.svc-photo{height:160px;overflow:hidden;background:${t.border};position:relative}
.svc-photo img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.22,1,.36,1)}
.svc-card:hover .svc-photo img{transform:scale(1.08)}
.svc-body{padding:20px}
.svc-title{font-weight:800;font-size:.95rem;margin-bottom:7px;
  background:linear-gradient(135deg,${t.text},${t.text}99);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  display:inline-block;width:100%}
.svc-desc{color:${t.textSub};font-size:.82rem;line-height:1.65}
.svc-price{display:inline-block;background:${accent}1a;color:${accent};font-weight:700;font-size:.78rem;padding:4px 11px;border-radius:20px;margin-top:12px;border:1px solid ${accent}30}

/* Gallery */
.g-wrap{overflow:hidden;width:100%;height:100%;position:relative;background:#111;cursor:pointer}
.g-wrap img,.g-wrap video{width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.g-wrap:hover img,.g-wrap:hover video{transform:scale(1.07)}
.g-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.45) 0%,transparent 55%);opacity:0;transition:opacity .35s}
.g-wrap:hover .g-overlay{opacity:1}
.g-vid-badge{position:absolute;top:10px;left:10px;background:rgba(0,0,0,.6);color:#fff;font-size:.65rem;font-weight:700;padding:3px 8px;border-radius:20px;letter-spacing:.05em;text-transform:uppercase}

/* Contact form */
.cf-input{width:100%;background:${t.inputBg};border:1.5px solid ${t.inputBorder};border-radius:10px;padding:13px 15px;color:${t.text};font-family:'Plus Jakarta Sans',sans-serif;font-size:.88rem;outline:none;transition:border-color .2s,box-shadow .2s}
.cf-input:focus{border-color:${accent};box-shadow:0 0 0 3px ${accent}18}
.cf-input::placeholder{color:${t.textMuted};opacity:1}
textarea.cf-input{resize:vertical;min-height:110px}
.cf-btn{width:100%;background:${accent};color:#000;border:none;padding:15px;border-radius:10px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:.95rem;cursor:pointer;transition:all .25s;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:4px}
.cf-btn:hover{opacity:.88;transform:translateY(-2px);box-shadow:0 10px 28px ${accent}40}
.cf-success{display:none;background:${accent}18;border:1px solid ${accent}40;border-radius:10px;padding:20px;text-align:center}

/* Responsive */
@media(max-width:960px){
  .ham-btn{display:flex}.nav-links{display:none}
  .services-grid{grid-template-columns:repeat(2,1fr)!important}
  .footer-grid{grid-template-columns:1fr 1fr!important}
  .contact-grid{grid-template-columns:1fr!important;gap:36px!important}
}
@media(max-width:640px){
  .services-grid{grid-template-columns:1fr!important}
  .stats-grid{grid-template-columns:repeat(2,1fr)!important}
  .reviews-grid{grid-template-columns:1fr!important}
  .footer-grid{grid-template-columns:1fr!important}
}
</style></head><body>
${body}
<script>
(function(){
  var ro=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)x.target.classList.add('in');});},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal,.reveal-s').forEach(function(el){ro.observe(el);});
  var co=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;co.disconnect();document.querySelectorAll('[data-count]').forEach(function(el){var end=parseFloat(el.dataset.count),suf=el.dataset.suffix||'',pre=el.dataset.prefix||'',dec=parseInt(el.dataset.decimals||0),t0=performance.now(),dur=2000;function step(now){var p=Math.min((now-t0)/dur,1),ease=1-Math.pow(1-p,3),v=end*ease;el.textContent=pre+(dec>0?v.toFixed(dec):Math.floor(v))+suf;if(p<1)requestAnimationFrame(step);else el.textContent=pre+(dec>0?end.toFixed(dec):end)+suf;}requestAnimationFrame(step);});},{threshold:0.3});
  var sEl=document.querySelector('.stats-section');if(sEl)co.observe(sEl);
  // Tilt on service cards
  var reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!reduced){
    document.querySelectorAll('.svc-card').forEach(function(card){
      card.addEventListener('mousemove',function(e){
        var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        card.style.transform='perspective(900px) rotateX('+(-y*7)+'deg) rotateY('+(x*7)+'deg) translateY(-5px) scale(1.01)';
      });
      card.addEventListener('mouseleave',function(){card.style.transform='perspective(900px) rotateX(0) rotateY(0) translateY(0) scale(1)';});
    });
    // Parallax hero bg on scroll
    var heroBg=document.getElementById('heroBg');
    if(heroBg){
      window.addEventListener('scroll',function(){
        var s=window.scrollY;
        heroBg.style.transform='translateY('+(s*.32)+'px) scale(1.05)';
      },{passive:true});
    }
  }
})();
function toggleNav(){var m=document.getElementById('mobileMenu'),b=document.getElementById('hamBtn');if(m&&b){m.classList.toggle('open');b.classList.toggle('open');}}
document.querySelectorAll('#mobileMenu a').forEach(function(a){a.addEventListener('click',function(){var m=document.getElementById('mobileMenu'),b=document.getElementById('hamBtn');if(m)m.classList.remove('open');if(b)b.classList.remove('open');});});
<\/script></body></html>`;
}

// ── NAVBAR ────────────────────────────────────────────────────────────────────
function navbar(name, phone, accent, t, links) {
  const navLinks = links.map(l=>`<a href="#${l.toLowerCase().replace(/\s+/g,'-')}" style="color:${t.navLink};font-size:.83rem;font-weight:500;transition:color .2s" onmouseover="this.style.color='${accent}'" onmouseout="this.style.color='${t.navLink}'">${l}</a>`).join('');
  const mobLinks = links.map(l=>`<a href="#${l.toLowerCase().replace(/\s+/g,'-')}">${l}</a>`).join('');
  const callBtn = phone ? `<a href="tel:${phone}" style="display:inline-flex;align-items:center;gap:6px;background:${accent};color:#000;padding:8px 18px;border-radius:8px;font-weight:800;font-size:.82rem;transition:all .2s;white-space:nowrap" onmouseover="this.style.opacity='.85'" onmouseout="this.style.opacity='1'"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 012 1.18 2 2 0 014 1h3a2 2 0 012 1.72 17.2 17.2 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>Call Us</a>` : `<a href="#contact" style="background:${accent};color:#000;padding:8px 18px;border-radius:8px;font-weight:700;font-size:.82rem">Book Now</a>`;
  return `
<nav style="position:fixed;top:0;left:0;right:0;z-index:100;background:${t.navBg};backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);height:60px;display:flex;align-items:center;padding:0 5%;justify-content:space-between;border-bottom:1px solid ${t.navBorder}">
  <div style="font-weight:800;font-size:1.02rem;color:${t.text};letter-spacing:-.02em">${name}</div>
  <div class="nav-links">${navLinks}${callBtn}</div>
  <button class="ham-btn" id="hamBtn" onclick="toggleNav()" aria-label="Menu"><span></span><span></span><span></span></button>
</nav>
<div id="mobileMenu">
  ${mobLinks}
  ${phone ? `<a href="tel:${phone}" class="mob-cta-link">📞 Call Us — ${phone}</a>` : `<a href="#contact" class="mob-cta-link">Book Now</a>`}
</div>`;
}

// ── TRUST BAR ─────────────────────────────────────────────────────────────────
function trustBar(items, accent, t) {
  return `<div style="background:${t.trustBg};border-bottom:1px solid ${t.trustBorder};padding:14px 5%">
  <div style="max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;gap:20px;justify-content:center">
    ${items.map(i=>`<div style="display:flex;align-items:center;gap:7px;font-size:.78rem;font-weight:600;color:${t.trustText}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>${i}</div>`).join('')}
  </div>
</div>`;
}

// ── HERO SECTION (supports image OR video background) ─────────────────────────
function heroSection(niche, name, tagline, phone, accent, t, badge, h1Extra, photos) {
  const p = PHOTOS[niche];
  const bg = photos?.bg;
  const bgUrl = bg?.url || uImg(p.hero, 1600, 900);
  const bgType = bg?.type || 'image';
  const isCustom = !!bg;

  const mediaEl = bgType === 'video'
    ? `<video autoplay muted loop playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><source src="${bgUrl}"></video>`
    : `<img src="${bgUrl}" alt="${name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" ${isCustom?'':` onerror="this.onerror=null;this.style.display='none'"`}>`;

  return `<section id="home" style="min-height:100vh;position:relative;display:flex;align-items:center;padding:100px 5% 80px;overflow:hidden">
  <div id="heroBg" style="position:absolute;inset:0;background:${p.fallback};transform:scale(1.05)">
    ${mediaEl}
  </div>
  <div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(0,0,0,.88) 38%,rgba(0,0,0,.52) 72%,rgba(0,0,0,.3) 100%)"></div>
  <div style="position:absolute;bottom:0;left:0;right:0;height:200px;background:linear-gradient(to top,${t.bg},transparent)"></div>
  <!-- floating orbs -->
  <div class="hero-orb" style="position:absolute;width:480px;height:480px;border-radius:50%;
    background:radial-gradient(circle,${accent}18,transparent 70%);
    top:10%;right:-80px;pointer-events:none;filter:blur(60px);
    animation:orbFloat 9s ease-in-out infinite"></div>
  <div class="hero-orb" style="position:absolute;width:320px;height:320px;border-radius:50%;
    background:radial-gradient(circle,${accent}0e,transparent 70%);
    bottom:15%;left:-60px;pointer-events:none;filter:blur(50px);
    animation:orbFloat 11s ease-in-out 2s infinite reverse"></div>
  <div style="position:relative;z-index:1;max-width:1100px;margin:0 auto;width:100%;animation:heroIn .9s cubic-bezier(.22,1,.36,1) both">
    <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);
      border:1px solid rgba(255,255,255,.18);padding:6px 16px;border-radius:30px;margin-bottom:26px;
      backdrop-filter:blur(8px)">
      <div style="width:7px;height:7px;border-radius:50%;background:${accent};
        box-shadow:0 0 10px ${accent},0 0 20px ${accent}66"></div>
      <span style="font-size:.7rem;color:rgba(255,255,255,.85);letter-spacing:.1em;text-transform:uppercase;font-weight:700">${badge}</span>
    </div>
    <h1 style="font-size:clamp(2.6rem,6vw,5.4rem);font-weight:800;line-height:1.04;
      letter-spacing:-.04em;margin-bottom:22px;color:#fff">
      ${name}${h1Extra?`<br><span style="background:linear-gradient(135deg,${accent},${accent}bb);
      -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">${h1Extra}</span>`:''}
    </h1>
    <p style="font-size:clamp(.95rem,1.8vw,1.12rem);color:rgba(255,255,255,.62);max-width:520px;line-height:1.8;margin-bottom:44px">${tagline}</p>
    <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:44px">
      ${phone ? `<a href="tel:${phone}" class="mag-btn" style="display:inline-flex;align-items:center;gap:9px;background:${accent};color:#000;
        padding:15px 34px;border-radius:11px;font-weight:800;font-size:.95rem;
        box-shadow:0 8px 32px ${accent}55,0 2px 8px ${accent}33;transition:all .25s cubic-bezier(.34,1.56,.64,1);
        position:relative;overflow:hidden"
        onmouseover="this.style.transform='translateY(-3px) scale(1.03)';this.style.boxShadow='0 16px 40px ${accent}55'"
        onmouseout="this.style.transform='none';this.style.boxShadow='0 8px 32px ${accent}55'">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 012 1.18 2 2 0 014 1h3a2 2 0 012 1.72 17.2 17.2 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>Call Us Now</a>` : ''}
      <a href="#services" style="background:rgba(255,255,255,.08);color:#fff;padding:15px 32px;
        border-radius:11px;font-weight:600;font-size:.93rem;
        border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(8px);transition:all .22s"
        onmouseover="this.style.background='rgba(255,255,255,.16)';this.style.borderColor='rgba(255,255,255,.4)'"
        onmouseout="this.style.background='rgba(255,255,255,.08)';this.style.borderColor='rgba(255,255,255,.22)'">See Our Services</a>
    </div>
    ${phone?`<div style="display:flex;align-items:center;gap:9px;color:rgba(255,255,255,.5);font-size:.82rem">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 012 1.18 2 2 0 014 1h3a2 2 0 012 1.72 17.2 17.2 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
      Available 7 days a week · ${phone}</div>`:''}
  </div>
</section>`;
}

// ── SERVICES SECTION (with service photos) ────────────────────────────────────
function servicesSection(services, accent, t) {
  const cards = services.map((svc, i) => {
    const photoUrl = svc.photo ? uImg(svc.photo, 600, 400) : null;
    return `<div class="svc-card reveal d${(i%6)+1}">
      ${photoUrl ? `<div class="svc-photo"><img src="${photoUrl}" alt="${svc.title}" loading="lazy" onerror="this.parentElement.style.display='none'"></div>` : `<div style="height:8px;background:linear-gradient(90deg,${accent},${accent}66);border-radius:0"></div>`}
      <div class="svc-body">
        <div class="svc-title">${svc.title}</div>
        <div class="svc-desc">${svc.desc}</div>
        ${svc.price ? `<div class="svc-price">${svc.price}</div>` : ''}
      </div>
    </div>`;
  }).join('');
  return `<section id="services" style="padding:96px 5%;background:${t.s1}">
  <div style="max-width:1100px;margin:0 auto">
    <div class="reveal" style="text-align:center;margin-bottom:56px">
      <div style="color:${accent};font-size:.71rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin-bottom:12px">What We Offer</div>
      <h2 style="font-size:clamp(2rem,4vw,2.8rem);font-weight:800;letter-spacing:-.035em;color:${t.text}">Our Services</h2>
    </div>
    <div class="services-grid">${cards}</div>
  </div>
</section>`;
}

// ── GALLERY SECTION (unlimited photos + videos) ───────────────────────────────
function gallerySection(niche, accent, t, title, photos) {
  const p = PHOTOS[niche];
  const fb = p.fallback;
  const gallery = photos?.gallery || [];

  // Build items: use uploaded media first; otherwise fall back to 6 curated niche photos
  const items = gallery.length > 0 ? gallery
    : (p.gallery || []).map(id => ({ url: uImg(id, 900, 700), type: 'image', isFallback: true }));

  function renderItem(item) {
    const onerr = item.isFallback ? ` onerror="this.onerror=null;this.style.display='none';this.parentElement.style.background='${fb}'"` : '';
    if (item.type === 'video') {
      return `<div class="g-wrap"><video autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover"><source src="${item.url}"></video><div class="g-vid-badge">▶ Video</div><div class="g-overlay"></div></div>`;
    }
    return `<div class="g-wrap"><img src="${item.url}" alt="Gallery" loading="lazy"${onerr}><div class="g-overlay"></div></div>`;
  }

  // Build grid HTML
  let gridCss, cellsHtml = '';
  const n = items.length;
  if (n === 1) {
    gridCss = 'grid-template-columns:1fr;grid-template-rows:380px;';
    cellsHtml = `<div style="background:${fb};overflow:hidden;">${renderItem(items[0])}</div>`;
  } else if (n === 2) {
    gridCss = 'grid-template-columns:1fr 1fr;grid-template-rows:320px;';
    items.forEach(it => { cellsHtml += `<div style="background:${fb};overflow:hidden;">${renderItem(it)}</div>`; });
  } else if (n === 3) {
    gridCss = 'grid-template-columns:1fr 1fr;grid-template-rows:250px 250px;';
    items.forEach((it, i) => { cellsHtml += `<div style="background:${fb};overflow:hidden;${i===0?'grid-row:span 2;':''}">${renderItem(it)}</div>`; });
  } else {
    // 4+ photos: responsive auto grid
    gridCss = 'grid-template-columns:repeat(3,1fr);grid-auto-rows:220px;';
    items.forEach(it => { cellsHtml += `<div style="background:${fb};overflow:hidden;">${renderItem(it)}</div>`; });
  }

  return `<section id="gallery" style="padding:96px 5%;background:${t.galleryBg}">
  <div style="max-width:1100px;margin:0 auto">
    <div class="reveal" style="text-align:center;margin-bottom:48px">
      <div style="color:${accent};font-size:.71rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin-bottom:12px">Gallery</div>
      <h2 style="font-size:clamp(2rem,4vw,2.8rem);font-weight:800;letter-spacing:-.035em;color:${t.text}">${title}</h2>
    </div>
    <div class="reveal-s" style="display:grid;${gridCss}gap:12px;border-radius:20px;overflow:hidden">${cellsHtml}</div>
  </div>
</section>`;
}

// ── STATS SECTION ─────────────────────────────────────────────────────────────
function statsSection(stats, accent, t) {
  const items = stats.map(([num, label], i) => {
    const m = String(num).match(/^([^0-9]*)([0-9.]+)(.*)$/);
    const pre=m?m[1]:'', n=m?m[2]:'0', suf=m?m[3]:'', dec=n.includes('.')?n.split('.')[1].length:0;
    return `<div class="reveal d${i+1}"><div style="font-size:2.6rem;font-weight:800;letter-spacing:-.04em;color:${accent}" data-count="${n}" data-prefix="${pre}" data-suffix="${suf}" data-decimals="${dec}">${num}</div><div style="color:${t.textSub};font-size:.73rem;margin-top:6px;text-transform:uppercase;letter-spacing:.06em;font-weight:600">${label}</div></div>`;
  }).join('');
  return `<section class="stats-section" style="padding:64px 5%;background:${t.statBg};border-top:1px solid ${t.border};border-bottom:1px solid ${t.border}"><div style="max-width:1100px;margin:0 auto"><div class="stats-grid">${items}</div></div></section>`;
}

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────
function testimonialsSection(reviews, defaultReviews, accent, t) {
  const list = (reviews && reviews.length) ? reviews : defaultReviews;
  const isReal = !!(reviews && reviews.length);
  const isDark = (t.bg === '#080808' || t.bg === '#0f172a');
  const cards = list.map((r,i)=>`<div class="reveal d${i+1}" style="
    background:${isDark?'linear-gradient(135deg,rgba(255,255,255,.06) 0%,rgba(255,255,255,.02) 100%)':t.card};
    border:1px solid ${isDark?'rgba(255,255,255,.1)':t.border};border-radius:20px;padding:28px;
    ${isDark?`backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);`:''}
    transition:border-color .25s,box-shadow .25s"
    onmouseover="this.style.borderColor='${accent}55';this.style.boxShadow='0 12px 40px ${accent}12'"
    onmouseout="this.style.borderColor='${isDark?'rgba(255,255,255,.1)':t.border}';this.style.boxShadow='none'">
    <div style="margin-bottom:12px">${starsHtml(r.rating||5)}</div>
    <p style="color:${t.textSub};font-size:.88rem;line-height:1.8;margin-bottom:22px">"${r.text}"</p>
    <div style="display:flex;align-items:center;gap:12px;padding-top:18px;border-top:1px solid ${isDark?'rgba(255,255,255,.07)':t.border}">
      <div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,${accent},${accent}88);
        display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.88rem;color:#000;flex-shrink:0;
        box-shadow:0 4px 12px ${accent}44">${r.name[0].toUpperCase()}</div>
      <div>
        <div style="font-weight:700;font-size:.85rem;color:${t.text}">${r.name}</div>
        <div style="font-size:.72rem;color:${t.textMuted}">${r.date||'Recent'}</div>
      </div>
      ${isReal?`<svg style="margin-left:auto;flex-shrink:0" width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`:''}
    </div>
  </div>`).join('');
  return `<section id="reviews" style="padding:96px 5%;background:${t.s2}">
  <div style="max-width:1100px;margin:0 auto">
    <div class="reveal" style="text-align:center;margin-bottom:56px">
      <div style="color:${accent};font-size:.71rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin-bottom:12px">${isReal?'Google Reviews':'Client Reviews'}</div>
      <h2 style="font-size:clamp(2rem,4vw,2.8rem);font-weight:800;letter-spacing:-.035em;color:${t.text}">Real Reviews. Real Results.</h2>
    </div>
    <div class="reviews-grid">${cards}</div>
  </div>
</section>`;
}

// ── MAP SECTION ───────────────────────────────────────────────────────────────
function mapSection(mapUrl, accent, t) {
  if (!mapUrl) return '';
  const embedUrl = mapsToEmbed(mapUrl);
  if (!embedUrl) return '';
  return `<section id="map" style="padding:96px 5%;background:${t.s1}">
  <div style="max-width:1100px;margin:0 auto">
    <div class="reveal" style="text-align:center;margin-bottom:48px">
      <div style="color:${accent};font-size:.71rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin-bottom:12px">Find Us</div>
      <h2 style="font-size:clamp(2rem,4vw,2.8rem);font-weight:800;letter-spacing:-.035em;color:${t.text}">Our Location</h2>
      <p style="color:${t.textMuted};font-size:.92rem;margin-top:12px">Visit us — we'd love to see you in person.</p>
    </div>
    <div class="reveal-s" style="border-radius:20px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,.25);border:1px solid ${t.border}">
      <iframe src="${embedUrl}" width="100%" height="420" style="border:0;display:block" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Our Location on Google Maps"></iframe>
    </div>
  </div>
</section>`;
}

// ── CTA BANNER ────────────────────────────────────────────────────────────────
function ctaBanner(name, phone, accent, t, bgPhoto) {
  const hasBg = bgPhoto;
  return `<section style="padding:100px 5%;position:relative;overflow:hidden;${hasBg?`background-image:url(${bgPhoto});background-size:cover;background-position:center;`:''}">
  ${hasBg
    ?`<div style="position:absolute;inset:0;background:rgba(0,0,0,.74)"></div>`
    :`<div style="position:absolute;inset:0;background:linear-gradient(135deg,${accent}22,${accent}06,${accent}18);background-size:400% 400%;animation:gradShift 8s ease infinite"></div>
      <div style="position:absolute;inset:0;border-top:1px solid ${accent}35;border-bottom:1px solid ${accent}35"></div>
      <div style="position:absolute;top:-120px;right:-80px;width:500px;height:500px;border-radius:50%;
        background:radial-gradient(circle,${accent}18,transparent 65%);pointer-events:none;filter:blur(60px)"></div>`}
  <div style="position:relative;z-index:1;max-width:680px;margin:0 auto;text-align:center">
    <div class="reveal">
      <div style="color:${hasBg?'rgba(255,255,255,.7)':accent};font-size:.71rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin-bottom:14px">Ready to Get Started?</div>
      <h2 style="font-size:clamp(2rem,4.5vw,3.2rem);font-weight:800;letter-spacing:-.04em;color:${hasBg?'#fff':t.text};margin-bottom:14px">Let's Work Together</h2>
      <p style="color:${hasBg?'rgba(255,255,255,.62)':t.textMuted};font-size:1rem;margin-bottom:40px;line-height:1.75">Contact <strong style="color:${hasBg?'#fff':t.text}">${name}</strong> today — fast, free quote guaranteed.</p>
      ${phone?`<a href="tel:${phone}" style="display:inline-flex;align-items:center;gap:11px;background:${accent};color:#000;
        padding:18px 52px;border-radius:13px;font-weight:800;font-size:1.08rem;
        box-shadow:0 12px 40px ${accent}55,0 4px 12px ${accent}33;
        transition:all .28s cubic-bezier(.34,1.56,.64,1)"
        onmouseover="this.style.transform='translateY(-4px) scale(1.04)';this.style.boxShadow='0 20px 55px ${accent}60'"
        onmouseout="this.style.transform='none';this.style.boxShadow='0 12px 40px ${accent}55'">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 012 1.18 2 2 0 014 1h3a2 2 0 012 1.72 17.2 17.2 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
        Call Us — ${phone}</a>`
      :`<a href="#contact" style="display:inline-flex;align-items:center;gap:11px;background:${accent};color:#000;
        padding:18px 52px;border-radius:13px;font-weight:800;font-size:1.05rem;
        box-shadow:0 12px 40px ${accent}55;transition:all .28s cubic-bezier(.34,1.56,.64,1)"
        onmouseover="this.style.transform='translateY(-4px)'"
        onmouseout="this.style.transform='none'">Book a Free Consultation</a>`}
    </div>
  </div>
</section>`;
}

// ── CONTACT SECTION ───────────────────────────────────────────────────────────
function contactSection(phone, address, email, accent, t) {
  const safeEmail = (email||'').replace(/'/g,"\\'");
  const infoCards = [
    phone && `<a href="tel:${phone}" style="display:flex;align-items:center;gap:14px;background:${t.card};border:1px solid ${t.border};border-radius:14px;padding:18px 20px;transition:border-color .2s" onmouseover="this.style.borderColor='${accent}50'" onmouseout="this.style.borderColor='${t.border}'"><div style="width:44px;height:44px;border-radius:12px;background:${accent}18;border:1px solid ${accent}30;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 012 1.18 2 2 0 014 1h3a2 2 0 012 1.72 17.2 17.2 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg></div><div><div style="font-size:.66rem;text-transform:uppercase;letter-spacing:.07em;color:${t.textMuted};font-weight:600;margin-bottom:3px">Call Us</div><div style="font-weight:700;color:${t.text};font-size:.98rem">${phone}</div></div></a>`,
    address && `<div style="display:flex;align-items:center;gap:14px;background:${t.card};border:1px solid ${t.border};border-radius:14px;padding:18px 20px"><div style="width:44px;height:44px;border-radius:12px;background:${accent}18;border:1px solid ${accent}30;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div><div><div style="font-size:.66rem;text-transform:uppercase;letter-spacing:.07em;color:${t.textMuted};font-weight:600;margin-bottom:3px">Location</div><div style="color:${t.text};font-size:.9rem;line-height:1.4">${address}</div></div></div>`,
    email && `<a href="mailto:${email}" style="display:flex;align-items:center;gap:14px;background:${t.card};border:1px solid ${t.border};border-radius:14px;padding:18px 20px;transition:border-color .2s" onmouseover="this.style.borderColor='${accent}50'" onmouseout="this.style.borderColor='${t.border}'"><div style="width:44px;height:44px;border-radius:12px;background:${accent}18;border:1px solid ${accent}30;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div><div><div style="font-size:.66rem;text-transform:uppercase;letter-spacing:.07em;color:${t.textMuted};font-weight:600;margin-bottom:3px">Email</div><div style="color:${accent};font-weight:700;font-size:.9rem">${email}</div></div></a>`,
  ].filter(Boolean).join('');

  const formHtml = email ? `<div class="reveal d2">
    <div style="font-weight:700;font-size:1.05rem;color:${t.text};margin-bottom:6px">Send a Message</div>
    <div style="color:${t.textMuted};font-size:.84rem;margin-bottom:24px">We reply within 1 business day.</div>
    <form id="cForm" onsubmit="submitCF(event)" style="display:flex;flex-direction:column;gap:12px">
      <input class="cf-input" id="cf_n" type="text" placeholder="Your Name *" required>
      <input class="cf-input" id="cf_p" type="tel" placeholder="Phone Number">
      <textarea class="cf-input" id="cf_m" placeholder="How can we help you? *" required></textarea>
      <button type="submit" class="cf-btn">Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>
    </form>
    <div class="cf-success" id="cf_ok"><div style="font-size:1.6rem;margin-bottom:8px">✓</div><div style="font-weight:700;color:${t.text}">Message sent!</div><div style="color:${t.textMuted};font-size:.84rem;margin-top:4px">We'll be in touch shortly.</div></div>
  </div>
  <script>function submitCF(e){e.preventDefault();var n=document.getElementById('cf_n').value,p=document.getElementById('cf_p').value,m=document.getElementById('cf_m').value;window.location.href='mailto:${safeEmail}?subject='+encodeURIComponent('Inquiry from '+n)+'&body='+encodeURIComponent('Name: '+n+'\\nPhone: '+p+'\\n\\nMessage:\\n'+m);document.getElementById('cForm').style.display='none';document.getElementById('cf_ok').style.display='block';}<\/script>` : '';

  return `<section id="contact" style="padding:96px 5%;background:${t.s1}"><div style="max-width:1100px;margin:0 auto"><div class="reveal" style="text-align:center;margin-bottom:56px"><div style="color:${accent};font-size:.71rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin-bottom:12px">Contact Us</div><h2 style="font-size:clamp(2rem,4vw,2.8rem);font-weight:800;letter-spacing:-.035em;color:${t.text}">Get in Touch</h2></div><div class="contact-grid"><div class="reveal d1"><div style="font-weight:700;font-size:1.05rem;color:${t.text};margin-bottom:6px">Contact Info</div><div style="color:${t.textMuted};font-size:.84rem;margin-bottom:24px">Reach out anytime — we'd love to hear from you.</div><div style="display:flex;flex-direction:column;gap:12px">${infoCards}</div></div>${formHtml}</div></div></section>`;
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function footerSection(name, phone, address, email, hours, accent, t) {
  const hoursHtml = (hours||'Mon–Fri: 9am – 7pm\nSat: 9am – 5pm\nSun: By Appointment').split('\n').map(l=>`<div>${l}</div>`).join('');
  return `<footer style="background:${t.footerBg};padding:60px 5% 28px;border-top:1px solid ${t.footerBorder}"><div style="max-width:1100px;margin:0 auto"><div class="footer-grid"><div><div style="font-weight:800;font-size:1.1rem;color:#fff;margin-bottom:10px">${name}</div><div style="color:${t.footerText};font-size:.81rem;line-height:1.75;max-width:210px">Professional service built on quality, trust, and results.</div>${phone?`<a href="tel:${phone}" style="display:inline-flex;align-items:center;gap:7px;margin-top:18px;background:${accent}18;border:1px solid ${accent}30;color:${accent};padding:9px 16px;border-radius:8px;font-weight:700;font-size:.82rem"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 012 1.18 2 2 0 014 1h3a2 2 0 012 1.72 17.2 17.2 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>Call Us</a>`:''}</div><div><div style="font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:${t.footerText};margin-bottom:14px;font-weight:700">Contact</div>${phone?`<div style="color:${t.footerText};font-size:.82rem;margin-bottom:7px">${phone}</div>`:''} ${email?`<div style="color:${accent};font-size:.82rem">${email}</div>`:''}</div><div><div style="font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:${t.footerText};margin-bottom:14px;font-weight:700">Location</div>${address?`<div style="color:${t.footerText};font-size:.82rem;line-height:1.7">${address}</div>`:''}</div><div><div style="font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:${t.footerText};margin-bottom:14px;font-weight:700">Hours</div><div style="color:${t.footerText};font-size:.82rem;line-height:1.9">${hoursHtml}</div></div></div><div style="padding-top:24px;border-top:1px solid ${t.footerBorder};display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div style="color:${t.footerText};font-size:.73rem;opacity:.55">&copy; ${new Date().getFullYear()} ${name}. All rights reserved.</div><div style="color:${t.footerText};font-size:.7rem;opacity:.35">Built with ShahAI</div></div></div></footer>`;
}

// ── TEMPLATE FACTORY ──────────────────────────────────────────────────────────
function makeTemplate(nicheId) {
  return function({name, tagline, phone, address, email, hours, accent, theme, reviews, mapUrl, services, photos}) {
    const t = THEME_DEFS[theme||'dark'];
    const c = NICHE_CONFS[nicheId];
    const tag = tagline || 'Professional service you can trust.';
    const svcList = (services && services.length) ? services : (window.NICHE_SERVICES[nicheId] || []);
    const body = [
      navbar(name, phone, accent, t, ['Services','Gallery','Reviews','Contact']),
      heroSection(nicheId, name, tag, phone, accent, t, c.badge, c.h1Extra, photos),
      trustBar(c.trust, accent, t),
      servicesSection(svcList, accent, t),
      gallerySection(nicheId, accent, t, c.galleryTitle, photos),
      statsSection(c.stats, accent, t),
      testimonialsSection(reviews, c.reviews, accent, t),
      mapUrl ? mapSection(mapUrl, accent, t) : '',
      ctaBanner(name, phone, accent, t, photos?.bg?.url),
      contactSection(phone, address, email, accent, t),
      footerSection(name, phone, address, email, hours, accent, t),
    ].join('\n');
    return baseHTML(name, accent, theme||'dark', body);
  };
}

// ── REGISTER ALL 10 TEMPLATES ─────────────────────────────────────────────────
['barber','autorepair','plumber','electrician','cleaning','landscaping','nailsalon','foodtruck','tattoo','handyman']
  .forEach(id => { window.TEMPLATES[id] = makeTemplate(id); });
