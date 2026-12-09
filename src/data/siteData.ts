export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
  source?: 'website' | 'brochure';
  verifiedStatus?: 'verified' | 'pending_client_approval';
}

export interface TeamMember {
  id: string;
  name: string;
  nickname?: string;
  role: string;
  experienceYears: number;
  qualifications?: string;
  bio: string;
  image: string;
  email?: string;
  linkedin?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  client?: string;
  sector: string;
  status: 'Completed' | 'Current';
  value?: string;
  duration?: string;
  heroImage: string;
  galleryImages: string[];
  summary: string;
  scopeOfWorks: string[];
  uniqueFeatures?: string[];
  technicalMetrics: { label: string; value: string }[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  heroImage: string;
  galleryImages: string[];
  keyFeatures: string[];
  technicalDetails?: { title: string; content: string }[];
  relatedProjects: string[];
  priorityOrder: number;
}

export interface JobListing {
  id: string;
  title: string;
  employmentType: string;
  salary: string;
  training: string;
  requirements: string[];
  responsibilities: string[];
  status: 'Active' | 'Ongoing Need';
}

export const COMPANY_PROFILE = {
  name: 'ZNB Construction Ltd',
  established: 2013,
  location: 'Manchester, United Kingdom',
  coverage: 'Specialist construction works throughout the UK',
  description:
    'Established in Manchester in 2013, ZNB Construction Ltd delivers specialist construction works throughout the UK. We provide full slipform packages, reinforced concrete works, formwork, reinforcement fixing, concrete placing and finishing, and skilled site operatives.\n\nOur experienced management and site teams work closely with principal contractors to deliver safe, coordinated works, with an uncompromising focus on safety, quality, reliability, and meeting project programmes.',
  aboutOverview:
    'Established in Manchester in 2013, ZNB Construction Ltd provides specialist reinforced concrete and full slipform solutions across the UK construction, manufacturing, and infrastructure sectors. Drawing on extensive technical expertise and advanced plant, we deliver tailor-made packages engineered to rigorous architectural specifications.\n\nFrom early foundational projects in Greater Manchester, we expanded nationwide, building trusted delivery partnerships with prominent Tier-1 contractors including Heyrod, Laing O’Rourke, Morrisroe, Tide Construction, and Vermont.',
  familyAndSafety:
    'As a family-run business, personal integrity and mutual respect underpin every contract. Safety is paramount across all operations, protecting the welfare of our operatives, site teams, and client personnel. We adopt a smart, methodical approach to execution, getting critical elements right the first time to eliminate costly post-pour remedial delays.',
  mission:
    "ZNB Construction Ltd's mission is to deliver premier reinforced concrete, full slipform packages, and high-tolerance finishing throughout the United Kingdom. We combine seasoned site leadership, meticulous engineering controls, and proactive communication to deliver complex schemes safely, efficiently, and ahead of programme.",
  vision:
    'Our vision is to be the UK’s most trusted specialist contractor for high-rise vertical slipform packages and structural reinforced concrete frames, recognized for first-time accuracy, uncompromised safety compliance, and agile response in time-critical emergency situations.',
  contact: {
    company: 'ZNB Construction Ltd',
    office: '0161 914 6621',
    mobile: '07733113812',
    emails: [
      {
        address: 'enquiries@znbconstruction.co.uk',
        label: 'Commercial & Tender Enquiries',
        verified: true,
      },
    ],
    primaryEmail: 'enquiries@znbconstruction.co.uk',
    address: {
      line1: '32 Mersey Bank Avenue',
      city: 'Manchester',
      postcode: 'M21 7NN',
      country: 'United Kingdom',
    },
    website: 'https://znbconstruction.co.uk/',
    linkedin: 'https://uk.linkedin.com/company/www.znbconstruction.co.uk',
  },
  accreditations: {
    chasMembershipNo: '170693',
    chasScheme: 'SSIP Approved: Contractor [CDM]',
    chasCertNumber: 'B3890D2C-8E92-4252-A226-B44705F1BCCD',
    chasValidUntil: '22/08/2027',
    chasDateOfIssue: '04/08/2026',
    chasCertPath: '/assets/Certificate_Standard_GB.pdf',
    standardGbCertPath: '/assets/Certificate_Standard_GB.pdf',
    chasPreviewImage: '/assets/chas-certificate-preview.png',
  },
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'full-slipform-packages',
    slug: 'full-slipform-packages',
    title: 'Full Slipform Packages',
    shortDescription:
      'Principal specialist contractor delivering complete turnkey slipform packages for high-rise vertical cores and towers, including rig erection, reinforcement fixing, concrete placement, and controlled dismantling.',
    fullDescription:
      'ZNB Construction Ltd operates as a principal specialist contractor undertaking full slipform packages for complex multi-storey residential towers, commercial cores, and major infrastructure across the United Kingdom.\n\nWe coordinate the complete vertical climbing operation under strict engineering supervision: from pre-construction methodology and hydraulic rig design through ground-level assembly, reinforcement fixing, continuous 24-hour concrete pouring and compaction, laser verticality alignment, and controlled crane-assisted dismantling. Our turnkey capability guarantees seamless core progression ahead of programme.',
    iconName: 'Building2',
    heroImage: '/assets/final-watkin-road-wembley.jpg',
    galleryImages: [
      '/assets/rockingham/01_Hero_Slipform_Progress.webp',
      '/assets/rockingham/05_Slipform_Climb.webp',
      '/assets/rockingham/07_Rig_Dismantling.webp',
      '/assets/page_8_asset_1.jpg',
    ],
    priorityOrder: 1,
    keyFeatures: [
      'Turnkey slipform rig erection and precision crane dismantling',
      'Continuous 24-hour cycle coordination and concrete placement',
      'Dedicated slipform reinforcement fixing teams & cast-in embeds',
      'Integrated working decks, weather screens & trailing scaffold platforms',
      'Laser-guided plumb alignment and strict verticality monitoring',
      'Full package delivery under experienced site managers and safety officers',
      'Proven core delivery up to 50 storeys ahead of programme',
    ],
    technicalDetails: [
      {
        title: 'Complete Package Responsibility',
        content:
          'ZNB undertakes full contractual responsibility for the slipform operation. We manage the synchronized hydraulic jack climb cycles, concrete supply logistics, climbing platforms, embedded plates, and continuous trailing platform finishing.',
      },
      {
        title: 'Proven Core Achievements',
        content:
          'Our portfolio includes landmark vertical structures: India Street Glasgow (3 slipform cores & full RC frame for Watkin Jones Group), Watkin Road Wembley (27 and 21 storeys for HG Construction), Rockingham Street London (24 storeys beside live rail), Croydon (50 and 35 storeys), X1 Media City (twin 27-storey cores), St Michaels Manchester (core completed ahead of programme), and Stoke-on-Trent (34 and 27-storey cores).',
      },
    ],
    relatedProjects: ['india-street-glasgow', 'watkin-road-wembley', 'rockingham-street-london', 'x1-media-city', 'croydon-london'],
  },
  {
    id: 'reinforced-concrete-frames',
    slug: 'reinforced-concrete-frames',
    title: 'Reinforced Concrete Frames',
    shortDescription:
      'Turnkey multi-storey RC frame construction including foundation rafts, transfer slabs, columns, shear walls, and post-tensioned superstructure floors.',
    fullDescription:
      'ZNB Construction delivers complete reinforced concrete frames engineered to demanding architectural tolerances. We manage the complete cycle of structural works — integrating proprietary formwork systems, dense steel reinforcement cages, high-specification concrete pumping, and post-tensioning installations to maintain strict multi-storey construction programmes.',
    iconName: 'Layers',
    heroImage: '/assets/page_1_asset_3.jpg',
    galleryImages: [
      '/assets/Installation-2.jpg',
      '/assets/page_5_asset_1.jpg',
      '/assets/installation-3.jpg',
      '/assets/About-1.jpg',
    ],
    priorityOrder: 2,
    keyFeatures: [
      'Multi-storey reinforced concrete superstructure construction',
      'Post-tensioned (PT) suspended floor slabs & heavy transfer structures',
      'In-situ and precast columns, shear walls & stair core integration',
      'Heavy-duty falsework and propping schemes engineered to safety standards',
      'Systematic pour sequences, test cubes, and strike-time validation',
    ],
    technicalDetails: [
      {
        title: 'Structural Execution',
        content:
          'Our site teams coordinate crane hook-time, concrete truck rotation, and cold-joint preparation to maintain consistent cycle times per storey, ensuring structural integrity and rapid progression.',
      },
    ],
    relatedProjects: ['x1-media-city', 'mecd-manchester', 'wirral-waters', 'island-quarter', 'pall-mall'],
  },
  {
    id: 'formwork-and-shuttering',
    slug: 'formwork-and-shuttering',
    title: 'Formwork and Shuttering',
    shortDescription:
      'Comprehensive formwork installation for foundations, columns, retaining walls, core walls, and suspended slabs using modular panel and traditional timber systems.',
    fullDescription:
      'Precision formwork is the foundation of high-quality concrete. ZNB delivers robust shuttering solutions across foundations, retaining walls, columns, transfer beams, and floor slabs. Our skilled carpenters combine proprietary modular systems (Doka, Peri, RMD Kwikform) with bespoke timber fabrication to achieve accurate alignment, watertight joints, and safe concrete pressure retention.',
    iconName: 'Grid',
    heroImage: '/assets/Installation-2.jpg',
    galleryImages: [
      '/assets/page_5_asset_1.jpg',
      '/assets/page_12_asset_3.jpg',
      '/assets/About-2.jpg',
    ],
    priorityOrder: 3,
    keyFeatures: [
      'Modular panel and column formwork systems for rapid cycle times',
      'Bespoke timber carpentry for complex architectural profiles',
      'Heavy-duty table forms and beam shoring assemblies',
      'Engineered release agents for clean strike finishes',
      'Strict pre-pour checks for plumb, squareness, and tie integrity',
    ],
    relatedProjects: ['mecd-manchester', 'wirral-waters', 'pall-mall'],
  },
  {
    id: 'steel-fixing',
    slug: 'steel-fixing',
    title: 'Steel Fixing',
    shortDescription:
      'Precision installation of high-yield reinforcement bar, prefabricated cages, ground beams, and welded fabric mesh to BS 8666 and project schedules.',
    fullDescription:
      'ZNB provides highly experienced steel fixers for all structural concrete elements. We maintain strict compliance with structural bending schedules, cover spacer requirements, lap lengths, and tying integrity, ensuring seamless inspection sign-off by structural clerks of works across complex civil and multi-storey builds.',
    iconName: 'Wrench',
    heroImage: '/assets/steel-fixing-rebar.jpg',
    galleryImages: [
      '/assets/installation-3.jpg',
      '/assets/page_5_asset_1.jpg',
      '/assets/About-1.jpg',
    ],
    priorityOrder: 4,
    keyFeatures: [
      'Reinforcement bar and fabric mesh installation to BS 8666',
      'Heavy cage assembly for pile caps, ground beams, and transfer decks',
      'Slipform starter bars, shear links, and coupler connections',
      'Exact concrete cover maintenance using approved heavy-duty spacers',
      'Post-tensioning ducting and anchorage pocket coordination',
    ],
    relatedProjects: ['mecd-manchester', 'x1-media-city', 'st-michaels-manchester'],
  },
  {
    id: 'concrete-placing-and-finishing',
    slug: 'concrete-placing-and-finishing',
    title: 'Concrete Placing and Finishing',
    shortDescription:
      'Specialist placing, compaction, power floating, easy floating, tamping, and textured brushed finishes for commercial slabs, external yards, and retail spaces.',
    fullDescription:
      'ZNB offers specialist concrete placing and finishing teams trained to deliver precise tolerances. Operating with boom pumps and static lines, our operatives manage the entire pour process: laser screeding, poker compaction, and time-sensitive surface finishing.\n\nWe provide hand-operated and ride-on power floating to achieve smooth, durable warehouse and retail floors, alongside easy floating, tamped industrial surfaces, and textured brushed finishes for external roadways, car parks, and loading bays.',
    iconName: 'Sparkles',
    heroImage: '/assets/float-1.jpg',
    galleryImages: [
      '/assets/brush-1.jpg',
      '/assets/dry-1.jpg',
      '/assets/installation-3.jpg',
      '/assets/PHOTO-2025-08-27-11-26-19-1024x725.jpg',
    ],
    priorityOrder: 5,
    keyFeatures: [
      'Boom pump and static line pour management',
      'Precision mechanical screeding and internal poker compaction',
      'Power floating (ride-on and walk-behind) for commercial floors',
      'Textured wire-brushed finishes for non-slip external yards and car parks',
      'Curing compound application and joint cutting within critical windows',
    ],
    technicalDetails: [
      {
        title: 'Power Floating',
        content:
          'Utilising ride-on and walk-behind machines, our finishers monitor setting times to achieve high surface regularity ratings specified for commercial, industrial, and logistics facilities.',
      },
      {
        title: 'Brushed and Tamped Finishes',
        content:
          'For external slabs, service yards, and access ramps, we apply uniform brushed textures to guarantee vehicular traction and efficient surface water drainage.',
      },
    ],
    relatedProjects: ['x1-media-city', 'mecd-manchester', 'island-quarter', 'wirral-waters'],
  },
  {
    id: 'groundworks-and-foundations',
    slug: 'groundworks-and-foundations',
    title: 'Groundworks and Foundations',
    shortDescription:
      'Substructure packages including piling mats, pile cap construction, ground beams, underground drainage solutions, and basement waterproofing.',
    fullDescription:
      'ZNB executes comprehensive substructure and groundworks packages to take developments out of the ground safely and efficiently. We coordinate excavation, piling mat preparation, reinforcement fixing, and concrete placement for heavy raft foundations, grade-3 watertight basements, contiguous piled walls, capping beams, and underground drainage networks.',
    iconName: 'HardHat',
    heroImage: '/assets/page_2_asset_1.jpg',
    galleryImages: [
      '/assets/page_6_asset_1.jpg',
      '/assets/About-2.jpg',
    ],
    priorityOrder: 6,
    keyFeatures: [
      'Engineered piling mats and crane platform stabilization',
      'Comprehensive groundworks, drainage, and utility trenching',
      'Grade 3 waterproof basement foundations and gas barrier membranes',
      'Pile cropping, pile cap construction, and ground beam grids',
      'Reinforced concrete capping beams for contiguous piled wall retention',
    ],
    relatedProjects: ['wirral-waters', 'pall-mall', 'mecd-manchester', 'stoke-on-trent'],
  },
  {
    id: 'concrete-repairs-and-making-good',
    slug: 'concrete-repairs-and-making-good',
    title: 'Concrete Repairs and Making Good',
    shortDescription:
      'Specialist structural repairs, rapid remedial works, honeycombing resolution, grout run repairs, and emergency "Save a Slab" intervention nationwide.',
    fullDescription:
      'Unforeseen issues during concrete installation — such as misjudged mixes, honeycombing, grout loss, or premature setting — require immediate, specialist intervention. Because concrete hardens rapidly, timely remedial action prevents costly structural condemnations.\n\nZNB provides rapid-response teams equipped with structural mortars, polymer-modified fairing coats, and surface grinding equipment to make good imperfections, salvage threatened pours, and restore structural and aesthetic compliance.',
    iconName: 'AlertTriangle',
    heroImage: '/assets/concrete-repairs.jpg',
    galleryImages: [
      '/assets/response-3.jpg',
      '/assets/response.jpg',
      '/assets/safety.jpg',
    ],
    priorityOrder: 7,
    keyFeatures: [
      'Rapid-deployment repair teams on standby nationwide',
      'Emergency remedial works for honeycombing, cold joints, and grout runs',
      'Dedicated "Save a Slab" urgent pour salvage and problem resolution',
      'Polymer-modified mortar repairs and structural fairing coats',
      'Diamond grinding and floor levelling for surface regularity',
    ],
    technicalDetails: [
      {
        title: 'Emergency Remedial Response',
        content:
          'When plant breakdowns or batching delays threaten an active pour, our experienced managers and operatives deploy fast to preserve slab integrity and prevent cold joints.',
      },
    ],
    relatedProjects: ['x1-media-city', 'mecd-manchester'],
  },
  {
    id: 'skilled-labour-and-operative-supply',
    slug: 'skilled-labour-and-operative-supply',
    title: 'Skilled Labour and Operative Supply',
    shortDescription:
      'Nationwide supply of fully vetted, CSCS-qualified concrete finishers, steel fixers, shuttering carpenters, pump operators, and SSSTS site supervisors.',
    fullDescription:
      'ZNB supplies experienced, reliable tradesmen and site supervisors to support contractors across the UK. Every operative is fully safety-trained, CSCS-carded, and equipped with full PPE. Whether you need a specialist power-float crew for an urgent pour or structured trade gangs for multi-month RC frame packages, our workforce integrates seamlessly with your site operations.',
    iconName: 'Users',
    heroImage: '/assets/site-operative-3.jpg',
    galleryImages: [
      '/assets/site-operative.jpg',
      '/assets/supply.jpg',
      '/assets/safety.jpg',
      '/assets/PHOTO-2025-08-27-11-26-19-1024x725.jpg',
    ],
    priorityOrder: 8,
    keyFeatures: [
      'Experienced concrete finishers and ride-on power float operators',
      'Skilled steel fixers (NVQ Level 2/3) and shuttering carpenters',
      'SSSTS and SMSTS qualified site supervisors and banksmen',
      '100% CSCS-carded workforce with verified right-to-work credentials',
      'Flexible deployment for short-term surges and long-term project gangs',
    ],
    relatedProjects: ['rockingham-street-london', 'x1-media-city', 'croydon-london', 'new-bailey'],
  },
];

export const PROJECTS_DATA: CaseStudy[] = [
  {
    id: 'india-street-glasgow',
    title: 'India Street, Glasgow',
    location: 'India Street, Glasgow, Scotland',
    client: 'Watkin Jones Group',
    sector: 'Student Living Schemes & Purpose-Built Student Accommodation',
    status: 'Completed',
    value: '591 Vita Student Apartments across 19 Storeys',
    duration: 'Full RC Package (3 Cores & Slabs)',
    heroImage: '/assets/india-street-glasgow.jpg',
    galleryImages: [
      '/assets/india-street-glasgow.jpg',
    ],
    summary:
      'ZNB Construction completed the full reinforced concrete works for the purpose-built student accommodation (PBSA) development on India Street, Glasgow.\n\nThe 19-storey landmark scheme comprises 591 Vita Student studio apartments, spanning an expansive gross internal area of 18,450 m². Our comprehensive package covered formwork, reinforcement fixing, concrete placing and finishing, incorporating three slipform cores alongside the building’s reinforced concrete floor slabs.\n\nThe project highlights ZNB’s proven capability to deliver complete reinforced concrete packages and multi-core slipform schemes for high-rise developments across the UK.',
    scopeOfWorks: [
      'Construction of three synchronized vertical slipform cores up to 19 storeys',
      'Full formwork and falsework installation across 18,450 m² of building area',
      'High-yield reinforcement steel fixing for shear cores, columns, and slabs',
      'Concrete placing and power-float finishing for reinforced concrete floor slabs',
      'Continuous 24-hour slipform ascent and integrated trailing platform finishing',
      'Dedicated on-site supervision, optical plumbing, and strict quality assurance',
    ],
    technicalMetrics: [
      { label: 'Location', value: 'India Street, Glasgow' },
      { label: 'Client', value: 'Watkin Jones Group' },
      { label: 'Height', value: '19 Storeys' },
      { label: 'Floor Area', value: '18,450 m²' },
      { label: 'Cores', value: '3 Slipform Cores' },
      { label: 'Development', value: '591 Vita Student Beds' },
      { label: 'ZNB Scope', value: 'Full RC Works (Cores & Slabs)' },
    ],
  },
  {
    id: 'watkin-road-wembley',
    title: 'Watkin Road, Wembley',
    location: 'Watkin Road, Wembley, London',
    client: 'HG Construction',
    sector: 'Student Living Schemes & High-Rise Commercial',
    status: 'Completed',
    value: '609 Student Beds across 27 & 21 Storeys',
    duration: 'Completed Scheme',
    heroImage: '/assets/watkin-road-wembley-1.jpg',
    galleryImages: [
      '/assets/watkin-road-wembley-1.jpg',
      '/assets/watkin-road-wembley-2.jpg',
      '/assets/watkin-road-wembley-3.jpg',
      '/assets/watkin-road-wembley-4.jpg',
    ],
    summary:
      'ZNB Construction was appointed to deliver the full slipform package for HG Construction at Watkin Road, Wembley. The high-profile development provides 609 student beds across two residential towers of 27 and 21 storeys, alongside communal amenities and 15,000 sq ft of commercial space.\n\nLocated close to Wembley Stadium, this constrained urban site demands precision logistical planning for deliveries, access, and work sequencing. Close ongoing coordination with HG Construction ensures seamless integration of our continuous vertical slipform climbing operations with the wider construction programme. The scheme further solidifies our long-standing working relationship with HG Construction and highlights ZNB’s Tier-1 expertise in specialist high-rise slipform packages.',
    scopeOfWorks: [
      'Slipform rig assembly and ground-level hydraulic rig setup',
      'Continuous reinforcement fixing and prefabricated rebar placement',
      'High-specification concrete placing and poker compaction',
      'Continuous 24/7 slipform climbing operations with strict verticality monitoring',
      'Integrated trailing scaffold platforms and monolithic concrete finishing',
      'Controlled crane-assisted slipform rig dismantling',
      'Dedicated on-site supervision and full safety management throughout',
    ],
    technicalMetrics: [
      { label: 'Client', value: 'HG Construction' },
      { label: 'Location', value: 'Wembley, London' },
      { label: 'Tower Heights', value: '27 & 21 Storeys' },
      { label: 'Development', value: '609 Student Beds' },
      { label: 'Commercial Space', value: '15,000 sq ft' },
      { label: 'ZNB Scope', value: 'Full Slipform Package' },
    ],
  },
  {
    id: 'rockingham-street-london',
    title: 'Rockingham Street, Elephant & Castle',
    location: 'Elephant & Castle, London',
    client: 'Tier-1 Main Contractor Package',
    sector: 'Student Accommodation & Rail Infrastructure',
    status: 'Completed',
    value: '24-Storey RC Core Package',
    heroImage: '/assets/rockingham/01_Hero_Slipform_Progress.webp',
    galleryImages: [
      '/assets/rockingham/01_Hero_Slipform_Progress.webp',
      '/assets/rockingham/02_Rig_Assembly.webp',
      '/assets/rockingham/03_Rig_Formwork_Setup.webp',
      '/assets/rockingham/04_Reinforcement_and_Rig.webp',
      '/assets/rockingham/05_Slipform_Climb.webp',
      '/assets/rockingham/06_Core_Progress.webp',
      '/assets/rockingham/07_Rig_Dismantling.webp',
      '/assets/rockingham/08_Core_Level_22.webp',
      '/assets/rockingham/09_Core_Climb_Blue_Sky.webp',
      '/assets/rockingham/10_Final_Core_and_Crane.webp',
    ],
    summary:
      'A 24-storey student accommodation development situated on a highly constrained triangular brownfield site adjacent to a live railway viaduct in Elephant & Castle, repurposing three Network Rail arches.\n\nZNB Construction Ltd delivered specialist expertise and trade operatives throughout the full slipform cycle, executing rig assembly at ground level, continuous reinforcement fixing, concrete placement and compaction, trailing platform finishing, level adaptations, and final crane dismantling.',
    scopeOfWorks: [
      'Ground-level assembly and erection of the hydraulic slipform rig',
      'Continuous steel reinforcement installation and fixing throughout climb',
      'Precision concrete placement, poker compaction, and trailing platform finishing',
      'Level adaptations, overrun columns, and Macalloy bar installations',
      'Core grillage access anchors, free-issue platforms, and Haki stair systems',
      'Experienced slipform supervision and round-the-clock shift management',
      'Final dismantling of the slipform rig and crane coordination',
    ],
    technicalMetrics: [
      { label: 'Storeys', value: '24 Storeys' },
      { label: 'Student Units', value: '244 Beds' },
      { label: 'Site Proximity', value: 'Live Rail Viaduct' },
      { label: 'Repurposed Space', value: '3 Rail Arches' },
      { label: 'Package Scope', value: 'Full Slipform Cycle' },
      { label: 'Delivery', value: 'Erection to Dismantle' },
    ],
  },
  {
    id: 'x1-media-city',
    title: 'X1 Media City, Salford Quays (Towers 1 & 2)',
    location: 'Salford Quays, Manchester',
    client: 'Vermont',
    sector: 'High-Rise Residential & Commercial',
    status: 'Completed',
    value: 'Approx £100m Overall Scheme',
    duration: '110 weeks',
    heroImage: '/assets/x1-1024x777.jpg',
    galleryImages: [
      '/assets/page_4_asset_1.jpg',
      '/assets/page_1_asset_2.jpg',
      '/assets/installation-3.jpg',
    ],
    summary:
      'Concrete placing and finishing works for a single-storey basement and two 27-storey residential towers in the heart of Media City, Salford Quays. The scheme delivers 550 apartments, ground-floor commercial space, and a 100-vehicle car park within a contiguous piled perimeter basement.',
    scopeOfWorks: [
      'Reinforced concrete capping beam construction',
      'Basement foundation raft and floor slab construction',
      'Reinforced concrete podium slab',
      'Two 27-storey slip-formed vertical cores',
      'In-situ concrete column construction',
      'Placing and finishing 7,500 m³ of post-tensioned suspended superstructure slabs',
    ],
    technicalMetrics: [
      { label: 'Tower Heights', value: 'Two 27-Storey Towers' },
      { label: 'Apartments', value: '550 Units' },
      { label: 'PT Slabs Placed', value: '7,500 m³' },
      { label: 'Slipform Cores', value: '2nr 27-Storey Cores' },
      { label: 'Basement Parking', value: '100 Spaces' },
      { label: 'Contractor', value: 'Vermont' },
    ],
  },
  {
    id: 'mecd-manchester',
    title: 'Manchester Engineering Campus Development (MECD)',
    location: 'Booth Street East, Manchester',
    client: 'Expanded (Laing O’Rourke)',
    sector: 'Higher Education & Research Facility',
    status: 'Completed',
    value: '£35m Concrete Contract (£400m+ Overall Investment)',
    duration: '30 months',
    heroImage: '/assets/page_5_asset_1.jpg',
    galleryImages: [
      '/assets/mecd-300x240.jpg',
      '/assets/Installation-2.jpg',
      '/assets/page_12_asset_3.jpg',
    ],
    summary:
      'Concrete installation works for one of the largest single higher education construction projects in the UK, creating over 76,000 m² of academic and research space. The structural concrete works encompassed two grade-3 basements separated by a live culvert, an eight-storey superstructure with post-tensioned slabs, four large cores, 36,000 m³ of structural concrete, and over 4,500 tonnes of reinforcement.',
    scopeOfWorks: [
      'Four large jump-form cores with high-specification exposed finish',
      'Two independent grade-3 watertight basements with contiguous piled walls',
      'Placing 36,000 m³ of structural concrete',
      'Installation of over 4,500 tonnes of high-yield steel reinforcement',
      'Coordination of 46,000 m² of falsework alongside post-tensioned floor slabs',
    ],
    technicalMetrics: [
      { label: 'Overall Scheme', value: '£400m+ Investment' },
      { label: 'Concrete Contract', value: '£35m (Expanded)' },
      { label: 'Floor Space', value: '76,000 m²' },
      { label: 'Structural Concrete', value: '36,000 m³' },
      { label: 'Reinforcement Steel', value: 'Over 4,500t' },
      { label: 'Falsework Area', value: '46,000 m²' },
    ],
  },
  {
    id: 'wirral-waters',
    title: 'Wirral Waters, Birkenhead',
    location: 'Birkenhead, Wirral Waterfront',
    sector: 'Waterfront Residential Regeneration',
    status: 'Completed',
    heroImage: '/assets/page_6_asset_1.jpg',
    galleryImages: [
      '/assets/installation-3.jpg',
      '/assets/About-2.jpg',
    ],
    summary:
      'Major waterfront residential regeneration scheme comprising six apartment blocks delivering 500 residential units. ZNB Construction delivered the engineered piling mats, comprehensive groundworks, subterranean drainage networks, and two reinforced concrete frames utilizing post-tensioned suspended floor slabs alongside the installation of precast concrete columns, stairs, and vertical lift shafts.',
    scopeOfWorks: [
      'Supply and installation of heavy-duty engineered piling mats',
      'Comprehensive substructure groundworks and drainage solutions',
      'Reinforced concrete foundations and substructure slabs',
      'Construction of two reinforced concrete frames with post-tensioned suspended slabs',
      'Installation of precast columns, stairs, and vertical shafts across 6 blocks',
    ],
    technicalMetrics: [
      { label: 'Apartments', value: '500 Apartments' },
      { label: 'Blocks Delivered', value: '6 Residential Blocks' },
      { label: 'RC Frames', value: '2 R.C Frames' },
      { label: 'Slab Engineering', value: 'Post-Tensioned Suspended' },
    ],
  },
  {
    id: 'pall-mall',
    title: 'Pall Mall, Liverpool City Centre',
    location: 'Pall Mall, Liverpool City Centre',
    sector: 'High-Rise Residential Scheme',
    status: 'Completed',
    heroImage: '/assets/page_7_asset_2.jpg',
    galleryImages: [
      '/assets/About-1.jpg',
      '/assets/page_12_asset_3.jpg',
    ],
    summary:
      'City-centre residential scheme comprising a 22-storey residential tower and an adjoining 10-storey lower block accommodating 336 apartments. ZNB executed the complete substructure package, including piling platform preparation, deep drainage systems, foundation works, and two multi-storey reinforced concrete frames with post-tensioned suspended floor slabs and precast vertical elements.',
    scopeOfWorks: [
      'Site preparation, piling mats, and deep drainage installation',
      'Substructure reinforced concrete works and foundation tie beams',
      'RC frame construction for a 22-storey tower and 10-storey podium block',
      'Post-tensioned suspended slabs across all upper storeys',
      'Installation of precast structural columns, stair flights, and core shafts',
    ],
    technicalMetrics: [
      { label: 'Tower Element', value: '22 Storeys' },
      { label: 'Podium Block', value: '10 Storeys' },
      { label: 'Apartments', value: '336 Units' },
      { label: 'RC Frames', value: '2 R.C Frames' },
    ],
  },
  {
    id: 'island-quarter',
    title: 'Island Quarter, Nottingham',
    location: 'Nottingham City Centre',
    sector: 'Student Living & Mixed-Use',
    status: 'Completed',
    heroImage: '/assets/page_5_asset_1.jpg',
    galleryImages: [
      '/assets/page_5_asset_1.jpg',
      '/assets/About-1.jpg',
    ],
    summary:
      'Extensive student accommodation development comprising three residential blocks ranging between 8 and 12 storeys, providing 693 student living units. ZNB completed the reinforced concrete frame packages, incorporating structural columns, shear walls, and suspended floor slabs.',
    scopeOfWorks: [
      'Reinforced concrete works to three blocks ranging from 8 to 12 floors',
      'Structural columns, core shear walls, and suspended floor slabs',
      'Concrete placing and power-float finishing throughout',
    ],
    technicalMetrics: [
      { label: 'Student Living', value: '693 Beds' },
      { label: 'Blocks', value: '3 Blocks' },
      { label: 'Storeys', value: '8 to 12 Storeys' },
      { label: 'Location', value: 'Nottingham' },
    ],
  },
  {
    id: 'croydon-london',
    title: 'Croydon Twin Towers, London',
    location: 'Croydon, Greater London',
    sector: 'Build-to-Rent (BTR) High-Rise Scheme',
    status: 'Completed',
    heroImage: '/assets/page_1_asset_3.jpg',
    galleryImages: [
      '/assets/page_1_asset_3.jpg',
      '/assets/float-1.jpg',
    ],
    summary:
      'High-density Build-to-Rent (BTR) scheme delivering 817 one-bedroom and studio apartments across twin towers. ZNB executed the full vertical slipform packages for two major cores climbing to 50 storeys and 35 storeys, together with the installation of floor slabs and stairs to create intermediate levels.',
    scopeOfWorks: [
      'Full slipform package for 50-storey primary tower core',
      'Full slipform package for 35-storey secondary tower core',
      'Installation of reinforced concrete slabs and stairs for intermediate levels',
      'Continuous slipform supervision and trailing platform finishing',
    ],
    technicalMetrics: [
      { label: 'Primary Core', value: '50 Storeys Slipform' },
      { label: 'Secondary Core', value: '35 Storeys Slipform' },
      { label: 'BTR Units', value: '817 Apartments' },
      { label: 'Typology', value: 'Twin Tower Skyscraper' },
    ],
  },
  {
    id: 'st-michaels-manchester',
    title: 'St Michael’s, Manchester City Centre',
    location: 'Manchester City Centre',
    sector: 'Landmark Mixed-Use Regeneration',
    status: 'Completed',
    heroImage: '/assets/page_1_asset_2.jpg',
    galleryImages: [
      '/assets/page_1_asset_2.jpg',
      '/assets/Installation-2.jpg',
    ],
    summary:
      'Landmark city-centre development featuring one of the largest single slipform cores delivered by ZNB Construction Ltd. Following completion of the vertical slip ahead of programme, ZNB progressed into the delivery of the 11-storey reinforced concrete frame with post-tensioned slabs.',
    scopeOfWorks: [
      'Mega vertical core slipform package completed ahead of programme',
      '11-storey reinforced concrete frame construction',
      'Post-tensioned design suspended slabs and core integration',
    ],
    technicalMetrics: [
      { label: 'Slipform Core', value: 'Delivered Ahead of Programme' },
      { label: 'RC Frame', value: '11-Storey Superstructure' },
      { label: 'Slab Engineering', value: 'Post-Tensioned Slabs' },
      { label: 'Location', value: 'Manchester Centre' },
    ],
  },
  {
    id: 'stoke-on-trent',
    title: 'Stoke-on-Trent Twin Cores',
    location: 'Stoke-on-Trent, Staffordshire',
    client: 'Tide Construction',
    sector: 'High-Rise Residential RC Frame',
    status: 'Completed',
    heroImage: '/assets/installation-3.jpg',
    galleryImages: [
      '/assets/installation-3.jpg',
    ],
    summary:
      'Major residential development for client Tide Construction. The scope encompasses all substructure groundworks, underground drainage, underground services, and foundation waterproofing, followed by an RC frame incorporating two slipform cores climbing 34 and 27 storeys.',
    scopeOfWorks: [
      'Comprehensive groundworks, underground drainage, and service ducts',
      'Substructure waterproofing barriers and foundation concrete',
      'Reinforced concrete frame construction',
      'Two slipform cores of 34 storeys and 27 storeys delivered for Tide Construction',
    ],
    technicalMetrics: [
      { label: 'Slipform Cores', value: '2 x Cores (34 & 27 Storeys)' },
      { label: 'Client', value: 'Tide Construction' },
      { label: 'Substructure', value: 'Groundworks & Waterproofing' },
      { label: 'Typology', value: 'Residential High-Rise' },
    ],
  },
  {
    id: 'new-bailey',
    title: 'New Bailey, Manchester',
    location: 'New Bailey, Salford / Manchester',
    sector: 'Commercial & Urban Regeneration',
    status: 'Completed',
    heroImage: '/assets/page_9_asset_1.jpg',
    galleryImages: [
      '/assets/page_9_asset_2.jpg',
      '/assets/Installation-2.jpg',
    ],
    summary:
      'Commercial regeneration scheme at New Bailey. ZNB Construction Ltd delivered the full slipform package for a 14-storey core alongside the offloading, positioning, and structural installation of precast concrete stair flights.',
    scopeOfWorks: [
      'Full slipform package for 14-storey vertical core',
      'Supply of specialist slipform operatives and round-the-clock pour teams',
      'Installation of precast concrete stairs throughout the core',
    ],
    technicalMetrics: [
      { label: 'Slipform Core', value: '14 Storeys' },
      { label: 'Precast Scope', value: 'Precast Stairs Installation' },
      { label: 'Location', value: 'New Bailey, Manchester' },
    ],
  },
  {
    id: 'lightbody-street',
    title: 'Lightbody Street, Liverpool',
    location: 'Lightbody Street, Liverpool',
    sector: 'Residential & Commercial Waterfront',
    status: 'Completed',
    heroImage: '/assets/page_9_asset_1.jpg',
    galleryImages: [
      '/assets/page_9_asset_1.jpg',
      '/assets/About-2.jpg',
    ],
    summary:
      'Waterfront regeneration scheme comprising 167 one, two, and three-bedroom apartments alongside 11 three-bedroom townhouses, eight ground-floor commercial units, and public realm infrastructure.',
    scopeOfWorks: [
      'Substructure concrete works, foundations, and drainage',
      'RC works for 167 residential apartments and 11 townhouses',
      'Ground-floor commercial units and external hard landscaping',
    ],
    technicalMetrics: [
      { label: 'Apartments', value: '167 Units' },
      { label: 'Townhouses', value: '11 Townhouses' },
      { label: 'Commercial Units', value: '8 Units' },
      { label: 'Location', value: 'Liverpool' },
    ],
  },
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: 'lucky-singh',
    name: 'Surinder Pal Singh',
    nickname: 'Lucky',
    role: 'Project Manager',
    experienceYears: 15,
    image: '/assets/Lucky-1.jpg',
    email: 'Lucky@znbconstruction.co.uk',
    linkedin: 'https://www.linkedin.com/in/lucky-singh-b53134171?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    bio:
      'Surinder Pal Singh is the Project Manager of ZNB Construction Ltd with 15 years of continuous experience in the UK construction industry. Starting on site in concrete operations and progressing rapidly into site supervision, he led major structural contracts across Manchester before co-founding ZNB Construction Ltd in 2013. He oversees daily site operations, slipform logistics, and Tier-1 contractor coordination nationwide.',
  },
  {
    id: 'zobe-naheed',
    name: 'Zobe Naheed',
    role: 'Director',
    experienceYears: 6,
    qualifications: 'BSc (Hons) Computing',
    image: '/assets/Zobe-1.jpg',
    bio:
      'Zobe Naheed is a Director of ZNB Construction Ltd, holding a BSc Honours Degree in Computing. Co-founding the company in 2013, she directs commercial management, compliance, financial administration, and corporate governance, ensuring ZNB maintains robust contractual and operational standards across all UK schemes.',
  },
  {
    id: 'sai-prakash',
    name: 'Sai Prakash',
    role: 'Office Manager',
    experienceYears: 5,
    image: '/assets/sai-prakash.jpg',
    email: 'prakash@znbconstruction.co.uk',
    linkedin: 'https://www.linkedin.com/in/sai-prakash-563b82189?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    bio:
      'Sai Prakash serves as Office Manager at ZNB Construction Ltd with 5 years of experience in construction administration, workforce mobilisation, and operational coordination, supporting seamless day-to-day office and site logistics across UK projects.',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'dennis-cagney',
    quote:
      'We are a frequent user of ZNB due to the high quality service which is always received. We find the quality of service from obtaining prices at tender stage through to the installation of concrete highly professional, efficient and cost effective. They can always be relied upon.',
    author: 'Dennis Cagney',
    title: 'Contracts Manager',
    company: 'Heyrod Construction',
  },
  {
    id: 'shane-corcoran',
    quote:
      'I can confidently recommend ZNB for reliable concrete installation and finish and experts in their field. Their work has been one of the major factors for a successful completion of the project.',
    author: 'Shane Corcoran',
    title: 'Director',
    company: 'Midwest Construction',
  },
  {
    id: 'kevin-sweeney',
    quote:
      'I have worked with ZNB on multiple projects and found that their professional and proactive approach throughout has contributed significantly to the success of each project. Their ability to send skilled operatives on short notice is second to none. I consider ZNB a valued and trusted member of the project team.',
    author: 'Kevin Sweeney',
    title: 'Managing Director',
    company: 'KSC Ltd',
  },
  {
    id: 'eddi-g',
    quote:
      'ZNB carried out numerous contracts and supply of operatives on a variety of building and civil engineering schemes. They provide an excellent service and quality finish and always meet our programme requirements. We have no hesitation in recommending their company for supplying labour, finishing or installation concrete.',
    author: 'Eddi G',
    title: 'Contracts Manager',
    company: 'MNE Ltd',
  },
];

export const CLIENT_LOGOS = [
  { name: 'Heyrod', image: '/assets/Layer-1-dark.png' },
  { name: 'Graham', image: '/assets/Layer-2-dark.png' },
  { name: 'Jennings', image: '/assets/Layer-3-dark.png' },
  { name: 'Morrisroe', image: '/assets/Layer-5-dark.png' },
  { name: 'Thames Formwork', image: '/assets/Layer-6-dark.png' },
  { name: 'MPB', image: '/assets/Layer-7-dark.png' },
  { name: 'Laing O’Rourke', image: '/assets/Layer-8-dark.png' },
  { name: 'Midwest', image: '/assets/logo-midwest.png' },
  { name: 'Wills Bros', image: '/assets/logo-wills-bros.png' },
  { name: 'Tide Construction', image: '/assets/logo-tide.svg' },
  { name: 'OBR Construction Group', image: '/assets/obr-construction-group.png' },
  { name: 'R Partner', image: '/assets/r-partner-logo.png' },
  { name: 'Midwest Est. 1977', image: '/assets/midwest-est-1977.png' },
];

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'concrete-finishers',
    title: 'Concrete Finishers & Power Float Operators',
    employmentType: 'Full-Time / CIS',
    salary: 'Competitive Day Rates / Price Work',
    training: 'Plant training supported',
    status: 'Ongoing Need',
    requirements: [
      'Minimum 2 years experience in concrete placing, screeding, and power floating',
      'Valid CSCS card (Blue Skilled Worker preferred)',
      'Experience with ride-on power floats and brushed yard finishes',
      'Right to work in the UK',
    ],
    responsibilities: [
      'Placing, tamping, and screeding pumped concrete',
      'Operating ride-on and pedestrian power float machinery',
      'Applying specialist brush finishes, curing membranes, and saw cuts',
      'Maintaining stringent safety standards on Tier-1 sites',
    ],
  },
  {
    id: 'steel-fixers',
    title: 'Steel Fixers (Reinforcement)',
    employmentType: 'Full-Time / CIS',
    salary: 'Competitive Rates',
    training: 'CPCS / NVQ supported',
    status: 'Ongoing Need',
    requirements: [
      'NVQ Level 2/3 Steel Fixing and valid CSCS card',
      'Ability to read and interpret complex bar bending schedules',
      'Experience in heavy civil cages, transfer slabs, or slipform cores',
      'Right to work in the UK',
    ],
    responsibilities: [
      'Tying and positioning high-yield reinforcement bar and mesh',
      'Prefabricating heavy beam cages and starter bar assemblies',
      'Maintaining exact concrete cover using approved spacers and chairs',
      'Working at height in compliance with site risk assessments',
    ],
  },
  {
    id: 'shuttering-carpenters',
    title: 'Shuttering Carpenters (Formwork)',
    employmentType: 'Full-Time / CIS',
    salary: 'Competitive Rates',
    training: 'System formwork training provided',
    status: 'Ongoing Need',
    requirements: [
      'Minimum 2 years experience with modular panel systems (Doka, Peri, RMD)',
      'Valid CSCS card (Blue Skilled Worker)',
      'Competence in traditional timber formwork and beam propping',
      'Right to work in the UK',
    ],
    responsibilities: [
      'Erecting and striking wall, column, and suspended slab formwork',
      'Setting out and plumbing vertical shuttering within tight tolerances',
      'Applying release agents and inspecting seals prior to concrete pour',
      'Maintaining orderly and safe work decks at all times',
    ],
  },
  {
    id: 'construction-supervisor',
    title: 'Construction Supervisor',
    employmentType: 'Full-Time / CIS',
    salary: 'Competitive Day Rates / Package',
    training: 'SSSTS / SMSTS supported',
    status: 'Ongoing Need',
    requirements: [
      'Valid SSSTS or SMSTS certification and CSCS Gold/Black card',
      'Proven supervisory experience on slipform cores or RC frame packages',
      'Strong understanding of RAMS, ITPs, concrete pour sequencing, and UK CDM regulations',
      'Right to work in the UK',
    ],
    responsibilities: [
      'Supervising shuttering, steel fixing, and concrete placing gangs on site',
      'Conducting daily pre-start briefings, toolbox talks, and RAMS compliance checks',
      'Coordinating with Tier-1 main contractor site management on programme milestones',
      'Completing pre-pour inspections, quality sign-offs, and daily site diaries',
    ],
  },
];

export interface SectorItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  keyProjects: string[];
  metrics: { label: string; value: string }[];
}

export const SECTORS_DATA: SectorItem[] = [
  {
    id: 'high-rise-residential',
    title: 'High-Rise Residential & BTR',
    subtitle: 'Skyscraper Vertical Cores & RC Superstructures',
    description:
      'Turnkey delivery of landmark high-density residential towers, private build-to-rent (BTR) communities, and urban apartment complexes climbing up to 50 storeys.',
    image: '/assets/page_7_asset_1.jpg',
    keyProjects: ['Croydon Twin Towers (50 & 35 Storeys)', 'X1 Media City (Twin 27 Storeys)', 'Pall Mall Liverpool (22 Storeys)', 'Wirral Waters Waterfront (500 Units)'],
    metrics: [
      { label: 'Max Core Height', value: '50 Storeys' },
      { label: 'Units Delivered', value: '2,500+ Beds' },
    ],
  },
  {
    id: 'student-accommodation',
    title: 'Student Living Schemes',
    subtitle: 'Rapid Programme Delivery & Constrained Urban Sites',
    description:
      'Fast-track RC frames and continuous climbing slipforms tailored for tight academic handover deadlines, often executed adjacent to live rail corridors and congested city plots.',
    image: '/assets/india-street-glasgow.jpg',
    keyProjects: [
      'India Street Glasgow (591 Vita Student Beds, 19 Storeys & 3 Slipform Cores)',
      'Watkin Road Wembley (609 Beds across 27 & 21 Storeys for HG Construction)',
      'Rockingham Street London (24 Storeys beside Live Rail)',
      'Island Quarter Nottingham (693 Beds)'
    ],
    metrics: [
      { label: 'PBSA Bed Capacity', value: '2,200+ Units' },
      { label: 'Programme Speed', value: 'Ahead of Schedule' },
    ],
  },
  {
    id: 'higher-education-research',
    title: 'Higher Education & Major Science',
    subtitle: 'Mass Concrete Placement & Heavy Civil Substructures',
    description:
      'Massive educational developments requiring complex dual watertight basements, contiguous piled perimeter retainers, culvert spans, and immense post-tensioned laboratory decks.',
    image: '/assets/page_5_asset_1.jpg',
    keyProjects: ['MECD Manchester Engineering Campus (£400m+ Investment, 36,000m³ Concrete)'],
    metrics: [
      { label: 'Concrete Placed', value: '36,000 m³' },
      { label: 'Steel Fixed', value: '4,500 Tonnes' },
    ],
  },
  {
    id: 'commercial-regeneration',
    title: 'Commercial & Mixed-Use Regeneration',
    subtitle: 'High-Tolerance Retail, Logistics & Urban Masterplans',
    description:
      'Multi-storey commercial developments, transfer podiums, post-tensioned commercial floor plates, and power-floated internal and external high-tolerance flat slabs.',
    image: '/assets/page_9_asset_1.jpg',
    keyProjects: ['St Michael’s Manchester City Centre', 'New Bailey Urban Regeneration Salford', 'Stockport Exchange'],
    metrics: [
      { label: 'Core Placement', value: 'Rapid Hydraulic' },
      { label: 'Slab Finish', value: 'Power-Float / Brushed' },
    ],
  },
];

export interface DeliveryPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}

export const DELIVERY_METHODOLOGY: DeliveryPillar[] = [
  {
    number: '01',
    title: 'Pre-Construction Engineering & Rig Design',
    subtitle: 'Hydraulic Calculations & 3D Logistics',
    description:
      'Early contractor involvement (ECI) to optimize climbing cycles, crane hook-time allocations, hydraulic jack layouts, reinforcement detailing, and temporary works engineering before breaking ground.',
    points: [
      'Tailored hydraulic slipform rig & shuttering schematics',
      'Pour schedule optimization & concrete mix thermal control',
      'RAMS and CDM risk assessments vetted to Tier-1 contractor standards',
    ],
  },
  {
    number: '02',
    title: 'Ground Assembly & Laser-Guided Ascent',
    subtitle: 'Micron-Level Tolerance & Continuous Cycles',
    description:
      'Precision ground-level rig assembly followed by synchronized hydraulic jacking. Round-the-clock shift management ensures continuous vertical progress with real-time optical plumbing and laser verticality checks.',
    points: [
      'Synchronized hydraulic climbing jacks with dual-redundant safety',
      'Dual-shift reinforcement tying and continuous concrete placement',
      'Real-time optical plumb and laser alignment monitoring at every level',
    ],
  },
  {
    number: '03',
    title: 'Trailing Platform Finishing & Striking',
    subtitle: 'Integrated Surface Protection & Dismantling',
    description:
      'Integrated trailing scaffolds provide immediate, safe operative access to green concrete as it clears the shutter, delivering seamless architectural sponging, rub-down finishing, and safe crane-coordinated dismantling.',
    points: [
      'Immediate trailing platform sponging, rubbing down, and curing',
      'Integrated cast-in plates, embedment pockets, and coupler anchors',
      'Engineered crane-lift dismantling protocols executed ahead of critical path',
    ],
  },
];

export interface QualitySafetyCommitment {
  title: string;
  tag: string;
  description: string;
  stat: string;
  statLabel: string;
}

export const SAFETY_QUALITY_COMMITMENTS: QualitySafetyCommitment[] = [
  {
    title: 'CHAS SSIP 2027 Accreditation',
    tag: 'Accreditation',
    description:
      'Fully certified SSIP Approved Contractor [CDM] under CHAS Standards through August 2027 (Membership No. 170693, Cert ID B3890D2C-8E92-4252-A226-B44705F1BCCD).',
    stat: '100%',
    statLabel: 'SSIP Compliance',
  },
  {
    title: '100% CSCS-Carded Trade Operatives',
    tag: 'Workforce',
    description:
      'Every operative on site holds a verified CSCS skilled worker qualification alongside working-at-height, manual handling, and SSSTS/SMSTS site leadership credentials.',
    stat: 'Zero',
    statLabel: 'Unvetted Personnel',
  },
  {
    title: 'Precision Structural Tolerances',
    tag: 'Engineering',
    description:
      'Strict adherence to BS 8110, BS EN 1992 (Eurocode 2), and BS 8666, with test cubes, pour log records, and laser verticality audits for every structural pour.',
    stat: '±3mm',
    statLabel: 'Vertical Tolerance Target',
  },
  {
    title: 'Emergency "Save a Slab" Rapid Response',
    tag: 'Agility',
    description:
      'Renowned throughout the UK concrete industry for rapid mobilization to remediate rain-damaged, setting, or imperfect slabs, eliminating costly teardowns for clients.',
    stat: '24/7',
    statLabel: 'Emergency Mob Capability',
  },
];
