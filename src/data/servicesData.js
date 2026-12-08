export const SERVICE_CATEGORIES = [
  'All',
  'Architecture & Remodel',
  'Smart Home & Solar',
  'Interior Styling',
  'Preventive Care',
]

export const SERVICES = [
  {
    id: 'kitchen-atelier',
    title: 'Architectural Kitchen Remodel',
    category: 'Architecture & Remodel',
    badge: 'Most Requested',
    basePrice: 14500,
    unitLabel: 'turnkey base scope',
    durationWeeks: 6,
    rating: 4.9,
    reviews: 128,
    warranty: '10-Year Structural Warranty',
    summary:
      'Full spatial reconfiguration, custom millwork, stone fabrication, and concealed appliance integration.',
    deliverables: [
      '3D spatial layout & lighting elevation',
      'Custom rift-cut oak or matte lacquer cabinetry',
      'Licensed plumbing, electrical & ventilation reroute',
    ],
  },
  {
    id: 'solar-microgrid',
    title: 'Solar Roof & Battery Microgrid',
    category: 'Smart Home & Solar',
    badge: '26% Avg. Bill Offset',
    basePrice: 9800,
    unitLabel: 'base array + inverter',
    durationWeeks: 3,
    rating: 4.9,
    reviews: 94,
    warranty: '25-Year Output Guarantee',
    summary:
      'High-efficiency architectural solar panels paired with whole-home backup storage and outage auto-switching.',
    deliverables: [
      'Roof load & sun-path shading simulation',
      '10 kWh LFP wall battery + smart load panel',
      'Utility interconnection & net-metering filing',
    ],
  },
  {
    id: 'spa-bath-suite',
    title: 'Primary Wet-Room & Bath Suite',
    category: 'Architecture & Remodel',
    badge: 'Waterproof Certified',
    basePrice: 11200,
    unitLabel: 'complete wet-room',
    durationWeeks: 4,
    rating: 4.8,
    reviews: 83,
    warranty: '8-Year Waterproofing Warranty',
    summary:
      'Curbless limestone showers, radiant heated flooring, and low-flow thermostatic brass fixtures.',
    deliverables: [
      'Schluter membrane waterproofing & slope leveling',
      'Programmable hydronic or electric floor heating',
      'Custom floating vanity & anti-fog mirror wiring',
    ],
  },
  {
    id: 'climate-automation',
    title: 'Adaptive Climate & Lighting OS',
    category: 'Smart Home & Solar',
    badge: 'Matter & Thread Ready',
    basePrice: 3400,
    unitLabel: 'per residence',
    durationWeeks: 1,
    rating: 4.9,
    reviews: 152,
    warranty: '3-Year Hardware & Firmware Care',
    summary:
      'Circadian tunable lighting scenes, motorized solar shades, and room-by-room HVAC balancing.',
    deliverables: [
      'Local-first Matter hub (no cloud lock-in)',
      'Keypad wall dimmers & presence sensors',
      'Automated energy peak-shaving schedules',
    ],
  },
  {
    id: 'biophilic-living',
    title: 'Full-Floor Interior Curation',
    category: 'Interior Styling',
    badge: 'Designer Led',
    basePrice: 5200,
    unitLabel: 'design + procurement',
    durationWeeks: 4,
    rating: 4.9,
    reviews: 77,
    warranty: 'White-Glove Placement',
    summary:
      'Cohesive material palettes, acoustic wall treatments, bespoke furniture sourcing, and gallery lighting.',
    deliverables: [
      'Physical material & textile sample box',
      'Trade-discount furniture procurement',
      'Final installation & art hanging day',
    ],
  },
  {
    id: 'envelope-retrofit',
    title: 'Thermal Envelope & Window Upgrade',
    category: 'Preventive Care',
    badge: '40% Draft Reduction',
    basePrice: 6900,
    unitLabel: 'whole-home sealing',
    durationWeeks: 2,
    rating: 4.8,
    reviews: 61,
    warranty: '12-Year Seal Integrity',
    summary:
      'Blower-door diagnostics, triple-pane acoustic glazing, and attic aero-barrier insulation.',
    deliverables: [
      'Thermal infrared leak mapping report',
      'Triple-pane low-E window & threshold sealing',
      'Post-work air-tightness certification',
    ],
  },
  {
    id: 'acoustic-studio',
    title: 'Home Studio & Acoustic Suite',
    category: 'Interior Styling',
    badge: 'STC-58 Rated',
    basePrice: 6400,
    unitLabel: 'turnkey room build',
    durationWeeks: 3,
    rating: 5.0,
    reviews: 49,
    warranty: '5-Year Acoustic Guarantee',
    summary:
      'Executive remote-work or listening sanctuary with slatted timber diffusers and concealed fiber cabling.',
    deliverables: [
      'Decoupled acoustic drywall & solid-core door seal',
      'Custom walnut slat acoustic baffling',
      'Dual-WAN gigabit & studio lighting rig',
    ],
  },
  {
    id: 'ev-power-vault',
    title: 'Dual EV Charger & Panel Upgrade',
    category: 'Smart Home & Solar',
    badge: '200A / 400A Ready',
    basePrice: 2850,
    unitLabel: 'installed & inspected',
    durationWeeks: 1,
    rating: 4.9,
    reviews: 118,
    warranty: '5-Year Electrical Warranty',
    summary:
      'Smart load-managed 200A service upgrade with Level-2 NACS/J1772 chargers and surge protection.',
    deliverables: [
      'Load calculation & city electrical permit',
      'Whole-home Type-1/2 surge suppression',
      'Solar-surplus EV charging automation',
    ],
  },
  {
    id: 'seasonal-audit',
    title: 'Annual Structural & Systems Audit',
    category: 'Preventive Care',
    badge: '48-Point Inspection',
    basePrice: 680,
    unitLabel: 'per inspection',
    durationWeeks: 1,
    rating: 4.9,
    reviews: 204,
    warranty: 'Same-Week Repair Priority',
    summary:
      'Preventive engineering walkthrough covering roof flashing, HVAC health, moisture sensors, and drainage.',
    deliverables: [
      'Drone roof & gutter thermal scan',
      'HVAC static pressure & refrigerant tune-up',
      'Digital home health scorecard & 12-mo plan',
    ],
  },
]

export const PROPERTY_TYPES = [
  { id: 'apartment', label: 'City Apartment', multiplier: 0.92, note: 'HOA & noise-window compliant' },
  { id: 'townhouse', label: 'Townhouse', multiplier: 1.0, note: 'Multi-level coordination' },
  { id: 'villa', label: 'Detached Residence', multiplier: 1.15, note: 'Exterior & roof access' },
  { id: 'studio', label: 'Commercial Studio', multiplier: 1.25, note: 'ADA & commercial code' },
]

export const URGENCY_TIERS = [
  { id: 'standard', label: 'Standard Queue', multiplier: 1.0, speedFactor: 1.0, note: 'Begins in 10–14 days' },
  { id: 'priority', label: 'Priority Crew', multiplier: 1.14, speedFactor: 0.78, note: 'Begins in 4 days • 22% faster' },
  { id: 'express', label: 'Weekend Express', multiplier: 1.28, speedFactor: 0.65, note: 'Dedicated night/weekend shift' },
]

export const SCOPE_ADDONS = [
  {
    id: 'matterport',
    label: '3D LiDAR & Matterport Digital Twin',
    price: 490,
    description: 'Millimeter-accurate as-built floor plan & VR walkthrough.',
  },
  {
    id: 'eco-audit',
    label: 'Zero-VOC & Eco-Material Certification',
    price: 380,
    description: 'Low-carbon finishes and indoor air quality verification.',
  },
  {
    id: 'permits',
    label: 'Municipal Permit & HOA Concierge',
    price: 850,
    description: 'Full architectural stamping, filing, and inspector sign-off.',
  },
  {
    id: 'white-glove',
    label: 'Post-Build Deep Reset & Staging',
    price: 420,
    description: 'HEPA air scrub, window detailing, and move-in ready polish.',
  },
]

export const MAINTENANCE_PLANS = [
  {
    id: 'essential',
    name: 'Essential Care',
    tagline: 'Proactive protection for modern apartments & condos.',
    monthlyPrice: 89,
    annualPrice: 71,
    featured: false,
    features: [
      'Bi-annual HVAC, plumbing & electrical check',
      '48-hour dispatch SLA for urgent repairs',
      'Smart leak & smoke sensor monitoring setup',
      '10% member discount on studio projects',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Home',
    tagline: 'Year-round systems care + seasonal upgrades for residences.',
    monthlyPrice: 179,
    annualPrice: 143,
    featured: true,
    features: [
      'Quarterly 48-point engineering & roof inspection',
      'Same-day priority technician dispatch',
      'Solar, EV & smart-home firmware maintenance',
      '4 hours/quarter included handyman & carpentry',
      '15% member discount on architectural remodels',
    ],
  },
  {
    id: 'estate',
    name: 'Estate Concierge',
    tagline: 'Dedicated project director for multi-unit or large properties.',
    monthlyPrice: 349,
    annualPrice: 279,
    featured: false,
    features: [
      'Monthly preventive walkthrough + digital twin log',
      '2-hour emergency response guarantee 24/7',
      'Dedicated architectural & vendor coordinator',
      '10 hours/quarter included skilled trades',
      '20% member discount + zero permit filing fees',
    ],
  },
]

export const TRANSFORMATIONS = [
  {
    id: 'pacific-heights-loft',
    title: '1920s Timber Loft Conversion',
    location: 'Portland, OR',
    duration: '6 Weeks',
    budget: '$38,400',
    metric: '42% Lower Heating Load',
    summary:
      'Replaced compartmentalized drywall with an open rift-oak kitchen island, triple-pane acoustic glazing, and circadian recessed lighting.',
    beforeTags: ['Compartmentalized layout', 'Single-pane drafts', 'Fluorescent fixtures'],
    afterTags: ['Open architectural flow', 'Triple-pane low-E', '2700K-4000K circadian grid'],
    palette: {
      beforeWall: '#3b3835',
      beforeAccent: '#6b655e',
      afterWall: '#e6dccf',
      afterWood: '#b8764c',
      afterGlow: '#f6d299',
    },
  },
  {
    id: 'courtyard-solar-villa',
    title: 'Net-Zero Courtyard Residence',
    location: 'Austin, TX',
    duration: '4 Weeks',
    budget: '$24,900',
    metric: '91% Grid Independence',
    summary:
      'Integrated flush architectural solar shingles, a 15 kWh LFP storage bank, and motorized exterior timber louvers for peak summer shading.',
    beforeTags: ['$390/mo peak grid bill', 'Unshaded west glass', 'Manual thermostat'],
    afterTags: ['10.4 kW flush array', 'Automated solar louvers', 'Whole-home battery backup'],
    palette: {
      beforeWall: '#44494f',
      beforeAccent: '#7a828a',
      afterWall: '#dce5df',
      afterWood: '#4ea885',
      afterGlow: '#f2c166',
    },
  },
  {
    id: 'chelsea-acoustic-suite',
    title: 'Executive Acoustic & Spa Suite',
    location: 'Seattle, WA',
    duration: '3 Weeks',
    budget: '$19,600',
    metric: 'STC-58 Sound Isolation',
    summary:
      'Transformed a noisy street-facing guest wing into a sound-isolated work sanctuary with fluted walnut acoustic walls and a radiant limestone bath.',
    beforeTags: ['68 dB street noise', 'Cold tile floor', 'Exposed cable clutter'],
    afterTags: ['STC-58 acoustic wall', 'Radiant heated stone', 'Concealed dual-WAN conduit'],
    palette: {
      beforeWall: '#38343a',
      beforeAccent: '#69626c',
      afterWall: '#ece4dc',
      afterWood: '#a86442',
      afterGlow: '#e8b989',
    },
  },
]

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Elena & Marcus Vance',
    role: 'Homeowners • Kitchen & Solar Scope',
    location: 'Portland, OR',
    quote:
      'We used the live estimator to lock our scope before day one. Their crew finished our kitchen remodel and solar tie-in two days ahead of schedule with zero surprise change orders.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Dr. Aris Thorne',
    role: 'Signature Home Plan Member',
    location: 'Seattle, WA',
    quote:
      'Having one engineering team handle our heat pump, Matter lighting, and annual roof scan saved me dozens of contractor phone calls. The digital health scorecard is genuinely useful.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Sora Takahashi',
    role: 'Creative Director • Acoustic Studio',
    location: 'Austin, TX',
    quote:
      'The craftsmanship on the walnut acoustic baffling looks like a boutique hotel, and the room went from echoing street traffic to dead-quiet podcast clarity.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Devon & Claire Mercer',
    role: 'Townhouse Envelope Retrofit',
    location: 'Denver, CO',
    quote:
      'Their infrared leak audit found cold bridges three previous contractors missed. Our winter utility bill dropped immediately and the house finally holds an even temperature.',
    rating: 5,
  },
]

export const FAQS = [
  {
    q: 'How accurate is the instant interactive Quote Estimator?',
    a: 'Our estimator uses live regional labor rates, material allowances, and property-type multipliers, typically landing within 8–12% of your final fixed-price contract after an on-site LiDAR scan.',
  },
  {
    q: 'Are all technicians, architects, and electricians in-house?',
    a: 'Yes. Every project is led by a licensed Hearth & Beam project architect and executed by our vetted, insured W-2 craftspeople and master trades—never handed off to random gig subcontractors.',
  },
  {
    q: 'Do you handle city permits, structural stamps, and HOA approvals?',
    a: 'Completely. When you add Permit & HOA Concierge (or book any architectural remodel), our permitting desk prepares drawings, submits filings, and attends municipal inspections on your behalf.',
  },
  {
    q: 'Can I bundle multiple services like solar, EV charging, and remodeling?',
    a: 'Yes! Adding multiple services to your Project Scope automatically sequences trades so electrical panel upgrades, wall framing, and smart-home wiring happen in one coordinated pass.',
  },
  {
    q: 'What happens after I submit a booking or consultation request?',
    a: 'You receive an instant reference ID in your My Bookings drawer. A senior project engineer confirms your time slot within 2 business hours and brings material samples to your walkthrough.',
  },
  {
    q: 'Is there any lock-in on smart-home systems you install?',
    a: 'Never. We standardize on open Matter, Thread, and local Home Assistant / Apple Home / Google Home compatible hardware so you own your automation locally even if your internet goes down.',
  },
]
