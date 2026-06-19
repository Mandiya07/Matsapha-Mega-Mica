import { Brand, DIYProject } from "./types";

export const BRANDS: Brand[] = [
  {
    name: "Bosch",
    logo: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=120",
    history: "Founded in 1886 in Stuttgart, Germany, Bosch is a leading global supplier of high-precision technology and tools.",
    country: "Germany",
    overview: "Bosch Professional power tools are engineered for ultimate reliability, longevity, and professional precision in industrial brick, timber, and masonry applications.",
    popularProducts: ["Impact drills", "Rotary hammers", "Jigsaws", "Professional measuring tools"],
    warrantyInfo: "1-Year standard warranty, extendable to 3 years with professional online registration.",
    catalogueUrl: "#",
    downloads: [{ title: "Bosch Power Tools Catalogue 2026", url: "#" }, { title: "Safety Guidelines", url: "#" }],
    videoUrls: [{ title: "Bosch Professional Heavy Duty", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
    news: [{ title: "Bosch releases new 18V battery tech", date: "2026-05-15", summary: "The new ProCORE18V delivers absolute power." }]
  },
  {
    name: "Plascon",
    logo: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=120",
    history: "Established in 1889 in South Africa, Plascon has spent over a century protecting and beautifying regional properties.",
    country: "South Africa",
    overview: "Kansai Plascon is the choice brand for premium exterior protection coating systems, textured paints, and custom mixed internal palettes.",
    popularProducts: ["Micatex Textured Paint", "Wall & All Acrylic", "Double Velvet High Gloss", "Nuroof Cool Acrylic Coating"],
    warrantyInfo: "15-Year structural quality guarantee on premium lines.",
    catalogueUrl: "#",
    downloads: [{ title: "Plascon Colour Guide", url: "#" }],
    videoUrls: [{ title: "Apply Micatex Like a Pro", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
    news: [{ title: "New Micatex Shades", date: "2026-04-10", summary: "10 new earth tones available." }]
  },
  {
    name: "JoJo",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=120",
    history: "Developing state-of-the-art agricultural and domestic liquid reservoirs for over 40 years across SADC.",
    country: "South Africa",
    overview: "JoJo is the premier household brand for robust rainwater harvesting water tanks, transport reservoirs, and heavy-duty booster equipment.",
    popularProducts: ["Horizontal Water Tanks", "Vertical 10,000L Liquid Res", "Vertical 5000L Liquid Res", "High-Flow Booster Accessories"],
    warrantyInfo: "10-Year product durability guarantee on standard vertical/horizontal shapes.",
    catalogueUrl: "#",
    downloads: [{ title: "Rainwater Harvesting Guide", url: "#" }],
    videoUrls: [{ title: "JoJo Installation Basics", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
    news: [{ title: "JoJo launches solar pumps", date: "2026-03-22", summary: "Complete your off-grid setup." }]
  },
  {
    name: "Makita",
    logo: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=120",
    history: "A premier Japanese power tool manufacturer founded in 1915.",
    country: "Japan",
    overview: "Known worldwide for incredibly heavy-duty cordless power tools, brush-less grinders, and ergonomic job-site solutions.",
    popularProducts: ["Brushless 18V Drills", "Angle Grinders 115mm/230mm", "Sliding Compound Mitre Saws"],
    warrantyInfo: "1-Year professional service and support.",
    catalogueUrl: "#",
    downloads: [{ title: "Makita XGT Tool Brochure", url: "#" }],
    videoUrls: [{ title: "Makita 40V Max XGT Trailer", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
    news: [{ title: "Makita expanded XGT lineup", date: "2026-06-01", summary: "More power, more tools." }]
  },
  {
    name: "Afrisam",
    logo: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=120",
    history: "One of the absolute largest concrete and composite aggregate suppliers across Southern Africa.",
    country: "South Africa",
    overview: "Supplies high-performance composite cement, rapid structural setting masonry mixes, and specialized eco-friendly cement bags.",
    popularProducts: ["SupaSet Cement bags 32.5N", "All-Purpose Builder Cement 42.5R", "Eco-Blend Structural Concrete"],
    warrantyInfo: "Certified compliance with SANS 50197 engineering standards.",
    catalogueUrl: "#",
    downloads: [{ title: "Concrete Mix Design Guide", url: "#" }],
    videoUrls: [{ title: "SupaSet Demonstration", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
    news: [{ title: "Green Cement Initiative", date: "2026-02-18", summary: "Afrisam reduces carbon footprint by 20%." }]
  },
  {
    name: "Ruwag",
    logo: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=120",
    history: "Premier regional leader in supply of high performance bits, screws, and hardware fixing items.",
    country: "South Africa",
    overview: "Underwrites drilling precision with durable masonry bits, high-tensile wood anchors, and rust-resistant industrial hardware supplies.",
    popularProducts: ["Sintered carbide masonry drill bits", "High-tensile zinc screws", "Nylon anchor plugs"],
    warrantyInfo: "Guaranteed dimensional precision and torque parameters.",
    catalogueUrl: "#",
    downloads: [{ title: "Ruwag Fastener Catalogue", url: "#" }],
    videoUrls: [{ title: "Choosing the Right Fastener", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }],
    news: [{ title: "New ultra-hard masonry bits", date: "2026-01-30", summary: "Drill through anything effortlessly." }]
  }
];

export const DIY_PROJECTS: DIYProject[] = [
  {
    id: "DIY-01",
    title: "How to Build a Durable Concrete Walkway",
    category: "Building Materials",
    difficulty: "Medium",
    duration: "1 Weekend",
    materialEstimatedCost: "E1,450",
    steps: [
      "Prepare and map the path: Clear grass, tree roots, and loose soil to a depth of 100mm. Pack and level the base.",
      "Assemble timber formwork: Nail together 2x4 structural timber boards along the boundary pegs to secure concrete as it sets.",
      "Add sub-base reinforcement: Cover the walkway trench with 50mm of building gravel/sand. Lay wire-mesh to maximize structural strength.",
      "Mix concrete: Use a solid ratio of 1 part cement (Afrisam SupaSet is brilliant), 2 parts sand, and 3 parts stone.",
      "Pour and smooth: Pour carefully within formwork, tap the sides to liberate trapped air, and pass a screed board over to smooth. Finish with a textured broom pattern for slip resistance.",
      "Curing process: Lightly spray setting walkway with fine water twice a day for 4-5 days to achieve maximum hardness level."
    ],
    materialsNeeded: [
      "Afrisam SupaSet Cement (32.5N) - 6 Bags",
      "Building Sand - 0.5 Cubic meters",
      "Crushed Stone 19mm - 0.6 Cubic meters",
      "Walkway reinforcing mesh roll - 1 unit"
    ],
    toolsNeeded: [
      "Wheelbarrow",
      "Flat shovels",
      "Floating concrete trowel",
      "Pegs and timber hammer"
    ],
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "DIY-02",
    title: "Setting Up Residential Rainwater Harvesting",
    category: "Plumbing",
    difficulty: "Easy",
    duration: "6 Hours",
    materialEstimatedCost: "E7,990",
    steps: [
      "Select base area: Locate a flat patch near a main gutter downpipe structure. Establish a 100mm reinforced concrete slab support base.",
      "Place JoJo Tank: Ensure the base has fully cured. Carefully set down the JoJo Vertical Water Tank (5000L).",
      "Connect gutter pipes: Install standard PVC gutter downpipes and route them into the top mesh lid filter of the tank to catch debris.",
      "Install booster pump: Position the Pedrollo Peripheral Pump (0.5HP) nearby under a weatherproof shelter. Wire the inlet pipe securely to the tank's baseline valve.",
      "Integrate filtration system: Mount inline domestic particulate cartridges to filter organic sediments before routing water to household irrigation lines."
    ],
    materialsNeeded: [
      "JoJo Vertical Water Tank 5000L - 1 unit",
      "Pedrollo booster pump 0.5HP - 1 unit",
      "PVC gutter conduit pipes (110mm) - 3 lengths",
      "Solvent adhesive cement - 1 can"
    ],
    toolsNeeded: [
      "Hacksaw for PVC cuts",
      "Spirit level",
      "Tape measure",
      "Assorted pipe wrenches"
    ],
    image: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "DIY-03",
    title: "Preparing and Coating Exterior Walls",
    category: "Paint",
    difficulty: "Easy",
    duration: "2 Days",
    materialEstimatedCost: "E2,100",
    steps: [
      "Scrape and clean: Brush down flaking old layers with an electric wire brush tool. Fill hairline fissures with standard cement filler.",
      "Seal the surface: Apply a specialized exterior primer coat or waterproofing bonding liquid to anchor newly finished layers.",
      "First textured coat: Use a high pile roller with Plascon Micatex textured paint. Apply generously to construct mica shell defense.",
      "Apply finish layer: Allow at least 4 hours to dry. Coat in a crosswise pattern to finish the ultimate beautiful protection shield."
    ],
    materialsNeeded: [
      "Plascon Micatex exterior textured paint 20L - 1 Caster",
      "Acrylic Wall Filler - 1 bucket",
      "High density sanding paper grid - 1 pack"
    ],
    toolsNeeded: [
      "Textured long-pile roller",
      "Wired scraping brush",
      "Masking paper sheets",
      "Medium paint tray"
    ],
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=400"
  }
];

export const DEPARTMENTS = [
  { name: "Building Materials", description: "Standard aggregate sand, Afrisam cement, reinforcement steel, premium bricks, timber structures." },
  { name: "Paint Specials", description: "Indoor matte finishes, exterior UV textured defenses, live custom pigments mixing system." },
  { name: "Plumbing Specialties", description: "Durable HDPE pipes, PVC connectors, Pedrollo boosters, JoJo reservoirs, custom bathroom mixers." },
  { name: "Power Tools Elite", description: "Makita angle grinders, Bosch professional drills, high-grade masonry rotary hammers." },
  { name: "Electrical & Solar", description: "Household custom luminaires, energy-saving ceiling rounds, off-grid backup generators, solar boards." },
  { name: "Decor & DIY", description: "Indoor styling panels, cabinetry handles, high durability fasteners, adhesive solutions." }
];

export const VACANCIES = [
  {
    id: "VAC-01",
    title: "Hardware Sales Associate (Matsapha)",
    department: "Retail Sales",
    type: "Full-Time",
    experience: "2-3 Years retail hardware experience. Paint mixing operations or plumbing component familiarity is a high added value.",
    description: "Assist builders, contractors, and DIY enthusiasts on product selection and provide premium technical support.",
    benefits: "Medical cover, commission bonuses, deep staff hardware discounts."
  },
  {
    id: "VAC-02",
    title: "Delivery Driver & Crane Operator (Heavy Cargo)",
    department: "Logistics",
    type: "Full-Time",
    experience: "Valid Code 14 (EC) driver licence with active GP permit. Experience piloting heavy haul trucks with truck-mounted crane utilities.",
    description: "Safely execute high volume cement and brick drops directly to client building sites across Matsapha and regional Eswatini.",
    benefits: "Travel allowances, health insurance, performance safety incentives."
  }
];

export const TESTIMONIALS = [
  {
    id: "T-01",
    name: "Johannes Dlamini",
    role: "Contractor, JD Construction",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
    rating: 5,
    message: "Matsapha Mega Mica is my absolute favorite supply warehouse in Eswatini! Their Afrisam cement loads are consistently fresh, and the staff at Bulk Orders coordinate delivery crane drops within hours. Outstanding customer service."
  },
  {
    id: "T-02",
    name: "Phindile Simelane",
    role: "Homeowner in Matsapha Lifestyle",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
    rating: 5,
    message: "The paint mixing desk here is remarkable! I brought a small fabric cut of my dining suite, and the color matching machine blended an exact matching Plascon shade perfectly within 10 minutes. The DIY guides also helped me layout the paint layers flawlessly!"
  },
  {
    id: "T-03",
    name: "Bongani Zwane",
    role: "DIY enthusiast",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
    rating: 5,
    message: "We bought a vertical JoJo 5000L tank and a Pedrollo water pump here during critical rationing. The pricing structure is incredibly competitive, and their on-site technician formulated our pipeline fittings configuration list. Outstanding support save us a lot of stress!"
  }
];
