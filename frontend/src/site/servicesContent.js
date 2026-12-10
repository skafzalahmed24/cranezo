// The detailed text of each crane page (/services/<id>). Names, capacity, reach and terrain are in siteConfig.js.

export const CRANE_DETAILS = {
  mobile: {
    about: [
      'A mobile crane is mounted on a wheeled carrier, so it drives to your site on its own and starts lifting soon after it arrives. Its telescopic boom extends to the height you need.',
      'It is the most common choice for building work and factory lifts, because one machine can handle many kinds of loads in a single shift.',
    ],
    uses: [
      ['Steel erection', 'Lifting columns, beams and trusses into place for sheds and buildings.'],
      ['Precast work', 'Placing precast slabs, stairs and wall panels.'],
      ['Machinery shifting', 'Unloading and placing generators, air-conditioning units and plant.'],
    ],
    benefits: ['Drives to the site on normal roads', 'Ready to lift in a short time', 'Telescopic boom suits changing heights', 'Works for short jobs and long shifts'],
    checklist: ['Check that the road to the site is wide enough', 'Keep level, firm ground for the outriggers', 'Note the heaviest load and how far it must reach', 'Look for power lines near the lifting area'],
    faq: [
      { q: 'What is a mobile crane best for?', a: 'Medium to heavy lifts on sites with good road access, such as steel erection, precast slabs and heavy equipment.' },
      { q: 'How much space does it need?', a: 'It needs level, firm ground wide enough to open its outriggers fully. Tell the owner about narrow access before booking.' },
    ],
  },
  tower: {
    about: [
      'A tower crane stands on a fixed base with a tall mast and a long horizontal arm. It stays on the site for the length of the project and covers a wide working circle.',
      'It is used where materials must be lifted to great heights every day, such as multi-storey residential and commercial buildings.',
    ],
    uses: [
      ['High-rise construction', 'Moving concrete, steel and formwork to upper floors.'],
      ['Commercial buildings', 'Serving large floor plates from one fixed position.'],
      ['Long projects', 'Daily lifting over many months.'],
    ],
    benefits: ['Reaches heights other cranes cannot', 'Takes very little ground space once erected', 'Covers a large area from one spot', 'Good value for long projects'],
    checklist: ['A foundation designed for the crane is needed', 'Plan time to erect and dismantle it', 'Check height permissions for your area', 'Make sure the arm can swing safely over the surroundings'],
    faq: [
      { q: 'Can a tower crane be hired for one day?', a: 'Usually not. It has to be erected on a foundation, so it is hired for weeks or months. For a one-day lift choose a mobile crane.' },
      { q: 'What does it need on site?', a: 'A prepared foundation, a power supply and enough room for erection.' },
    ],
  },
  crawler: {
    about: [
      'A crawler crane moves on steel tracks instead of tyres. The tracks spread its weight over a large area, so it stays stable on soft ground while lifting very heavy loads.',
      'It is brought to the site on trailers and is used for bridges, power plants and other heavy engineering work.',
    ],
    uses: [
      ['Bridge work', 'Placing girders and deck sections.'],
      ['Power and industry', 'Lifting boilers, turbines and large structural parts.'],
      ['Foundation work', 'Supporting piling and heavy ground works.'],
    ],
    benefits: ['Very high lifting capacity', 'Stable on soft or uneven soil', 'Can move on site while set up', 'Suited to long, heavy projects'],
    checklist: ['Plan transport by trailer to and from the site', 'Allow time and space for assembly', 'Check the ground strength under the tracks', 'Prepare a lift plan for very heavy loads'],
    faq: [
      { q: 'How does a crawler crane reach the site?', a: 'It travels on low-bed trailers and is assembled at the site, so include that time in your plan.' },
      { q: 'When should I choose it?', a: 'When the load is very heavy or the ground is too soft for a wheeled crane.' },
    ],
  },
  'truck-mounted': {
    about: [
      'A truck crane is a crane fitted on a truck. It travels at road speed, sets up in minutes and moves to the next job the same day.',
      'It is a practical choice for short lifts at several places.',
    ],
    uses: [
      ['Utility work', 'Replacing transformers and poles.'],
      ['Telecom', 'Lifting equipment on telecom sites.'],
      ['Loading and unloading', 'Moving materials between yards and sites.'],
    ],
    benefits: ['Fast to arrive and set up', 'Moves between sites easily', 'Economical for short jobs', 'Works well on city roads and highways'],
    checklist: ['Confirm parking space next to the lifting point', 'Check overhead wires', 'Know the weight of the load', 'Tell the owner if there is more than one site'],
    faq: [
      { q: 'Is it good for several small jobs in one day?', a: 'Yes. It drives between sites on its own, so one booking can cover nearby jobs.' },
      { q: 'What loads can it handle?', a: 'It suits light to medium loads. For very heavy loads choose a mobile or crawler crane.' },
    ],
  },
  'pick-carry': {
    about: [
      'A pick and carry crane lifts a load and drives with it. It is compact and turns in tight spaces, so it works well inside factories, sheds and yards.',
      'It does not need outriggers, which saves time when there are many short moves.',
    ],
    uses: [
      ['Factories', 'Moving machines and dies between bays.'],
      ['Warehouses', 'Loading and unloading trucks.'],
      ['Fabrication yards', 'Carrying steel sections across the yard.'],
    ],
    benefits: ['Drives while carrying the load', 'Fits narrow lanes and sheds', 'Ready in a few minutes', 'Low cost for frequent small lifts'],
    checklist: ['Check door and roof height', 'Keep the travel path level and clear', 'Know the weight of the heaviest piece', 'Plan how far the load has to move'],
    faq: [
      { q: 'Can it work indoors?', a: 'Often yes, if the doors and roof are high enough. Share the measurements with the owner.' },
      { q: 'Can it lift to upper floors?', a: 'It has a short reach. For height choose a mobile or tower crane.' },
    ],
  },
  'rough-terrain': {
    about: [
      'A rough terrain crane has four-wheel drive and large tyres made for mud, slopes and unfinished ground.',
      'It is used on project sites where an ordinary road crane would get stuck.',
    ],
    uses: [
      ['Infrastructure sites', 'Lifting before roads are paved.'],
      ['Pipelines', 'Placing pipes along rough routes.'],
      ['Wet season work', 'Keeping a job moving on muddy ground.'],
    ],
    benefits: ['Moves on mud and slopes', 'Compact for its lifting power', 'Quick to set up on site', 'Steers easily in small areas'],
    checklist: ['It may need a trailer for long road journeys', 'Choose firm spots for the outriggers', 'Tell the owner about steep slopes', 'Keep the approach clear of deep trenches'],
    faq: [
      { q: 'Can it drive on highways?', a: 'It is built for site ground. For long distances it is usually carried on a trailer.' },
      { q: 'When is it needed?', a: 'When the approach or working area is unpaved, sloped or wet.' },
    ],
  },
  'all-terrain': {
    about: [
      'An all terrain crane travels fast on highways and can also work on rough ground. Several axles with all-wheel steering let a large machine move in limited space.',
      'It is chosen for the biggest industrial and infrastructure lifts.',
    ],
    uses: [
      ['Wind energy', 'Lifting tower sections and turbine parts.'],
      ['Refineries', 'Placing large vessels and equipment.'],
      ['Metro and flyovers', 'Positioning heavy segments.'],
    ],
    benefits: ['Highway travel with off-road ability', 'Very high capacity and long reach', 'Precise control for critical lifts', 'No separate trailer for the crane itself'],
    checklist: ['Check route permissions for a heavy vehicle', 'Prepare firm ground for the outriggers', 'Make a lift plan with weights and radius', 'Book early because few machines are available'],
    faq: [
      { q: 'How is it different from a mobile crane?', a: 'It carries heavier loads, reaches further and copes better with rough ground.' },
      { q: 'How early should I book?', a: 'As early as you can, especially for multi-day lifts.' },
    ],
  },
};
