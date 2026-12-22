// What the public website says about Cranezo. Change the contact details and the store link here.

// Public website live switch: true opens Home, About and Contact at /.
export const SITE_LIVE = true;

// Countdown target retained for pre-launch references
export const LAUNCH_AT = '2027-01-17T19:00:00+05:30';
export const LEGAL_LIVE = true;

// Registration switch: true shows the "register" buttons and the owner / operator form at /join.
export const REGISTRATION_OPEN = true;

// App switch: false shows "Coming soon" in place of the Google Play buttons. The app is live, so this is true.
export const APP_LIVE = true;

// Owner portal switch: false hides its links on the public website (the /owner address still works)
export const OWNER_PORTAL_LINKS = false;

// Real customer reviews only: { name: 'Ravi K.', place: 'Kakinada', text: '...', date: '2027-02-01' }.
// While this list is empty the website shows a calm empty state, never made-up quotes.
export const REVIEWS = [];

export const SITE = {
  name: 'Cranezo',
  // the Play Store page of the app
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.cranezo&pcampaignid=web_share',
  // shown in the footer and on the Contact page; a field left empty is simply not shown
  email: 'info@fleetxw.com',
  // Call and WhatsApp (10 digits, no +91)
  phone: '9705799889',
  address: '', // no address is shown on the website
};

export const CRANE_TYPES = [
  {
    id: 'mobile',
    name: 'Mobile Crane',
    faIcon: 'fa-solid fa-truck-pickup',
    short: 'Road-ready · Quick setup',
    capacity: '15T – 500T+',
    reach: 'Up to 52m',
    terrain: 'Paved & Site Roads',
    setup: '15–25 min',
    photoKey: 'mobile',
    idealFor: ['Steel erection', 'Precast slabs', 'HVAC & DG sets'],
    text: 'Mounted on a multi-axle carrier for rapid highway arrival. The all-round choice for urban buildings and industrial lifts.',
    tip: 'Pick this when your site has road access and you need fast arrival with medium-to-heavy lifting.',
  },
  {
    id: 'tower',
    name: 'Tower Crane',
    faIcon: 'fa-solid fa-city',
    short: 'Fixed mast · High-rise',
    capacity: '5T – 80T+',
    reach: '40m – 80m+',
    terrain: 'Fixed Base',
    setup: 'Project Rig',
    photoKey: 'tower',
    idealFor: ['High-rise towers', 'Commercial IT parks', 'Long-span slabs'],
    text: 'Tall fixed cranes that lift to great heights, built for multi-storey residential and commercial high-rise construction.',
    tip: 'Required for continuous concrete, rebar, and formwork hoisting across tall building footprints.',
  },
  {
    id: 'crawler',
    name: 'Crawler Crane',
    faIcon: 'fa-solid fa-tractor',
    short: 'Tracked · Ultra-heavy',
    capacity: '50T – 1000T+',
    reach: 'Up to 90m',
    terrain: 'Soft & Rough Soil',
    setup: 'Heavy Rig',
    photoKey: 'crawler',
    idealFor: ['Bridge girders', 'Power plants', 'Heavy piling'],
    text: 'Runs on heavy steel tracks that spread massive ground loads. Engineered for bridges, viaducts, and soft terrain.',
    tip: 'Ideal for multi-day or monthly heavy engineering lifts where stability on soft ground matters.',
  },
  {
    id: 'truck-mounted',
    name: 'Truck Crane',
    faIcon: 'fa-solid fa-truck-fast',
    short: 'Highway speed · Multi-stop',
    capacity: '20T – 150T+',
    reach: 'Up to 40m',
    terrain: 'Highways & Urban',
    setup: '10–15 min',
    photoKey: 'truck',
    idealFor: ['Telecom towers', 'Transformer swaps', 'Multi-site shifts'],
    text: 'Drives on highways at normal road speed and deploys outriggers in minutes—built for short, multi-stop site jobs.',
    tip: 'Choose this when your work spans multiple locations or highway corridors in the same day.',
  },
  {
    id: 'pick-carry',
    name: 'Pick & Carry Crane',
    faIcon: 'fa-solid fa-warehouse',
    short: 'Compact · Moves with load',
    capacity: '10T – 30T+',
    reach: 'Up to 18m',
    terrain: 'Factories & Yards',
    setup: 'Under 5 min',
    photoKey: 'truck',
    idealFor: ['Factory machinery', 'Warehouse loading', 'Tight lanes'],
    text: 'Compact and able to drive while carrying the load, ideal for factories, fabrication sheds, and tight yards.',
    tip: 'Best value for 10T–20T lifts where the crane needs to carry materials across a yard or shed.',
  },
  {
    id: 'rough-terrain',
    name: 'Rough Terrain Crane',
    faIcon: 'fa-solid fa-mountain',
    short: '4WD · Mud & slopes',
    capacity: '25T – 150T+',
    reach: 'Up to 44m',
    terrain: 'Mud & Unpaved',
    setup: '20 min',
    photoKey: 'crawler',
    idealFor: ['Unpaved infra sites', 'Pipeline laying', 'Monsoon earthwork'],
    text: 'Four-wheel drive with oversized tyres for uneven, muddy, or unfinished sites where standard road cranes cannot go.',
    tip: 'Essential when approach roads are unpaved, sloped, or wet and standard tyres would slip.',
  },
  {
    id: 'all-terrain',
    name: 'All Terrain Crane',
    faIcon: 'fa-solid fa-road',
    short: 'Road speed + off-road',
    capacity: '60T – 1000T+',
    reach: 'Up to 80m+',
    terrain: 'All Terrains',
    setup: '25–40 min',
    photoKey: 'mobile',
    idealFor: ['Wind turbines', 'Refineries', 'Metro viaducts'],
    text: 'Highway speed combined with multi-axle all-wheel steering for heavy industrial and mega-infrastructure projects.',
    tip: 'Combines highway travel speed with multi-axle off-road strength for mega infrastructure lifts.',
  },
];

export const STEPS = [
  {
    title: 'Submit Your Request',
    icon: 'fa-solid fa-clipboard-list',
    text: 'Choose crane type, tonnage, site pin and time.',
    detail: 'Helpful capacity notes guide you before you send.',
  },
  {
    title: 'Get Confirmation',
    icon: 'fa-solid fa-circle-check',
    text: 'Nearby verified owners respond fast with clear rates.',
    detail: 'See full upfront breakdown and pay a small advance online.',
  },
  {
    title: 'Track Progress',
    icon: 'fa-solid fa-location-crosshairs',
    text: 'Follow your crane live on the map to your site.',
    detail: 'Real-time GPS ETA keeps your site team ready.',
  },
  {
    title: 'Job Completed',
    icon: 'fa-solid fa-file-invoice-dollar',
    text: 'Close safely with OTP & get your digital receipt.',
    detail: 'Pay the balance online and download your invoice.',
  },
];

export const PRICING_TIERS = [
  {
    id: 'hourly',
    name: 'Hourly Booking',
    rate: 'Owner Rate',
    unit: '/ hour',
    desc: 'Best for quick urban lifts, unloading, and short utility jobs.',
    popular: false,
    points: [
      'Verified operator included',
      'Upfront mobilization & distance fee',
      'Minimum hours set clearly by owner',
      'Digital receipt & OTP job closure',
    ],
    cta: 'Check Hourly Cranes',
    durationValue: '4 Hours',
  },
  {
    id: 'daily',
    name: 'Daily Booking',
    rate: 'Clear Estimate',
    unit: '/ day',
    desc: 'Ideal for full-shift construction, steel erection, and slab work.',
    popular: true,
    points: [
      'Verified crane & HMV operator',
      'All taxes & extras shown upfront',
      'Live GPS tracking to your site',
      'Pay small advance via UPI or card',
    ],
    cta: 'Book Daily Shift',
    durationValue: '8 Hours (Full Day)',
  },
  {
    id: 'monthly',
    name: 'Long Term',
    rate: 'Fleet Quote',
    unit: '/ month',
    desc: 'Built for infrastructure, factories, and multi-month high-rise sites.',
    popular: false,
    points: [
      'Dedicated verified operator',
      'Owner-managed maintenance support',
      'Flexible weekly or monthly terms',
      'Complete billing & ledger history',
    ],
    cta: 'Request Fleet Quote',
    durationValue: 'Weekly / Monthly',
  },
];

export const FAQ = [
  { q: 'How quickly can I get a crane?', a: 'Your request goes to every suitable owner near your site at the same time, and the first owner who accepts gets the job. How soon the crane arrives depends on how close it is, and you can follow it live on the map.' },
  { q: 'How is the price decided?', a: 'The price is the crane hire for your hours or days, a distance charge when the site is far, any extra charges the owner has set, and taxes where they apply. You see the estimate before you send the request.' },
  { q: 'Do I have to pay in advance?', a: 'Once an owner accepts, you pay a small advance online to confirm the booking. You pay the rest after the job is done.' },
  { q: 'Are the operators trained and checked?', a: 'Yes. Operators upload their licence and ID, and our team verifies them before they can take any job.' },
  { q: 'Can I book a crane for a later date?', a: 'Yes. Choose "Now" for an urgent job, or pick a date and time for later.' },
  { q: 'Which languages does the app support?', a: 'English, Hindi, Telugu, Tamil, Kannada and Malayalam. You can change the language any time in the app.' },
];
