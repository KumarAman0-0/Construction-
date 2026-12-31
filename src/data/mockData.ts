import type { Certification, GalleryItem, Project, Service, StatItem, Testimonial } from '../types';

export const SITE_CONFIG = {
  brandName: 'APEX',
  brandSuffix: 'CONSTRUCTIONS',
  fullName: 'APEX Constructions & Engineering Pvt. Ltd.',
  phoneDisplay: '+91 124 555 0198',
  phoneHref: 'tel:+911245550198',
  email: 'tenders@apexconstructions.in',
  emailHref: 'mailto:tenders@apexconstructions.in',
  addressLine1: 'Tower B, 14th Floor, Golf Course Road',
  addressLine2: 'Sector 43, Gurugram, Haryana 122009, India',
  officeHours: 'Mon – Sat, 9:30 AM – 6:30 PM IST',
  responseSla: 'Technical response within 1 business day',
  mapsUrl: 'https://maps.google.com/?q=Golf+Course+Road+Sector+43+Gurugram+Haryana',
  currencySymbol: '₹',
  foundedYear: 2001,
} as const;

export const BUDGET_OPTIONS = [
  'Under ₹10 Cr',
  '₹10 Cr – ₹50 Cr',
  '₹50 Cr – ₹200 Cr',
  '₹200 Cr+',
] as const;

export const SERVICES_DATA: Service[] = [
  {
    id: 'commercial',
    title: 'Commercial High-Rises',
    tagline: 'Grade-A Office Towers & IT Parks',
    description:
      'Turnkey structural and architectural delivery for multi-storey headquarters, IT parks, and IGBC-certified commercial buildings.',
    iconName: 'Building2',
    features: [
      'Post-tensioned concrete and structural steel frames',
      'Double- and triple-glazed curtain wall facades',
      'Integrated building management systems (BMS)',
      'Deep basement excavation and multi-level parking',
    ],
    metrics: '42+ Towers Delivered',
  },
  {
    id: 'residential',
    title: 'Luxury Residential',
    tagline: 'High-Rise Residences & Private Villas',
    description:
      'Engineered urban living with long-span cantilevers, acoustic separation, energy-efficient envelopes, and refined interior finishes.',
    iconName: 'Home',
    features: [
      'Seismic-rated RCC shear wall designs (IS 1893)',
      'Thermal and acoustic envelope detailing',
      'Rooftop terraces and structural pool slabs',
      'Pre-wired smart building conduits and risers',
    ],
    metrics: '32 Lakh+ Sq. Ft. Built',
  },
  {
    id: 'industrial',
    title: 'Industrial & Logistics',
    tagline: 'Warehousing Parks & Manufacturing Plants',
    description:
      'Pre-engineered steel building systems built for high floor-load capacities, clear-span operations, and efficient logistics throughput.',
    iconName: 'Factory',
    features: [
      'Laser-screeded high-tolerance industrial slabs',
      'Clear-span steel trusses up to 60 m wide',
      'NBC-compliant fire suppression and containment',
      'Automated loading docks and solar-ready roofs',
    ],
    metrics: '18 Logistics Hubs',
  },
  {
    id: 'turnkey',
    title: 'Interior & Renovation',
    tagline: 'Corporate Fit-Outs & Adaptive Reuse',
    description:
      'Scheduled interior build-outs, structural retrofitting, and adaptive reuse upgrades executed with tight downtime control.',
    iconName: 'Wrench',
    features: [
      'Composite carbon-fiber structural strengthening',
      'Acoustic partitions and architectural ceilings',
      'Controlled-environment technical room fit-outs',
      'Phased 90-day corporate handover schedules',
    ],
    metrics: '150+ Fit-Outs',
  },
  {
    id: 'infrastructure',
    title: 'Civil & Infrastructure',
    tagline: 'Flyovers, Arterial Roads & Site Works',
    description:
      'Heavy civil construction covering roadway corridors, grade separations, stormwater networks, and geotechnical foundations.',
    iconName: 'Compass',
    features: [
      'Prestressed girder spans and highway flyovers',
      'Stormwater culverts and rainwater harvesting',
      'High-durability polymer-modified asphalt paving',
      'Ongoing geotechnical monitoring during excavation',
    ],
    metrics: '85+ km Built',
  },
  {
    id: 'engineering-bim',
    title: 'Structural Engineering & BIM',
    tagline: 'Digital Coordination & Preconstruction',
    description:
      'LOD 400 Building Information Modeling, value engineering, and constructability reviews that resolve clashes before mobilization.',
    iconName: 'DraftingCompass',
    features: [
      '3D MEP and structural clash detection',
      'BOQ take-offs and line-item ₹ cost modeling',
      '4D construction phasing and crane logistics plans',
      'As-built digital twin handover documentation',
    ],
    metrics: 'LOD 400 Standard',
  },
];

export const SERVICE_OPTIONS = SERVICES_DATA.map((service) => ({
  id: service.id,
  label: service.title,
}));

export const PROJECTS_DATA: Project[] = [
  {
    id: 'apex-one-tower',
    title: 'The Apex Grand Tower',
    category: 'commercial',
    location: 'Gurugram, Haryana',
    area: '8,50,000 sq. ft.',
    year: '2025',
    value: '₹420 Cr',
    storeys: '54 Storeys',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    description:
      'A 54-storey Grade-A commercial office tower featuring a diagrid steel frame, triple-glazed curtain wall facade, and high-speed double-deck elevators.',
    tags: ['Commercial', 'High-Rise', 'IGBC Platinum', 'Steel Frame'],
  },
  {
    id: 'horizon-bay-residences',
    title: 'Horizon Bay Residences',
    category: 'residential',
    location: 'Mumbai, Maharashtra',
    area: '6,20,000 sq. ft.',
    year: '2024',
    value: '₹340 Cr',
    storeys: '38 Storeys',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description:
      'Twin 38-storey sea-facing residential towers with cantilevered balconies, rooftop amenity decks, and coastal wind-rated glazing.',
    tags: ['Residential', 'Waterfront', 'RERA Registered'],
  },
  {
    id: 'nexus-logistics-hub',
    title: 'Nexus Logistics Park',
    category: 'industrial',
    location: 'Bhiwandi, Maharashtra',
    area: '12,00,000 sq. ft.',
    year: '2024',
    value: '₹260 Cr',
    storeys: '14 m Clear Height',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    description:
      'Regional distribution park engineered for automated racking, 96 loading docks, and a 2 MW rooftop solar photovoltaic installation.',
    tags: ['Industrial', 'Logistics', 'Solar Ready'],
  },
  {
    id: 'solaris-biotech-campus',
    title: 'Solaris Research Campus',
    category: 'commercial',
    location: 'Bengaluru, Karnataka',
    area: '4,80,000 sq. ft.',
    year: '2023',
    value: '₹245 Cr',
    storeys: '4 Pavilions',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    description:
      'Four interconnected research buildings with vibration-isolated laboratory slabs, dedicated MEP penthouses, and a daylight atrium.',
    tags: ['Commercial', 'Life Sciences', 'IGBC Gold'],
  },
  {
    id: 'serenity-luxury-villas',
    title: 'Serenity Ridge Estate',
    category: 'residential',
    location: 'Hyderabad, Telangana',
    area: '3,40,000 sq. ft.',
    year: '2023',
    value: '₹165 Cr',
    storeys: '24 Residences',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description:
      'Low-density gated enclave of 24 custom villas incorporating architectural concrete, cantilevered roof overhangs, and rainwater recharge pits.',
    tags: ['Residential', 'Custom Villas', 'Architectural Concrete'],
  },
  {
    id: 'vanguard-global-hq',
    title: 'Vanguard HQ Fit-Out',
    category: 'turnkey',
    location: 'New Delhi, Delhi',
    area: '1,80,000 sq. ft.',
    year: '2025',
    value: '₹58 Cr',
    storeys: '6 Floors',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    description:
      'Fast-track six-floor corporate interior build-out anchored by a feature steel interconnecting stair and acoustic conference suites.',
    tags: ['Turnkey', 'Workplace', 'Fast-Track'],
  },
];

export const STATS_DATA: StatItem[] = [
  {
    number: 250,
    suffix: '+',
    label: 'Projects Delivered',
    sublabel: 'Commercial, residential, industrial, and civil scopes',
  },
  {
    number: 68,
    suffix: 'L+',
    label: 'Sq. Ft. Completed',
    sublabel: 'Across major Indian metropolitan corridors',
  },
  {
    number: 99.2,
    decimals: 1,
    suffix: '%',
    label: 'On-Time Handover',
    sublabel: 'Measured against contractual baseline schedules',
  },
  {
    number: 34,
    suffix: 'L+',
    label: 'Safe Work-Hours',
    sublabel: 'Zero lost-time incidents over the past 36 months',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    clientName: 'Rajesh Malhotra',
    role: 'Chief Development Officer',
    company: 'Meridian Realty Group',
    quote:
      'APEX delivered our 54-storey commercial tower three weeks ahead of schedule and within the sanctioned ₹420 Cr budget. Their site supervision and safety discipline held firm through every critical pour.',
    rating: 5,
    projectType: 'The Apex Grand Tower',
  },
  {
    id: '2',
    clientName: 'Ananya Deshmukh',
    role: 'Managing Partner',
    company: 'Vanguard Asset Advisors',
    quote:
      'From structural strengthening to final handover, APEX executed our six-floor Delhi headquarters with clear weekly BOQ reporting and zero unapproved variations.',
    rating: 5,
    projectType: 'Vanguard HQ Fit-Out',
  },
  {
    id: '3',
    clientName: 'Vikramaditya Rao',
    role: 'VP of Infrastructure',
    company: 'OmniLogistics India',
    quote:
      'Our 12,00,000 sq. ft. Bhiwandi distribution hub demanded superflat industrial slabs and wide clear spans. APEX delivered the facility cleanly and met every loading tolerance.',
    rating: 5,
    projectType: 'Nexus Logistics Park',
  },
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'ISO 9001:2015', label: 'Quality Management' },
  { name: 'ISO 45001:2018', label: 'Health & Safety' },
  { name: 'IGBC Gold', label: 'Indian Green Building Council' },
  { name: 'BIM Level 2', label: 'Digital Coordination' },
  { name: 'RERA Registered', label: 'Regulatory Compliance' },
];

export const BEFORE_AFTER_DATA = {
  before: {
    label: 'Phase 01 · Structural Framing & Site Prep',
    img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80',
    alt: 'Active commercial construction site during foundation and structural work',
  },
  after: {
    label: 'Phase 05 · Completed Commercial Tower',
    img: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1400&q=80',
    alt: 'Completed glass high-rise commercial office tower',
  },
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'site-blueprints',
    title: 'Structural Review & Site Coordination',
    tag: 'Preconstruction',
    img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Architectural plans and structural construction view',
    featured: true,
  },
  {
    id: 'core-facade',
    title: 'Glazed Facade Detailing',
    tag: 'Building Envelope',
    img: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern commercial facade structural detailing',
  },
  {
    id: 'concrete-structure',
    title: 'Concrete Frame & Formwork',
    tag: 'Superstructure',
    img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=900&q=80',
    alt: 'Architectural concrete framing on site',
  },
  {
    id: 'field-engineering',
    title: 'Field QA/QC Inspection',
    tag: 'Quality Control',
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1000&q=80',
    alt: 'Structural engineers reviewing drawings on site',
    featured: true,
  },
];
