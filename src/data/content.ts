/* ------------------------------------------------------------------
   SOLARA — Solar • Power • Innovation
   Academic Business Concept — BSHM – 4D Business Finance Project
   Occidental Mindoro State University (OMSU), San Jose, Occ. Mindoro
   All prices and figures come from the SOLARA Business Plan
   (Q4 2026 benchmarks, PHP). No real transactions or personal data.
   ------------------------------------------------------------------ */

/* Verified Unsplash solar photography (checked live before use). */
export const PHOTOS = {
  heroFarm:
    'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=80',
  heroField:
    'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=2000&q=80',
  farmRows:
    'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1600&q=80',
  farmGreen:
    'https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?auto=format&fit=crop&w=1600&q=80',
  farmAngle:
    'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1600&q=80',
  office:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
  rooftopAngle:
    'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1600&q=80',
  rooftopSky:
    'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1600&q=80',
  poolHouse:
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  nightHouse:
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=2000&q=80',
  circuitBoard:
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
  livingRoom:
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  electrician:
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
  electricianPortrait:
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
  whiteHouse:
    'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80',
  luxHouse:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
} as const

/* ------------------------------------------------------------------
   ACADEMIC PROJECT IDENTITY
   ------------------------------------------------------------------ */
export const ACADEMIC = {
  badge: 'Academic Business Concept — BSHM – 4D Business Finance Project',
  school: 'Occidental Mindoro State University (OMSU)',
  unit: 'School of Hospitality Management (BSHM – 4D)',
  instructor: 'Ms. Rocel C. Domingo',
  submitted: 'December 11, 2026',
  area: 'San Jose, Occidental Mindoro',
  expansion: 'phased expansion to Magsaysay, Rizal, Sablayan & Mamburao',
  proponents: [
    'Kate M. Manalansang',
    'Britney Heart R. Vicente',
    'Lee Hyacinth C. Torda',
    'Cynthia Lyn P. Magbudhi',
    'John Peter A. Serra',
  ],
  notice:
    'This website is prepared for an academic Business Finance project at Occidental Mindoro State University (OMSU). No real payments, live financial transactions, or actual customer or personal data collection are conducted.',
} as const

export const BRAND = {
  name: 'SOLARA',
  tagline: 'Solar • Power • Innovation',
  headline:
    'Reliable Hybrid Solar & Battery Storage for Homes, Farms & Businesses in San Jose',
  subheadline:
    'Turn sunlight into dependable day-and-night electricity. SOLARA supplies, installs, and maintains Tier-1 solar PV systems, smart hybrid inverters, and LiFePO4 battery storage, helping households, farms, and local enterprises reduce electricity expenses and stay powered through grid interruptions.',
  intro:
    'SOLARA is a renewable energy enterprise dedicated to providing residential, agricultural, and commercial clients in San Jose, Occidental Mindoro with a reliable, cost-effective, and eco-friendly source of electricity. Rather than incurring heavy manufacturing overhead, SOLARA establishes strategic alliances with established, DOE-accredited Tier-1 solar equipment suppliers in the Philippines to serve as a trusted local distributor, turnkey installer, and preventative maintenance provider.',
} as const

/* ------------------------------------------------------------------
   TURNKEY PACKAGES & SERVICES  (Business Plan Sec. V, XI.F, App. B)
   ------------------------------------------------------------------ */
export interface Pkg {
  code: string
  name: string
  size: string
  price: string
  priceNum: number
  img: string
  imgAlt: string
  scope: string
  benefit: string
  bom: string[]
  target: string
  benefits: string[]
}

export const PACKAGES: Pkg[] = [
  {
    code: 'PKG-RES5',
    name: 'Residential Hybrid',
    size: '5kW Solar PV + 5kWh LiFePO4 BESS',
    price: '₱225,000',
    priceNum: 225000,
    img: PHOTOS.whiteHouse,
    imgAlt: 'A residential home with a rooftop solar array',
    scope: '5kW Solar PV + 5kWh LiFePO4 BESS',
    benefit: 'Lower monthly bills & backup power for essential household appliances',
    bom: [
      '10 × 550W Tier-1 PV panels',
      '1 × 5kW hybrid inverter',
      '1 × 5kWh LiFePO4 wall battery',
      'Rails, breakers, DC cables + labor & overhead',
    ],
    target: 'Homeowners',
    benefits: [
      'Cuts monthly electricity bills',
      'Powers essential appliances during outages',
      '~3.2–4.1 yr estimated payback',
    ],
  },
  {
    code: 'PKG-AGR8',
    name: 'Agricultural Farm/Pump',
    size: '8kW Solar PV + 10kWh LiFePO4 BESS',
    price: '₱360,000',
    priceNum: 360000,
    img: PHOTOS.farmGreen,
    imgAlt: 'Solar arrays over agricultural land',
    scope: '8kW Solar PV + 10kWh LiFePO4 BESS',
    benefit: 'Dependable power for irrigation, water pumping, milling & cold storage',
    bom: [
      '15 × 550W Tier-1 PV panels',
      '1 × 8kW hybrid/pump inverter',
      '2 × 5kWh LiFePO4 batteries',
      'Heavy mounting, surge arresters + labor & overhead',
    ],
    target: 'Farms & agribusinesses',
    benefits: [
      'Supports irrigation, water pumping, milling & cold storage',
      'Lower power and diesel costs',
      'Surge-protected heavy mounting',
    ],
  },
  {
    code: 'PKG-COM15',
    name: 'Commercial Hybrid',
    size: '15kW Solar PV + 15kWh LiFePO4 BESS',
    price: '₱620,000',
    priceNum: 620000,
    img: PHOTOS.rooftopAngle,
    imgAlt: 'A commercial rooftop solar installation',
    scope: '15kW Solar PV + 15kWh LiFePO4 BESS',
    benefit: 'Continuous power for restaurants, hotels, resorts, retail & offices',
    bom: [
      '28 × 550W Tier-1 PV panels',
      '1 × 15kW commercial hybrid inverter',
      '15kWh LiFePO4 rack battery',
      'AC/DC combiner & grounding + labor & overhead',
    ],
    target: 'Restaurants, resorts, hotels, supermarkets & offices',
    benefits: [
      'Prevents operational downtime',
      'Protects sensitive equipment',
      'Sized to daytime business load',
    ],
  },
]

export const MAINTENANCE: Pkg = {
  code: 'SVC-MNT',
  name: 'Preventative Maintenance',
  size: 'Deionized PV wash, thermal & IV-curve check',
  price: '₱7,500',
  priceNum: 7500,
  img: PHOTOS.electrician,
  imgAlt: 'A technician servicing a solar installation',
  scope: 'Deionized PV wash, thermal & IV-curve diagnostics + 2-tech service dispatch & fuel',
  benefit: 'Peak output, diagnostics & warranty protection across all seasons',
  bom: [
    'Deionized PV wash solution',
    'MC4 connectors, fuses',
    'Thermal & IV-curve diagnostics',
    '2-technician service dispatch & fuel',
  ],
  target: 'All system owners',
  benefits: [
    'Restores solar output',
    'Identifies faults early',
    'Safeguards 10–25 yr equipment warranties',
  ],
}

export interface CoreItem {
  type: 'Product' | 'Service'
  name: string
  desc: string
}

export const CORE_ITEMS: CoreItem[] = [
  {
    type: 'Product',
    name: 'Solar Panel Systems',
    desc: 'High-efficiency Tier-1 monocrystalline solar PV modules (e.g., 550W panels) tailored for homes, farms, and commercial buildings.',
  },
  {
    type: 'Product',
    name: 'Hybrid Inverters',
    desc: 'Smart power management units that regulate electricity flow seamlessly among solar arrays, battery banks, and the local utility grid.',
  },
  {
    type: 'Product',
    name: 'Battery Energy Storage (BESS)',
    desc: 'High-capacity LiFePO4 battery systems that store surplus daytime solar energy for nighttime operation and blackout protection.',
  },
  {
    type: 'Service',
    name: 'Solar Consultation',
    desc: 'Personalized energy bill and load assessments recommending optimal system packages and projected electricity savings.',
  },
  {
    type: 'Service',
    name: 'Site Inspection',
    desc: 'On-site structural, roof/shading, and electrical load evaluations to ensure safe, accurate system design.',
  },
  {
    type: 'Service',
    name: 'Solar Installation',
    desc: 'Turnkey mounting, wiring, safety testing, and system commissioning performed by trained local technicians.',
  },
  {
    type: 'Service',
    name: 'Maintenance & Monitoring',
    desc: 'Scheduled cleaning, diagnostics, repairs, and performance tracking to keep systems running at peak output.',
  },
]

/* ------------------------------------------------------------------
   NAVIGATION
   ------------------------------------------------------------------ */
export const NAV_LINKS: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Packages', to: '/packages' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Team', to: '/team' },
  { label: 'Promotions', to: '/promotions' },
  { label: 'Features', to: '/features' },
  { label: 'Contact', to: '/contact' },
]

/* ------------------------------------------------------------------
   ABOUT — STORY, VISION, MISSION, VALUES, GOALS, USP
   ------------------------------------------------------------------ */
export const STORY = {
  grid: 'San Jose, Occidental Mindoro experiences frequent power interruptions, unstable voltage, and high electricity rates (benchmarked against OMECO residential and commercial tariffs of roughly ₱13.50–₱15.20/kWh in the financial plan). These grid challenges disrupt daily family routines, stall agricultural water pumping and post-harvest operations, and force local businesses to absorb downtime losses and costly diesel generator fuel expenses.',
  bridge:
    'SOLARA was created to bridge this gap by bringing distributed solar generation, hybrid power management, and lithium battery storage directly to San Jose, paired with transparent consultations, local technical installation, and ongoing maintenance.',
}

export const VISION =
  'To become the most trusted provider of affordable, reliable, and sustainable solar energy solutions in San Jose, Occidental Mindoro.'

export const MISSION =
  'To deliver high-quality solar energy products and professional installation services that empower households, farms, and businesses to achieve energy independence, lower electricity expenses, and protect the environment.'

export const VALUES = [
  {
    title: 'Safety & Engineering Integrity',
    text: 'Code-compliant wiring, wind-rated mounting hardware (up to 240 km/h for typhoon-prone conditions), TESDA-certified PV installation practices, and Production Officer quality assurance.',
  },
  {
    title: 'Customer Trust & Clarity',
    text: 'Honest, no-obligation energy assessments, transparent package pricing, and realistic payback expectations (~3.2 to 4.1 years).',
  },
  {
    title: 'Accountable After-Sales Care',
    text: 'Local inventory availability, diagnostic troubleshooting, and scheduled preventative maintenance.',
  },
  {
    title: 'Sustainability & Community Impact',
    text: 'Reducing reliance on fossil-fuel power and diesel generators, lowering carbon emissions, and supporting local employment in Occidental Mindoro.',
  },
]

export const GOALS = [
  {
    title: 'Affordable Quality Systems',
    text: 'Provide reliable, well-engineered solar systems to residential, agricultural, and commercial clients in San Jose.',
  },
  {
    title: 'Bill Reduction & Backup Security',
    text: 'Help households and businesses lower monthly electricity bills and maintain power during outages via battery storage.',
  },
  {
    title: 'Trusted Supply & Service',
    text: 'Maintain Tier-1 supplier partnerships and deliver proper installation, maintenance, and after-sales support.',
  },
  {
    title: 'Awareness & Local Growth',
    text: 'Promote renewable energy adoption while creating local technical, sales, and support opportunities.',
  },
]

export const USP = [
  {
    title: 'Lean Tier-1 Partnership Model',
    text: 'Avoids high capital expenditure in manufacturing by partnering with established Tier-1 solar brands in the Philippines while holding local inventory in San Jose for faster turnaround.',
  },
  {
    title: 'Complete End-to-End Local Workflow',
    text: 'Handles client inquiry, site and load assessment, custom proposal, procurement, installation and testing, and ongoing maintenance under one local team.',
  },
  {
    title: 'Tailored to Occidental Mindoro Conditions',
    text: 'Combines hybrid inverter + LiFePO4 battery backup for brownout resilience, zero-export hybrid options while awaiting net-metering, and typhoon-rated structural mounting.',
  },
]

/* Plan-based figures (Q4 2026 benchmarks) — nothing invented. */
export const PLAN_STATS = [
  { num: '112', suffix: ' sq.m', label: 'Proposed facility floor area', count: true },
  { num: '240', suffix: ' km/h', label: 'Wind-rated mounting hardware', count: true },
  { num: '3.2–4.1', suffix: ' yrs', label: 'Estimated system payback', count: false },
  { num: '10–25', suffix: ' yrs', label: 'Equipment warranty coverage', count: false },
]

/* ------------------------------------------------------------------
   ESTABLISHMENT & FACILITIES (112 sq.m proposed facility, Figure A-1)
   ------------------------------------------------------------------ */
export const FACILITY = {
  total: '112 sq.m',
  lease: '₱25,000 / month lease',
  location: 'San Jose National Highway commercial frontage (proposed academic concept layout)',
  fleet: 'Service utility van/pickup, crimpers, clamp meters, solar testers, PPE harnesses, and insulated tools',
}

export const FACILITY_ZONES = [
  {
    zone: 'Solar Showroom & Demo Area',
    size: 21.0,
    sizeLabel: '21.0 sq.m',
    role: 'Street-facing entrance display featuring a live 5kW hybrid inverter, PV panels, and LiFePO4 battery demo unit.',
  },
  {
    zone: 'Client Consultation Lounge',
    size: 17.0,
    sizeLabel: '17.0 sq.m',
    role: 'Dedicated desk for reviewing electricity bills, load profiles, system quotations, and hardware sample kits.',
  },
  {
    zone: 'Admin & Finance Office',
    size: 18.0,
    sizeLabel: '18.0 sq.m',
    role: 'Workstations for executive, admin, finance, and sales coordination, procurement records, and compliance files.',
  },
  {
    zone: 'Secure Solar Inventory Warehouse',
    size: 33.0,
    sizeLabel: '33.0 sq.m',
    role: 'Racked storage for Tier-1 PV modules, hybrid inverters, lithium batteries, and mounting rails.',
  },
  {
    zone: 'Tech Workbench & QA',
    size: 14.0,
    sizeLabel: '14.0 sq.m',
    role: 'Pre-installation testing, cable crimping, tool calibration, and safety/quality assurance checks.',
  },
  {
    zone: 'Loading Bay & Restroom',
    size: 9.0,
    sizeLabel: '9.0 sq.m',
    role: 'Service vehicle loading access and staff/visitor utilities.',
  },
  {
    zone: 'Field Fleet & Testing Gear',
    size: 0,
    sizeLabel: 'Van + tools',
    role: 'Service utility van/pickup, crimpers, clamp meters, solar testers, PPE harnesses, and insulated tools.',
  },
]

/* ------------------------------------------------------------------
   EXECUTIVE TEAM (BSHM – 4D officers, photos pending written consent)
   ------------------------------------------------------------------ */
export interface Executive {
  name: string
  role: string
  initials: string
  focus: string
}

export const EXECUTIVES: Executive[] = [
  {
    name: 'Kate M. Manalansang',
    role: 'Chief Executive Officer (CEO)',
    initials: 'KM',
    focus: 'Leads overall business strategy, Tier-1 supplier partnerships, company growth, and executive decision-making.',
  },
  {
    name: 'Britney Heart R. Vicente',
    role: 'Chief Operating Officer (COO)',
    initials: 'BV',
    focus: 'Oversees daily business operations, the six-step client operational workflow, scheduling, and cross-departmental coordination.',
  },
  {
    name: 'John Peter A. Serra',
    role: 'Finance Officer',
    initials: 'JS',
    focus: 'Manages financial planning, budgeting, accounting, procurement records, working capital controls, and regulatory compliance.',
  },
  {
    name: 'Cynthia Lyn P. Magbudhi',
    role: 'Sales and Marketing Officer',
    initials: 'CM',
    focus: 'Directs digital campaigns (social media & community outreach), client consultations, quotations, and local partnerships.',
  },
  {
    name: 'Lee Hyacinth C. Torda',
    role: 'Production Officer',
    initials: 'LT',
    focus: 'Supervises technical site/load assessments, equipment handling & BOM specs, installations, safety, and quality assurance.',
  },
]

/* ------------------------------------------------------------------
   PROMOTIONS (Business Plan Sec. VIII + XI.G — simulated campaigns)
   ------------------------------------------------------------------ */
export interface Promo {
  slug: string
  title: string
  audience: string
  detail: string
  img: string
  cta: string
  to: string
}

export const PROMOS: Promo[] = [
  {
    slug: 'free-assessment',
    title: 'Free Bill & Load Assessment',
    audience: 'Residential, Agri & Commercial',
    detail:
      'No-obligation review of monthly kWh bills, appliance/pump loads, and roof/shading conditions with clear sizing and payback estimates.',
    img: PHOTOS.office,
    cta: 'Start the Assessment',
    to: '/quote',
  },
  {
    slug: 'summer-readiness',
    title: 'Summer Brownout & Peak Readiness',
    audience: 'San Jose Households & Shops',
    detail:
      'Highlights hybrid inverter + LiFePO4 battery storage ahead of high-heat, high-outage months (March–May) and holiday peak demand.',
    img: PHOTOS.nightHouse,
    cta: 'Compare Packages',
    to: '/packages',
  },
  {
    slug: 'agri-spotlight',
    title: 'Agri Irrigation & Cold-Chain Spotlight',
    audience: 'Farmers & Agribusinesses',
    detail:
      'Features PKG-AGR8 (8kW / 10kWh at ₱360,000) for water pumping, irrigation, milling, and cold storage with surge protection.',
    img: PHOTOS.farmRows,
    cta: 'View PKG-AGR8',
    to: '/packages/PKG-AGR8',
  },
  {
    slug: 'care-referral',
    title: 'Care, Warranty & Referral Program',
    audience: 'Existing Clients & Local Partners',
    detail:
      'Promotes SVC-MNT (₱7,500) preventative servicing and referral outreach through satisfied clients, contractors, and local cooperatives.',
    img: PHOTOS.electrician,
    cta: 'See Maintenance Service',
    to: '/packages/SVC-MNT',
  },
]

/* ------------------------------------------------------------------
   CONTACT (all simulated — Section 7 privacy guardrails)
   ------------------------------------------------------------------ */
export const CONTACT_INFO: { label: string; value: string; href?: string }[] = [
  {
    label: 'Primary Service Area',
    value: 'San Jose, Occidental Mindoro (phased expansion to Magsaysay & Rizal; future hubs in Sablayan & Mamburao)',
  },
  {
    label: 'Proposed Location (Concept)',
    value: 'National Highway Commercial Frontage, San Jose, Occidental Mindoro (Simulated academic location)',
  },
  {
    label: 'Operating Hours',
    value: 'Monday – Saturday, 8:00 AM – 5:00 PM (26 operating days/month per Business Plan baseline)',
  },
  {
    label: 'Simulated Email',
    value: 'hello.solara.academic@example.com',
    href: 'mailto:hello.solara.academic@example.com',
  },
  {
    label: 'Simulated Hotline',
    value: '(043) 000-0123 — simulated placeholder, not a personal contact number',
  },
  {
    label: 'Simulated Social Media',
    value: '@SOLARASanJose.Concept — simulated academic campaign handle',
  },
]

export const SEGMENTS = [
  'Residential Homeowner',
  'Agricultural / Farm',
  'Commercial Business',
] as const

export const INTEREST_OPTIONS = [
  'PKG-RES5 (₱225,000)',
  'PKG-AGR8 (₱360,000)',
  'PKG-COM15 (₱620,000)',
  'SVC-MNT (₱7,500)',
  'Free Load Assessment',
] as const

/* ------------------------------------------------------------------
   FEATURES — ESTIMATOR, BOOKING, GALLERY, FAQ (all simulated)
   ------------------------------------------------------------------ */
export const PAYBACK = { min: 3.2, max: 4.1 }

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: 'Does the system still power the building during a brownout?',
    a: 'Yes, for essential loads. The hybrid inverter pairs with the LiFePO4 battery bank, so stored daytime solar keeps essentials running through grid interruptions.',
  },
  {
    q: 'What happens while net-metering is not yet available?',
    a: 'SOLARA specifies zero-export hybrid options, so the system powers your own loads first and does not push power to the grid while awaiting net-metering approval.',
  },
  {
    q: 'Can the mounting survive typhoons?',
    a: 'Installations use code-compliant, wind-rated mounting hardware tested up to 240 km/h, suited to typhoon-prone Occidental Mindoro.',
  },
  {
    q: 'Is this website selling anything?',
    a: 'No. This is an academic business concept prepared for a Business Finance project at OMSU (BSHM – 4D). There are no real payments, transactions, or personal data collection on this site.',
  },
]

/**
 * Business Plan figures in public\images — wired via PlanFigure.
 * `file` is extensionless: PlanFigure tries .png → .jpg → .webp → .svg, so a
 * real .png saved by the user always wins over the drawn .svg placeholder.
 */
export interface PlanVisual {
  file: string
  caption: string
  kind: 'Logo' | 'Mockup' | 'Plan' | 'Chart'
}

export const PLAN_VISUALS: PlanVisual[] = [
  { file: 'logo', caption: 'Official SOLARA logo — "Solar • Power • Innovation"', kind: 'Logo' },
  { file: 'hero-banner', caption: 'Proposed hero banner visual mockup (academic concept)', kind: 'Mockup' },
  { file: 'packages-overview', caption: 'Turnkey solar packages & maintenance service overview mockup', kind: 'Mockup' },
  { file: 'floorplan', caption: 'Proposed 112 sq.m showroom, consultation lounge, admin office & warehouse floor plan (Figure A-1)', kind: 'Plan' },
  { file: 'orgchart', caption: 'SOLARA organizational chart (Business Plan Section X)', kind: 'Plan' },
  { file: 'promo-banner', caption: 'Sample promotional campaign banner mockup (simulated academic concept)', kind: 'Mockup' },
  { file: 'revenue-chart', caption: 'Year 1 monthly revenue & gross profit trajectory (Business Plan Section XI.G)', kind: 'Chart' },
]

/** Booking slots: Mon–Sat, 8:00 AM – 5:00 PM baseline. */
export const BOOKING_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM',
] as const
