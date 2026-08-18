import schoolCampusImg from '../assets/school_campus_infrastructure.jpg';

export const servicesData = [
  {
    id: 'excavation',
    slug: 'excavation',
    title: 'Land Mining & Excavation',
    shortDesc: 'Hydraulic excavation, site leveling, rock clearing, and foundation trench preparation for plots of all sizes.',
    path: '/services/excavation',
    image: 'https://images.unsplash.com/photo-1630288214173-a119cf823388?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Hydraulic earthmoving machinery and site excavation for foundation preparation',
    includes: [
      'Site clearing, topsoil removal, and ground leveling',
      'Hydraulic excavator and backhoe deployment',
      'Foundation trenching according to structural drawings',
      'Debris disposal and initial earth compaction'
    ]
  },
  {
    id: 'staff-deployment',
    slug: 'staff-deployment',
    title: 'Building Staff Deployment',
    shortDesc: 'Skilled civil site supervisors, verified masons, bar benders, shuttering carpenters, and construction laborers.',
    path: '/services/staff-deployment',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Dedicated civil engineers and skilled construction supervisors on active site',
    includes: [
      'Full-time civil site supervision and daily work logging',
      'Skilled bricklayers, shuttering carpenters, and bar benders',
      'Plumbing and electrical technicians for concealed installations',
      'Quality checks on mortar ratios and curing schedules'
    ]
  },
  {
    id: 'consultancy',
    slug: 'consultancy',
    title: 'Construction Consultancy',
    shortDesc: 'Independent site assessments, Bill of Quantities (BOQ) review, and structural guidance before you break ground.',
    path: '/services/consultancy',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Architectural blueprints and structural engineering consultancy review',
    includes: [
      'Itemized Bill of Quantities (BOQ) preparation and review',
      'Structural design and load calculation verification',
      'Material quantity estimation and cost budgeting',
      'Guidance on local building bye-laws and sanction processes'
    ]
  },
  {
    id: 'architectural-design',
    slug: 'architectural-design',
    title: 'Architectural Design',
    shortDesc: 'Custom residential floor plans, 3D exterior elevations, spatial layouts, and Vastu-compliant drawings.',
    path: '/services/architectural-design',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Modern residential 3D architectural design and exterior elevation layout',
    includes: [
      '2D floor plans optimized for plot dimensions and setbacks',
      'Photorealistic 3D front elevation design',
      'Structural working drawings for columns, beams, and slabs',
      'Electrical and plumbing layout schematics'
    ]
  },
  {
    id: 'interior-design',
    slug: 'interior-design',
    title: 'Interior Design',
    shortDesc: 'Modular kitchens, custom wardrobes, designer false ceilings, POP moldings, and contemporary lighting.',
    path: '/interior',
    isDedicated: true,
    image: 'https://images.unsplash.com/photo-1770135878277-73e589248b43?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Factory finished modern modular kitchen with quartz island countertop',
    includes: [
      'Factory-finished modular kitchen layout and cabinet planning',
      'Custom floor-to-ceiling bedroom wardrobes',
      'Gypsum false ceiling design with concealed warm LED cove lighting',
      'Wall panelling, texture painting, and surface finishing'
    ]
  },
  {
    id: 'crane-services',
    slug: 'crane-services',
    title: 'Crane Services',
    shortDesc: 'Mobile crane, boom lift, and builder hoist deployment for heavy girder placement and multi-story material lifts.',
    path: '/services/crane-services',
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Heavy equipment hoist and crane deployment for multi-story construction',
    includes: [
      'Mobile crane deployment for heavy structural elements',
      'Material hoist setup for vertical transport on multi-story plots',
      'Experienced equipment operators on site',
      'Safe rigging and lifting of precast elements and steel girders'
    ]
  },
  {
    id: 'bhumi-pujan',
    slug: 'bhumi-pujan',
    title: 'Bhumi Pujan',
    shortDesc: 'Traditional Vedic ground-breaking arrangements, ritual site prep, and auspicious foundation stone laying.',
    path: '/services/bhumi-pujan',
    image: 'https://images.unsplash.com/photo-1609137144822-4217f22521c7?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Site preparation and ground clearing for traditional Vedic foundation stone laying',
    includes: [
      'Site clearing and ceremonial pit preparation in Ishanya (North-East) corner',
      'Traditional mandap and seating coordination',
      'Sacred corner brick laying arrangement with structural alignment',
      'Coordination for family and site team ceremonies'
    ]
  },
  {
    id: 'modular-kitchen',
    slug: 'modular-kitchen',
    title: 'Modular Kitchen Installation',
    shortDesc: 'Water-resistant marine plywood carcasses, soft-close hardware, granite/quartz countertops, and chimney conduits.',
    path: '/services/modular-kitchen',
    image: 'https://images.unsplash.com/photo-1770135878277-73e589248b43?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Premium factory assembled modular kitchen with soft-close drawers and quartz countertop',
    includes: [
      'Precision on-site laser measurement and modular cabinet layout',
      'BWP / BWR grade marine plywood shutters with acrylic/laminate finish',
      'Soft-close drawer tandem boxes and corner carousels',
      'Sink, faucet, cooktop, and chimney installation support'
    ]
  },
  {
    id: 'solar-installation',
    slug: 'solar-installation',
    title: 'Solar Installation',
    shortDesc: 'Rooftop on-grid and hybrid solar power setups, galvanized mounting structures, and net-metering preparation.',
    path: '/services/solar-installation',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Rooftop on-grid photovoltaic solar panel system installation',
    includes: [
      'Rooftop shadow analysis and panel capacity calculation',
      'Galvanized steel structure installation on terrace',
      'Tier-1 solar panels and inverter wiring integration',
      'Concealed conduit routing to main distribution box'
    ]
  },
  {
    id: 'schools',
    slug: 'schools',
    title: 'Construction for Schools',
    shortDesc: 'Classroom blocks, administrative wings, wide staircases, safety railings, and durable institutional finishes.',
    path: '/schools',
    isDedicated: true,
    image: schoolCampusImg,
    imageAlt: 'Modern educational school campus and college building infrastructure',
    includes: [
      'Large-span classroom structural framing with natural ventilation',
      'Wide corridors, fire-compliant staircases, and safety railings',
      'Durable vitrified and anti-skid flooring for high foot traffic',
      'Administrative offices, library, and laboratory room layouts'
    ]
  },
  {
    id: 'hospitals',
    slug: 'hospitals',
    title: 'Construction for Hospitals',
    shortDesc: 'Clinics, nursing homes, OPD/IPD wards, medical gas pipeline conduits, and clean-finish healthcare interiors.',
    path: '/hospitals',
    isDedicated: true,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Modern healthcare clinic and hospital interior partitioning fitout',
    includes: [
      'Partitioning for consultation rooms, triage, and patient wards',
      'Concealed routing for medical gas and emergency electrical lines',
      'Anti-bacterial wall finishes and easy-to-sanitize seamless flooring',
      'Stretcher-accessible ramps, wide doorways, and generator backup conduits'
    ]
  },
  {
    id: 'material-supply',
    slug: 'material-supply',
    title: 'Material Supply',
    shortDesc: 'Direct procurement of certified cement brands, Fe550 TMT steel rebars, 1st-class kiln bricks, and river sand.',
    path: '/services/material-supply',
    image: 'https://images.unsplash.com/photo-1722827908823-823af0bd191f?auto=format&fit=crop&w=1200&q=75',
    imageAlt: 'Direct wholesale certified construction materials, kiln bricks and steel rebars',
    includes: [
      'First-class red clay kiln bricks delivered in bulk',
      'UltraTech, ACC, and Birla cement grades (PPC / OPC)',
      'Kamdhenu, Jindal, and equivalent Fe550 certified TMT steel',
      'Coarse river sand and 10mm/20mm blue metal granite aggregates'
    ]
  }
];
