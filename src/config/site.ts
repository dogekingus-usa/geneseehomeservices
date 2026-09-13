// ============================================================
// site.ts — SINGLE SOURCE OF TRUTH for NAP + site data (Genesee)
// NAP consistency guardrail (plan §13): every component reads from
// here — identical to GMB profile. Placeholders flagged per BUILD-GO
// 2026-08-31 10:05 ICT (phone/email allowed in build, deploy-gate holds).
// ============================================================

export interface NavItem {
  href: string;
  label: string;
}

export interface Service {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  price: string;
  priceNote: string;
  icon: string;
  href?: string;
}

export interface PricePlan {
  name: string;
  amount: string;
  amountNote: string;
  features: { strong?: string; text: string }[];
  ctaLabel: string;
  featured?: boolean;
}

export interface Review {
  stars: string;
  text: string;
  who: string;
  meta: string;
}

export interface Faq {
  q: string;
  a: string;
}

export const SITE = {
  name: 'Genesee Home Services',
  tagline: 'Five trades. One reliable crew.',
  url: 'https://geneseehomeservices.com',

  // --- NAP (matches GMB — 86 Myrtle St, Rochester, NY 14606) ---
  nap: {
    street: '86 Myrtle St',
    city: 'Rochester',
    region: 'NY',
    zip: '14606',
    country: 'US',
    phoneDisplay: '(929) 359-8118', // REAL — real phone = deploy blocker (plan §12)
    phoneTel: '+19293598118',
    email: 'info@geneseehomeservices.com', // REAL — real email = deploy blocker (plan §12)
    hours: 'Mon–Sat 7am–7pm',
    hoursNote: 'Sun by appointment',
    license: '[Add License #]', // REAL — real license = deploy blocker (plan §12)
    geo: { latitude: 43.1665078, longitude: -77.6411412 },
  },

  // --- Navigation (plan §4: ≤7 items + Free Quote CTA + click-to-call) ---
  nav: [
    { href: '/', label: 'Home' },
    { href: '/lawn-care/', label: 'Lawn Care' },
    { href: '/fencing/', label: 'Fencing' },
    { href: '/power-washing/', label: 'Power Washing' },
    { href: '/remodels/', label: 'Remodels' },
    { href: '/pricing/', label: 'Pricing' },
    { href: '/reviews/', label: 'Reviews' },
  ],

  // --- Service areas (plan §6: town pages under /service-areas/) ---
  townPages: [
    { slug: 'rochester', name: 'Rochester' },
    { slug: 'irondequoit', name: 'Irondequoit' },
    { slug: 'greece', name: 'Greece' },
    { slug: 'henrietta', name: 'Henrietta' },
    { slug: 'brighton', name: 'Brighton' },
    { slug: 'penfield', name: 'Penfield' },
  ],
  areasServed: [
    'Rochester', 'Gates', 'Greece', 'Chili', 'Irondequoit',
    'Henrietta', 'Brighton', 'Spencerport', '+ nearby',
  ],

  // --- Services (4 trades — skeleton §services, plan keyword map) ---
  services: [
    {
      slug: 'lawn-care',
      name: 'Lawn Care',
      short: 'Lawn Care',
      blurb: 'Weekly or bi-weekly mowing, edging, trimming, and blowing. Set it and forget it — your yard is handled.',
      price: 'From $35',
      priceNote: '/ visit',
      icon: 'lawn',
    },
    {
      slug: 'fencing',
      name: 'Fence Construction',
      short: 'Fencing',
      blurb: 'Privacy, picket, vinyl, and wood fences — new builds and repairs. Sturdy posts, straight lines, gates that swing true.',
      price: 'From $22',
      priceNote: '/ linear ft',
      icon: 'fence',
    },
    {
      slug: 'power-washing',
      name: 'Power Washing',
      short: 'Power Washing',
      blurb: 'Driveways, siding, decks, patios, and fences. We strip the grime and make your home look brand new.',
      price: 'From $120',
      priceNote: '/ job',
      icon: 'wash',
    },
    {
      slug: 'painting',
      name: 'Painting',
      short: 'Painting',
      blurb: 'Interior and exterior painting — walls, ceilings, trim, doors, and cabinets. Careful prep, crisp lines, and clean-up included.',
      price: 'Free',
      priceNote: 'estimates',
      icon: 'paint',
      href: '/quote/',
    },
    {
      slug: 'remodels',
      name: 'Handyman & Remodels',
      short: 'Remodels',
      blurb: 'Kitchen remodels, drywall, painting, doors, trim, and every "while you\'re here" fix on your list.',
      price: 'Free',
      priceNote: 'estimates',
      icon: 'remodel',
    },
  ],

  // --- Pricing plans (skeleton §pricing) ---
  pricing: [
    {
      name: 'Lawn Care Plan',
      amount: '$35',
      amountNote: '/ visit',
      features: [
        { text: 'Weekly or bi-weekly mowing' },
        { text: 'Edging, trimming & clean-up' },
        { text: 'Seasonal specials included' },
        { text: 'Cancel anytime' },
      ],
      ctaLabel: 'Get a quote',
    },
    {
      name: 'Fence Construction',
      amount: '$22',
      amountNote: '/ linear ft',
      featured: true,
      features: [
        { text: 'Wood, vinyl & chain-link' },
        { text: 'Gates, repairs & replacement' },
        { text: 'Property-line consultation' },
        { text: 'Free estimate & layout' },
      ],
      ctaLabel: 'Get a quote',
    },
    {
      name: 'Kitchen Remodel',
      amount: '3 tiers',
      amountNote: 'to fit any budget',
      features: [
        { strong: 'Refresh', text: ' — paint, hardware, fixtures' },
        { strong: 'Renovate', text: ' — counters, cabinets, backsplash' },
        { strong: 'Full remodel', text: ' — layout, demo, finish' },
        { text: 'Free design consult' },
      ],
      ctaLabel: 'Get a quote',
    },
  ],

  // --- Reviews (PLACEHOLDERS — plan §12 item 6: real reviews required
  //     before any Review/AggregateRating schema; never fabricate) ---
  reviews: [
    {
      stars: '★★★★★',
      text: 'They mow every week like clockwork and the yard has never looked better. The fence they built last summer still looks brand new.',
      who: 'Sarah M.',
      meta: '[Neighborhood], Google review',
    },
    {
      stars: '★★★★★',
      text: 'Power washed our driveway and siding — looked like a different house. Fair price, showed up when they said they would.',
      who: 'James T.',
      meta: '[Neighborhood], Google review',
    },
    {
      stars: '★★★★★',
      text: 'They remodeled our kitchen from drab to dream in three weeks. Clean crew, clear communication, zero surprises on the bill.',
      who: 'Angela & Rob K.',
      meta: '[Neighborhood], Google review',
    },
  ],
  reviewLink: 'https://www.google.com/maps', // GMB link — update when profile verified

  // --- FAQ (skeleton §faq) ---
  faqs: [
    {
      q: 'Do you offer free estimates?',
      a: 'Yes — every fence, power washing, and remodel project starts with a free, written estimate. Lawn care is priced per visit, and the first quote is on us.',
    },
    {
      q: 'Are you licensed and insured?',
      a: 'Absolutely. We carry full liability insurance and every crew member is background-checked. Ask for our certificate anytime.',
    },
    {
      q: 'How fast can you start?',
      a: 'Most lawn care customers are mowed within the same week. Fences and remodels are scheduled within days of the estimate, depending on materials.',
    },
    {
      q: 'Can you handle a fence and a remodel at the same time?',
      a: "That's exactly what we're built for — one crew managing multiple trades. You get one contract, one invoice, one person to call.",
    },
    {
      q: 'What areas do you cover?',
      a: 'We serve Rochester and the surrounding towns — Gates, Greece, Chili, Irondequoit, Henrietta, Brighton, Spencerport, and nearby. Not sure if you\'re in range? Call and ask.',
    },
  ],

  // --- Footer columns (plan §4: NAP + services + areas + company/legal) ---
  footerColumns: [
    {
      heading: 'Services',
      links: [
        { href: '/lawn-care/', label: 'Lawn Care' },
        { href: '/fencing/', label: 'Fence Construction' },
        { href: '/power-washing/', label: 'Power Washing' },
        { href: '/remodels/', label: 'Handyman & Remodels' },
        { href: '/quote/', label: 'Painting' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { href: '/about/', label: 'About' },
        { href: '/pricing/', label: 'Pricing' },
        { href: '/reviews/', label: 'Reviews' },
        { href: '/quote/', label: 'Free Quote' },
        { href: '/contact/', label: 'Contact' },
      ],
    },
    {
      heading: 'Service Areas',
      links: [
        { href: '/service-areas/', label: 'All Areas' },
        { href: '/service-areas/rochester/', label: 'Rochester' },
        { href: '/service-areas/irondequoit/', label: 'Irondequoit' },
        { href: '/service-areas/greece/', label: 'Greece' },
        { href: '/service-areas/henrietta/', label: 'Henrietta' },
        { href: '/service-areas/brighton/', label: 'Brighton' },
        { href: '/service-areas/penfield/', label: 'Penfield' },
      ],
    },
    {
      heading: 'Contact',
      links: [
        { href: 'tel:+19293598118', label: '(929) 359-8118' },
        { href: '/quote/', label: 'Mon–Sat 7am–7pm' },
        { href: '/quote/', label: 'Sun by appointment' },
      ],
    },
  ],
};

export type SiteConfig = typeof SITE;
