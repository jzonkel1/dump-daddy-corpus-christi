// =============================================================
//  DUMP DADDY — homepage content
//  Edit everything here. Images are REAL-photo placeholders
//  (via loremflickr / Unsplash) meant to be swapped for the
//  company's own job photos before launch.
// =============================================================

export const business = {
  name: 'Dump Daddy',
  tagline: 'Rolloffs & Junk Removal',
  phoneDisplay: '(361) 933-6963',
  phoneHref: 'tel:+13619336963',
  email: 'dumpdaddy2026@gmail.com',
  city: 'Corpus Christi, TX',
  region: 'the Coastal Bend',
  hours: [
    ['Mon – Sat', '7:00 AM – 7:00 PM'],
    ['Sunday', 'Closed'],
  ],
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61570811158109',
    instagram: 'https://www.instagram.com/dumpdaddystx',
    tiktok: 'https://www.tiktok.com/@dumpdaddy54',
    yelp: 'https://www.yelp.com/biz/dump-daddy-corpus-christi',
  },
}

// ---- image helpers -------------------------------------------------
const lf = (w, h, kw, lock) => `https://loremflickr.com/${w}/${h}/${kw}?lock=${lock}`
const us = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=72`

// NOTE: These are brand-free placeholder photos. Swap for Dump Daddy's own
// job-site photos before launch (avoid any image showing another company's logo).
export const img = {
  hero: us('1504307651254-35680f356dfd', 1120, 1000), // pro job-site crew (placeholder)
  contractors: us('1503594384566-461fe158e797', 1000, 800),
}

// ---- navigation ----------------------------------------------------
export const nav = {
  services: [
    { label: 'Dumpster Rentals', href: '#pricing', desc: '13 · 17 · 21 yard roll-offs' },
    { label: 'Junk Removal', href: '#services', desc: 'We load it, we haul it' },
    { label: 'Material Hauling', href: '#services', desc: 'Gravel, dirt, debris & more' },
    { label: 'Waste Management', href: '#services', desc: 'Recurring commercial service' },
  ],
  areas: [
    'Corpus Christi', 'Portland', 'Robstown', 'Calallen', 'Flour Bluff',
    'Padre Island', 'Ingleside', 'Aransas Pass', 'Rockport',
  ],
  links: [
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'About', href: '#why' },
  ],
}

// ---- hero trust badges --------------------------------------------
export const trustBadges = [
  'Same-Day Delivery',
  'Locally Owned',
  'Contractor Friendly',
  'Transparent Pricing',
]

// ---- pricing -------------------------------------------------------
export const pricing = {
  cards: [
    {
      size: '13 Yard',
      price: 300,
      dims: '≈ 5 pickup loads',
      best: 'Garage cleanouts & small remodels',
      uses: ['Garage & attic cleanouts', 'Small bathroom remodels', 'Yard & storm debris'],
      featured: false,
    },
    {
      size: '17 Yard',
      price: 350,
      dims: '≈ 7 pickup loads',
      best: 'Roofing & medium renovations',
      uses: ['Roof tear-offs', 'Medium renovations', 'Whole-room cleanouts'],
      featured: true,
    },
    {
      size: '21 Yard',
      price: 450,
      dims: '≈ 9 pickup loads',
      best: 'Large remodels & contractors',
      uses: ['Large remodels & additions', 'Construction & demo debris', 'Contractor job sites'],
      featured: false,
    },
  ],
  includedNote: 'Each rental includes your first ton of weight + a 7-day rental period.',
  overage: '$65 / ton after the first ton',
  disclaimer:
    'Prohibited items (tires, batteries, hazardous materials, wet paint, appliances with freon) may carry additional fees. Ask us — we keep it simple and upfront.',
}

// ---- why choose ----------------------------------------------------
export const whyChoose = [
  {
    icon: 'bolt',
    title: 'Fast, Same-Day Delivery',
    body: 'Call before noon and we can usually have a dumpster in your driveway the same day.',
  },
  {
    icon: 'pin',
    title: 'Locally Owned & Operated',
    body: 'A Corpus Christi crew that knows the Coastal Bend — not a national 1-800 call center.',
  },
  {
    icon: 'tag',
    title: 'Transparent, Upfront Pricing',
    body: 'Flat rates posted right on this page. No hidden fees, no surprise charges at pickup.',
  },
  {
    icon: 'hardhat',
    title: 'Contractor Friendly',
    body: 'Reliable drop-offs and swaps that keep your job site moving and on schedule.',
  },
  {
    icon: 'calendar',
    title: 'Weekend Scheduling',
    body: 'We work Saturdays so your weekend project never has to wait until Monday.',
  },
  {
    icon: 'leaf',
    title: 'Responsible Disposal',
    body: 'We haul to the proper facilities and keep your property clean when we leave.',
  },
]

// ---- services preview ---------------------------------------------
export const services = [
  {
    title: 'Dumpster Rentals',
    icon: 'dumpster',
    image: lf(800, 600, 'skip,waste', 6), // clean blue roll-off (brand-free placeholder)
    body: 'Roll-off dumpsters in 13, 17 & 21-yard sizes — dropped exactly where you need them.',
    href: '#pricing',
  },
  {
    title: 'Junk Removal',
    icon: 'sofa',
    image: lf(800, 600, 'skip,bin', 7),
    body: 'Don’t want to lift a finger? Our crew loads and hauls the junk for you — full-service.',
    href: '#contact',
  },
  {
    title: 'Material Hauling',
    icon: 'truck',
    image: lf(800, 600, 'dump,truck', 4),
    body: 'Dirt, gravel, sand, concrete and construction debris moved on and off your site.',
    href: '#contact',
  },
  {
    title: 'Waste Management',
    icon: 'recycle',
    image: lf(800, 600, 'construction,debris', 1),
    body: 'Recurring pickups and ongoing waste solutions for busy commercial properties.',
    href: '#contact',
  },
]

// ---- how it works --------------------------------------------------
export const howItWorks = [
  { n: 1, title: 'Choose your dumpster', body: 'Pick the size that fits your project — or call and we’ll help.' },
  { n: 2, title: 'Schedule delivery', body: 'Tell us where and when. Same-day and weekend slots available.' },
  { n: 3, title: 'Fill it up', body: 'Load it on your schedule over your full 7-day rental period.' },
  { n: 4, title: 'We haul it away', body: 'One call and we pick it up, sweep up, and dispose of it right.' },
]

// ---- service areas -------------------------------------------------
export const serviceAreas = [
  'Corpus Christi', 'Portland', 'Robstown', 'Calallen', 'Padre Island',
  'Ingleside', 'Rockport', 'Aransas Pass', 'Flour Bluff',
]

// ---- gallery (placeholder job photos — all brand-free) -------------
const px = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=${w}`
export const gallery = [
  { src: lf(700, 880, 'skip,waste', 6), alt: 'Blue roll-off dumpster delivered on site', tag: 'Dumpster Delivery' },
  { src: lf(700, 600, 'construction,rubble', 6), alt: 'Construction debris ready for hauling', tag: 'Construction Debris' },
  { src: lf(700, 760, 'skip,bin', 7), alt: 'Crew loading old furniture and junk', tag: 'Junk Removal' },
  { src: px(1216589, 700), alt: 'Contractors on a job site', tag: 'Contractor Job Site' },
  { src: lf(700, 820, 'demolition,debris', 8), alt: 'Demolition cleanup and debris removal', tag: 'Demolition Cleanup' },
  { src: us('1523217582562-09d0def993a6', 700, 560), alt: 'Residential property cleanout', tag: 'Residential Cleanout' },
]

// ---- testimonials (CLEARLY placeholder) ---------------------------
export const testimonials = [
  { name: 'Marcus R.', job: 'Kitchen remodel', city: 'Portland, TX', stars: 5,
    quote: 'Dropped the dumpster the same afternoon I called. Fair price, no runaround. Exactly what I needed.' },
  { name: 'Denise T.', job: 'Whole-house cleanout', city: 'Flour Bluff', stars: 5,
    quote: 'They loaded everything for me — I didn’t lift a thing. Friendly, on time, and cleaned up after.' },
  { name: 'Coastal Bend Roofing', job: 'Roof tear-off (contractor)', city: 'Corpus Christi', stars: 5,
    quote: 'Our go-to for tear-offs now. Swaps are quick and they keep our crews moving. Highly recommend.' },
]

// ---- FAQ (objection handling + SEO / FAQ schema) ------------------
export const faqs = [
  { q: 'How much does a dumpster rental cost in Corpus Christi?',
    a: 'Our roll-off dumpsters start at $300 for a 13-yard, $350 for a 17-yard, and $450 for a 21-yard. Each price includes your first ton of weight and a 7-day rental. Extra tonnage is a flat $65/ton.' },
  { q: 'Do you offer same-day dumpster delivery?',
    a: 'Yes — in most cases, if you call before noon we can deliver the same day across Corpus Christi and the Coastal Bend.' },
  { q: 'What areas do you serve?',
    a: 'We serve Corpus Christi, Portland, Robstown, Calallen, Flour Bluff, Padre Island, Ingleside, Aransas Pass, and Rockport. Don’t see your city? Give us a call.' },
  { q: 'What can’t go in the dumpster?',
    a: 'Hazardous materials, tires, batteries, wet paint, and appliances containing freon are restricted. Just ask us and we’ll point you in the right direction.' },
  { q: 'How long can I keep the dumpster?',
    a: 'Every rental includes a 7-day period. Need it longer? Extra days are easy to add — just let us know.' },
]
