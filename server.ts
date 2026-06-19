import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini SDK securely using backend-only environment secrets
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Secure Gemini API initialized successfully.");
  } else {
    console.warn("No valid GEMINI_API_KEY environment variable found. AI Helper will run in backup mode.");
  }
} catch (err) {
  console.error("Failed to initialize Gemini API:", err);
}

app.use(express.json());

// IN-MEMORY DATABASES for robust dynamic state & Admin control
let customers = [
  {
    id: "C-201",
    name: "Sipho M. Yati",
    email: "siphom.yati@gmail.com",
    phone: "+268 7604 1234",
    password: "password123",
    contractorApproved: true,
    contractorNumber: "MICA-CON-2026-098",
    preferences: {
      marketing: true,
      smsNotifications: true
    },
    addresses: {
      delivery: {
        street: "Plot 42, Matsapha Industrial Avenue",
        city: "Matsapha",
        province: "Manzini",
        postalCode: "M202"
      },
      billing: {
        street: "Plot 42, Matsapha Industrial Avenue",
        city: "Matsapha",
        province: "Manzini",
        postalCode: "M202"
      }
    },
    wishlist: ["P-001", "P-004"]
  }
];

let orders = [
  {
    id: "O-2001",
    quoteId: "Q-1002",
    customerEmail: "siphom.yati@gmail.com",
    customerName: "Sipho M. Yati",
    phone: "+268 7604 1234",
    items: [
      { name: "SupaSet Cement 32.5N (50kg)", quantity: 10, price: 115, brand: "Afrisam" },
      { name: "JoJo Vertical Water Tank (5000L)", quantity: 1, price: 6250, brand: "JoJo" }
    ],
    totalPrice: 7400,
    paymentMethod: "mobile",
    deliveryMethod: "delivery",
    deliveryAddress: {
      street: "Plot 42, Matsapha Industrial Avenue",
      city: "Matsapha",
      province: "Manzini",
      postalCode: "M202"
    },
    status: "Delivered",
    createdAt: "2026-05-12T10:00:00Z"
  },
  {
    id: "O-2002",
    customerEmail: "siphom.yati@gmail.com",
    customerName: "Sipho M. Yati",
    phone: "+268 7604 1234",
    items: [
      { name: "Bosch Professional GSB 13 RE Impact Drill 600W", quantity: 1, price: 1295, brand: "Bosch" }
    ],
    totalPrice: 1295,
    paymentMethod: "card",
    deliveryMethod: "pickup",
    status: "Processing",
    createdAt: "2026-06-18T14:30:00Z"
  }
];

let quotes = [
  {
    id: "Q-1001",
    customerName: "Sipho Mamba",
    email: "sipho.m@realnet.co.sz",
    phone: "+268 7632 1145",
    projectType: "Home Renovation",
    items: [
      { name: "SupaSet Cement 32.5N (50kg)", quantity: 20, price: 115, brand: "Afrisam" },
      { name: "Bosch Professional GSB 13 RE Impact Drill 600W", quantity: 1, price: 1295, brand: "Bosch" },
      { name: "Plascon Micatex Tint Base Paint White (20L)", quantity: 3, price: 1650, brand: "Plascon" }
    ],
    status: "Pending",
    notes: "Requires delivery to Plot 245, Matsapha Industrial Area.",
    createdAt: "2026-06-15T09:30:00Z",
    totalPrice: 8545
  },
  {
    id: "Q-1002",
    customerName: "Thandi Dlamini",
    email: "thandi.d@swaziwater.co.sz",
    phone: "+268 7804 5592",
    projectType: "Water Security Setup",
    items: [
      { name: "JoJo Vertical Water Tank (5000L)", quantity: 1, price: 6250, brand: "JoJo" },
      { name: "Pedrollo PKm 60 Peripheral Water Pump 0.5HP", quantity: 1, price: 1890, brand: "Pedrollo" }
    ],
    status: "Invoiced",
    notes: "Collection from Matsapha Lifestyle Centre.",
    createdAt: "2026-06-17T14:15:00Z",
    totalPrice: 8140
  }
];

let inquiries = [
  {
    id: "INQ-501",
    name: "Musa Zwane",
    email: "musa@construction-eswatini.sz",
    phone: "+268 7611 2233",
    subject: "Bulk Steel Reinforcing Bar Supply",
    message: "Could you supply 200 units of Y12 high-yield reinforcement bars (6m)? Please advice on bulk discounting.",
    status: "New",
    createdAt: "2026-06-17T11:00:00Z"
  }
];

let careerApplications = [
  {
    id: "APP-801",
    name: "Ntokozo Simelane",
    email: "ntokozo.sim@gmail.com",
    position: "Hardware Sales Associate",
    phone: "+268 7688 9900",
    experience: "3 Years experience at builder store in Manzini. Good product knowledge in plumbing and paint mixing.",
    status: "Reviewed",
    createdAt: "2026-06-16T15:20:00Z"
  }
];

// Rich set of core products which the Admin can edit statefully
let products = [
  {
    id: "P-001",
    name: "SupaSet Cement 32.5N (50kg)",
    brand: "Afrisam",
    category: "Cement",
    description: "High-quality, rapid-setting premium cement suitable for bricklaying, plastering, and concrete slabs.",
    price: 115,
    rating: 4.8,
    reviewsCount: 34,
    availability: "In Stock (450 bags)",
    image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Weight", value: "50kg" },
      { key: "Strength Class", value: "32.5N" },
      { key: "Application", value: "Slabs, columns, brickwork, plastering" },
      { key: "Origin", value: "Regional SADC" }
    ],
    features: [
      "Rapid setting for faster turnaround times",
      "Superior workability and cohesion",
      "Excellent final strength development",
      "Eco-standard certified carbon footprint"
    ],
    applications: "Slabs, custom concrete pavements, standard mortar, plastering, foundation reinforcement.",
    installationGuide: "Mix 1 part cement, 2.5 parts sand, and 3 parts stone for strong concrete mixes. Water should be clean and added gradually.",
    warranty: "Manufacturer guaranteed standard quality parameters."
  },
  {
    id: "P-002",
    name: "Pre-Mix Concrete Stone & Sand Blend (40kg)",
    brand: "Afrisam",
    category: "Concrete",
    description: "Ready-to-use aggregate concrete formulation combining graded sands and premium 19mm stone. High-yield mix.",
    price: 125,
    rating: 4.7,
    reviewsCount: 16,
    availability: "In Stock (180 bags)",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Weight", value: "40kg" },
      { key: "Compressive Strength", value: "25 MPa at 28 Days" },
      { key: "Sizing Grid", value: "19mm Aggregate Blend" }
    ],
    features: ["Pre-measured sand and stone for zero waste", "Ideal for small concrete repairs and foundations", "Superior compaction profile"],
    applications: "Patios, walkways, small footings, post settings.",
    installationGuide: "Add approximately 3.5 to 4 litres of clean water per bag, mix thoroughly until homogeneous, pour and compact.",
    warranty: "Guaranteed structural compliance with SABS standards."
  },
  {
    id: "P-003",
    name: "Decon Premium Clay Face Bricks (Pallet of 500)",
    brand: "Decon",
    category: "Bricks",
    description: "SADC SABS certified clay face bricks offering exceptional UV thermal stability, low water retention, and deep terracota tone.",
    price: 2450,
    rating: 4.9,
    reviewsCount: 12,
    availability: "In Stock (15 pallets)",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Quantity", value: "500 Bricks per Pallet" },
      { key: "Compressive Strength", value: ">= 30 MPa" },
      { key: "Water Absorption", value: "<= 7%" }
    ],
    features: ["Highly durable face brick requiring zero plaster coating", "Salt and efflorescence resistant", "Terracota classic aesthetic"],
    applications: "Exterior load-bearing perimeter walls, architectural columns, luxury home boundary layers.",
    installationGuide: "Lay using standard 1:3 cement mortar joint spacing with classic raked or ironed joint finish.",
    warranty: "50-Year structural durability guarantee."
  },
  {
    id: "P-004",
    name: "Standard Hollow Concrete Blocks M150 (Unit)",
    brand: "Matsapha Block",
    category: "Blocks",
    description: "Heavy-duty vibrated hollow concrete block designed for structural partition walls, security lines, and foundation layers.",
    price: 12,
    rating: 4.6,
    reviewsCount: 88,
    availability: "In Stock (12000 units on yard)",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Dimensions", value: "390mm x 140mm x 190mm" },
      { key: "Type", value: "Hollow Core M150" },
      { key: "Weight", value: "14.5 kg" }
    ],
    features: ["Dimensionally accurate layout speed up", "Excellent load-bearing qualities", "Hollow core supports vertical steel reinforcement and grout pouring"],
    applications: "Commercial walls, perimeter safety wallings, storage structures.",
    installationGuide: "Apply 10mm mortar bed joints on horizontal and vertical interfaces. Stagger block patterns for maximum structural integrity.",
    warranty: "Strength certified SADC compliance."
  },
  {
    id: "P-005",
    name: "Washed Plaster Sand (Bulk Cubic Meter)",
    brand: "Matsapha Aggregate",
    category: "Sand",
    description: "Double washed river sand screened to exceptional standards. Optimal fines profile for a smooth, crack-free plaster finish.",
    price: 450,
    rating: 4.5,
    reviewsCount: 29,
    availability: "In Stock (Loose bulk supply)",
    image: "https://images.unsplash.com/photo-1509720074406-6190be951f35?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Volume Unit", value: "1.0 Cubic Meter (Approx 1.5 Tons)" },
      { key: "Screening Size", value: "0 - 1.5mm Fines" },
      { key: "Silt Content", value: "< 5%" }
    ],
    features: ["Double washed to eliminate organic decay", "Perfect adhesion for cement and brickwork mortar", "Very low chemical shrinkage rate"],
    applications: "Wall plastering, standard masonry mortar, fine level grading layers.",
    installationGuide: "Mix 4 parts plaster sand with 1 part premium cement (SupaSet). Apply using steel trowels over pre-wet surfaces.",
    warranty: "Guaranteed organic-free clean aggregate."
  },
  {
    id: "P-006",
    name: "Crushed Blue Granite Stone 19mm (Bulk Ton)",
    brand: "Matsapha Aggregate",
    category: "Stone",
    description: "Premium crushed granite aggregates ideal for high-tensile structural concrete. Sharp angular edges maximize binders cross-matrix.",
    price: 650,
    rating: 4.8,
    reviewsCount: 15,
    availability: "In Stock (Loose bulk supply)",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Volume Unit", value: "1.0 Ton Bag / Bulk Drop" },
      { key: "Aggregate Size", value: "19mm nominal" },
      { key: "Rock Variant", value: "Blue Granite Basalt" }
    ],
    features: ["Exceptional load resistance", "Clean aggregate with zero clay soil coating", "Promotes optimal cement binding"],
    applications: "Structural columns, driveways, high volume foundation pours.",
    installationGuide: "Combine stone, sand, and cement in a 3:2.5:1 ratio. Mix dry first, then add water to correct slump profile.",
    warranty: "Certified SADC grade aggregate."
  },
  {
    id: "P-007",
    name: "Deformed Steel Reinforcing Rebar Y12 (6m)",
    brand: "SADC Steel",
    category: "Steel",
    description: "High-yield high-tensile hot-rolled ribbed reinforcing rebar. Provides absolute structural security for concrete columns and slabs.",
    price: 180,
    rating: 4.7,
    reviewsCount: 42,
    availability: "In Stock (350 lengths in rack)",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Diameter", value: "12mm Nominal" },
      { key: "Length", value: "6.0 Meters" },
      { key: "Steel Grade", value: "450 MPa High Yield Y-Type" }
    ],
    features: ["Ribbed profile ensures maximum bonding with structural concrete", "Easily cut and bent to required site wire specifications", "SABS structural steel compliance certified"],
    applications: "Suspended slab reinforcement, ring-beams, foundation anchors, industrial concrete pavements.",
    installationGuide: "Bend utilizing specialized bending keys. Bind securely using 1.6mm binding wire prior to concrete casting.",
    warranty: "SANS 920 standard compliance."
  },
  {
    id: "P-008",
    name: "CCA Treated Structural Pine Timber (38x114mm x 6m)",
    brand: "Swazi Timber",
    category: "Timber",
    description: "S3 SABS structural pine timber, CCA chemical treated to resist termites and extreme high humidity rot environments. Standard profile.",
    price: 195,
    rating: 4.8,
    reviewsCount: 51,
    availability: "In Stock (750 lengths)",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Dimensions", value: "38mm x 114mm x 6000mm" },
      { key: "Timber Species", value: "Swaziland Sliced Pine" },
      { key: "Preservative", value: "CCA H2 Class (Structural Dry Roof Only)" }
    ],
    features: ["CCA blue-green treated against insect infestation", "S3 structural grade classification for heavy load-bearing", "Kiln-dried to minimize warp risk"],
    applications: "Roof truss construction, internal partitioning, framework support structures.",
    installationGuide: "Always seal cut ends with wood preservative sealant to preserve insect insulation.",
    warranty: "Lifetime regional guarantee against rot."
  },
  {
    id: "P-009",
    name: "Industrial Shutterply Plywood Board (18mm)",
    brand: "SADC Wood",
    category: "Plywood",
    description: "Premium exterior-grade concrete shuttering plywood. Engineered with cross-laminated veneer panels for remarkable formwork endurance.",
    price: 550,
    rating: 4.4,
    reviewsCount: 18,
    availability: "In Stock (85 boards)",
    image: "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Thickness", value: "18mm" },
      { key: "Dimensions", value: "2440mm x 1220mm Standard Sheet" },
      { key: "Adhesive standard", value: "WBP Weather Proof Phenolic Glue" }
    ],
    features: ["Reusable up to 8 pour cycles", "Sanded pine face with excellent smooth mold release", "High structural deflection resistance"],
    applications: "Concrete slab formwork molding, packing crates, construction yard structures.",
    installationGuide: "Coat board face with professional mould-release shutter oil prior to concrete pouring to maximize re-usage rate.",
    warranty: "SABS 929 certified plywood."
  },
  {
    id: "P-010",
    name: "Solid Meranti 8-Panel Exterior Wooden Door",
    brand: "Swazi Timber",
    category: "Doors",
    description: "Exquisite solid red Meranti timber door featuring traditional 8-panel classical layout. Highly durable hardwood grain facade.",
    price: 1850,
    rating: 4.9,
    reviewsCount: 14,
    availability: "In Stock (9 doors ready in warehouse)",
    image: "https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Width", value: "813 mm" },
      { key: "Height", value: "2032 mm" },
      { key: "Material", value: "Kiln-Dried Solid Red Meranti Hardwood" }
    ],
    features: ["Vibrant natural grain structures that pop under sealant", "Solid core builds premium security barrier", "Pre-hung frame compatible dimensions"],
    applications: "Main house entrance door, luxury office entrances, external patio structures.",
    installationGuide: "Must hang utilizing three heavy duty 100mm brass hinges. Seal all edges with oil-based sealer prior to mounting.",
    warranty: "5 Year product structural warranty."
  },
  {
    id: "P-011",
    name: "Bronze Aluminium Top-Hung Window Frame (900x900mm)",
    brand: "Matsapha Glass",
    category: "Windows",
    description: "Elegant anodized bronze architectural window. Complete with high-grade safety glass sheets and weather seals pre-installed.",
    price: 1150,
    rating: 4.7,
    reviewsCount: 11,
    availability: "In Stock (24 frames)",
    image: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Dimensions", value: "900mm width x 900mm height" },
      { key: "Material", value: "Anodized Powder-Coated Aluminium 1.2mm" },
      { key: "Glass class", value: "4mm Clear Toughened Safety Glass" }
    ],
    features: ["Anodized surface prevents aluminum peeling and oxidation", "Double silicon gasket weather seals block all drafts", "Friction hinges hold open perfectly"],
    applications: "Residential homes, kitchen windows, outbuilding offices.",
    installationGuide: "Anchor squarely using masonry expansion plugs. Apply expansion polyurethane foam and seal perimeter with silicone.",
    warranty: "10 Year anti-corrosion guarantee."
  },
  {
    id: "P-012",
    name: "Tempered Clear Float Glass Sheet (4mm Custom-Cut)",
    brand: "Matsapha Glass",
    category: "Glass",
    description: "High-clarity raw structural glass sheet. Resists substantial thermal stress and provides clean sound dampening.",
    price: 250,
    rating: 4.3,
    reviewsCount: 7,
    availability: "In Stock (Custom sizes loaded)",
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Thickness", value: "4.0mm" },
      { key: "Type", value: "Clear Toughened Float Core" },
      { key: "Standards", value: "SABS 1263-1 Compliant" }
    ],
    features: ["Shatters into tiny safe blunt pieces on extreme impact", "Flat optic surfaces ensure clean light transmission", "Machine polished outer profiles"],
    applications: "Cabinet doors, structural table covers, custom window repairs, window panes.",
    installationGuide: "Mount into wooden rebate utilizing glazing putty, or into metal tracks with dynamic rubber channels.",
    warranty: "Guaranteed scratch-free delivery."
  },
  {
    id: "P-013",
    name: "Yale Heavy-Duty Satin Chrome Double Cylinder Deadlock",
    brand: "Yale",
    category: "Locks",
    description: "Impenetrable domestic security deadlock kit. Five-pin brass construction with double cylinder design. Includes three key copies.",
    price: 295,
    rating: 4.9,
    reviewsCount: 23,
    availability: "In Stock (45 kits)",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Key Mechanism", value: "5-Pin Brass Double Cylinder" },
      { key: "Backset Size", value: "60mm to 70mm adjustable" },
      { key: "Finish", value: "Satin Chrome Plated High-Alloy Steel" }
    ],
    features: ["Anti-saw hardened steel bolt spinner", "Premium satin aesthetic fits executive handles", "Requires keyed unlocking from both interior and exterior flanks"],
    applications: "Timber security doors, secondary front gates, office entries.",
    installationGuide: "Drill 54mm cross bore hole and 25mm edge bolt hole using standard spade drill formats. Chisel rebate plate clean.",
    warranty: "Lifetime mechanical replacement warranty."
  },
  {
    id: "P-014",
    name: "Plascon Double Velvet Interior Wall Paint White (5L)",
    brand: "Plascon",
    category: "Decorative Paint",
    description: "Premium washable indoor wall coating. Velvet sheen finish with exceptional stain barrier to protect living areas.",
    price: 595,
    rating: 4.8,
    reviewsCount: 30,
    availability: "In Stock (40 casters)",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Fluid Volume", value: "5 Litres" },
      { key: "Gloss Sheen", value: "Low-Gloss Velvet" },
      { key: "Spread Capability", value: "8 - 10 m² per Litre per coat" }
    ],
    features: ["Low odor formulation for healthy air profile", "Stain barriers allow scrub cleaning without burnishing", "Excellent multi-coat coverage properties"],
    applications: "Lounge rooms, child bedrooms, luxury corridors, dining spaces.",
    installationGuide: "Clean walls completely of oil, prime with waterborne bonding liquid, apply 2 coats with medium-nap roller.",
    warranty: "15-Year Quality Guarantee from Kansai Plascon."
  },
  {
    id: "P-015",
    name: "Kansai Roadmarking & Steel Protective Enamel (20L)",
    brand: "Plascon",
    category: "Industrial Paint",
    description: "Ultra-hard synthetic oil-based quick-drying enamel paint. Resists abrasion, tire friction, grease spills, and extreme fuels.",
    price: 1850,
    rating: 4.6,
    reviewsCount: 9,
    availability: "In Stock (15 cans)",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Size", value: "20 Litres" },
      { key: "Base Type", value: "Polyurethane Oil Alkyd" },
      { key: "Drying Speed", value: "Fully dry in 20 minutes" }
    ],
    features: ["High-visibility formulation designed for tough wear", "Superior adhesion to bituminous tarmac and bare concrete", "Prevents metallic oxidation on iron railings"],
    applications: "Warehouse traffic lines, high strength steel structures, tractor protective sprays, road curbs.",
    installationGuide: "Mix thoroughly. Thin with standard paint mineral turpentine if spraying. Do not paint over damp or wet concrete surfaces.",
    warranty: "Heavy industrial wear warranty SANS compliance."
  },
  {
    id: "P-016",
    name: "IBR Galvanized Corrugated Iron Roof Sheets (0.47mm x 6.0m)",
    brand: "SADC Steel",
    category: "Roofing",
    description: "Corrugated inverted box rib (IBR) profile structural roofing sheets. Treated with a thick zinc protective coating to defeat rust.",
    price: 420,
    rating: 4.8,
    reviewsCount: 39,
    availability: "In Stock (120 sheets in yard)",
    image: "https://images.unsplash.com/photo-1531824475211-72b949baabda?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Rib Profile", value: "IBR (Inverted Box Rib)" },
      { key: "Thickness", value: "0.47 mm" },
      { key: "Sheet Length", value: "6000 mm (6.0 Meters)" },
      { key: "Zinc Coat Density", value: "Z150 heavy galvanized" }
    ],
    features: ["Broad gutter troughs handle heavy tropical rainfall", "Excellent stiffness permits wider purlin roof spans", "Highly solar resistant to lower internal warehouse heat"],
    applications: "Residential housing roofs, warehousing builds, carport cover grids.",
    installationGuide: "Install utilizing professional roof screws with bonded EPDM washers. Overlap standard ribs by one and a half box folds.",
    warranty: "15 Year regional anti-rust warranty."
  },
  {
    id: "P-017",
    name: "Premium PVC Ceiling Panels Groove Gloss (3.6m 10pack)",
    brand: "Deco Ceilings",
    category: "Ceilings",
    description: "Beautiful modern ceiling interlocking PVC planks. Smooth gloss white finish with a neat v-groove seam line. Water-proof.",
    price: 450,
    rating: 4.5,
    reviewsCount: 20,
    availability: "In Stock (62 packs)",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Dimensions", value: "250mm width x 3600mm length" },
      { key: "Thickness", value: "7.0 mm" },
      { key: "Pack size", value: "10 panel lengths (Covers 9.0 sqm)" }
    ],
    features: ["100% moisture proof, won't sag in humid bathrooms", "Zero annual maintenance, easily wiped down with soapy water", "Tongue and groove design speeds up installation"],
    applications: "Bathroom ceilings, kitchens, office ceilings, high humidity patios.",
    installationGuide: "Screw directly to timber purlin sub-frames spaced at 450mm. Use flat self-tapping drywall screws for clean lock-down.",
    warranty: "10 Year structural indoor warranty."
  },
  {
    id: "P-018",
    name: "Laminated Amber Oak Wooden Flooring Planks (2.1 sqm)",
    brand: "Deco Flooring",
    category: "Flooring",
    description: "Premium engineered AC4 heavy domestic laminate flooring. Embossed oak hardwood grain texture. Water-resistant core.",
    price: 395,
    rating: 4.7,
    reviewsCount: 18,
    availability: "In Stock (45 boxes)",
    image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Classification", value: "AC4 Commercial / Heavy Domestic" },
      { key: "Thickness", value: "8.0 mm" },
      { key: "Box Yield", value: "2.16 Square Meters (8 planks)" }
    ],
    features: ["Embrossed Amber wood finish provides solid traction", "Loc-Click joint system, glue-free assembly", "High core density resists heavy cabinetry impressions"],
    applications: "Living room floors, bedroom setups, boutique storefront flooring layouts.",
    installationGuide: "Roll out 2mm foam underlayment first to quiet stepping noise. Lay planks relative to light sources, maintaining 10mm expansion gaps.",
    warranty: "20 Year home use warranty."
  },
  {
    id: "P-019",
    name: "Calacatta Glossy Glazed Porcelain Tiles (1.44 sqm box)",
    brand: "Matsapha Tiles",
    category: "Tiles",
    description: "Stellar glazed white marble look porcelain floor tiles. High-gloss finish with sophisticated gray vein profiles. Rectified edges.",
    price: 189,
    rating: 4.9,
    reviewsCount: 31,
    availability: "In Stock (70 boxes)",
    image: "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Dimensions", value: "600mm x 600mm rectified" },
      { key: "Box Yield", value: "1.44 Square Meters" },
      { key: "PEI Rating", value: "Grade 4 (Heavy Foot Traffic)" }
    ],
    features: ["Rectified edge trim allows ultra-narrow grout lines (2mm)", "Stain-resistant baked-glaze coat", "Duran porcelain material resists cracking under pressure"],
    applications: "Grand foyers, kitchen floors, bathroom wall tiling, hotel lobbies.",
    installationGuide: "Lay using specialized porcelain flex adhesive (Mica-Bond). Back-butter tiles to avoid air pockets under heavy tiles.",
    warranty: "Guaranteed structural first-grade ceramic status."
  },
  {
    id: "P-020",
    name: "Powerlux 18W Slim LED Panel Downlight Cool White",
    brand: "Powerlux",
    category: "Lighting",
    description: "Highly efficient flush-mount indoor downlight. Compact driver included. Sleek powder-white surround rim.",
    price: 85,
    rating: 4.6,
    reviewsCount: 14,
    availability: "In Stock (120 units)",
    image: "https://images.unsplash.com/photo-1565538810844-1e1194ac12c6?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Wattage", value: "18 Watts" },
      { key: "Lumen Intensity", value: "1620 Lm" },
      { key: "Ceiling Cutout", value: "200 mm Diameter" },
      { key: "Color Temp", value: "6500K Cool Daylight" }
    ],
    features: ["Edge-lit LED technology prevents glare", "Massive energy savings (90% compared to traditional bulbs)", "Spring-loaded installation tabs hook flat"],
    applications: "Offices, modern home kitchens, residential pass channels, bedroom ceilings.",
    installationGuide: "Cut 200mm circular hole. Wire driver to 220V grid safely. Fold back retaining springs and insert.",
    warranty: "2 Year replacement guarantee."
  },
  {
    id: "P-021",
    name: "Luminex 1-Gang 2-Way Light Switch Soft White",
    brand: "Luminex",
    category: "Switches",
    description: "Standard residential light switch made from high-impact fire-retardant polycarbonate. Smooth silent clicking action.",
    price: 35,
    rating: 4.8,
    reviewsCount: 42,
    availability: "In Stock (180 units)",
    image: "https://images.unsplash.com/photo-1558244661-d248897f7bc4?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Amperage Rating", value: "16 Amp" },
      { key: "Wiring Class", value: "2-Way Terminal Configuration" },
      { key: "Screw spacing", value: "100mm standard" }
    ],
    features: ["Corrosion-proof solid brass switch contactors", "Glossy polycarbonate resists staining and yellowing", "Easy-to-access wire loops"],
    applications: "Single control lighting lines, staircase routing.",
    installationGuide: "Mount into standard PVC wall box using the supplied 2 screws. Turn off main circuit breaker before opening wall joints.",
    warranty: "5 Year product guarantee."
  },
  {
    id: "P-022",
    name: "Luminex Double Socker Outlet with USB Ports",
    brand: "Luminex",
    category: "Sockets",
    description: "Modern switched double 3-pin socket, integrating dual fast-charge USB ports. Heavy brass internals prevent terminal burnout.",
    price: 115,
    rating: 4.9,
    reviewsCount: 29,
    availability: "In Stock (85 units)",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Power Rating", value: "16 Amp switched double SANS format" },
      { key: "USB Output", value: "Total 5V DC 2.4A combined fast-charge" },
      { key: "Dimensions", value: "100mm x 100mm" }
    ],
    features: ["Child-safety internal socket shutters", "Charge phones directly without bulky adapter blocks", "Sleek low-profile face"],
    applications: "Living room TV plugs, charging desks, kitchen island sockets, bedroom bedside plugs.",
    installationGuide: "Requires standard 100x100mm wall box placement. Wire up earth, live, and neutral securely. Check phase with voltmeter.",
    warranty: "1 Year electric performance guarantee."
  },
  {
    id: "P-023",
    name: "Mica-Electra 12-Way Flush Mount DB Board",
    brand: "Mica-Electra",
    category: "Distribution Boards",
    description: "Professional flush-mount terminal distribution board cabinet. Includes integrated neutral/earth copper bars and smoke-tinted door cover.",
    price: 275,
    rating: 4.6,
    reviewsCount: 10,
    availability: "In Stock (22 units)",
    image: "https://images.unsplash.com/photo-1540103711724-ebf833bde8d1?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Way Capacity", value: "12 Din-Rail Breaker slots" },
      { key: "Mount Variant", value: "Flush Brickwork recess" },
      { key: "Material", value: "Electro-galvanized mild steel chassis" }
    ],
    features: ["High-impact smoke color cover door protects sliders", "Supplied with pre-mounted solid copper busbars", "Exceptional wiring cavity depth"],
    applications: "Main house electrification, sub-floor workspace distribution panels.",
    installationGuide: "Mount level inside wall recess. Route main cables through knockouts, wire earth/neutrals prior to placing breakers.",
    warranty: "3 Year SABS compliant warranty."
  },
  {
    id: "P-024",
    name: "Hydra 20A Single Pole Miniature Circuit Breaker MCB",
    brand: "Hydra",
    category: "Circuit Breakers",
    description: "Din-rail compatible thermal-magnetic circuit breaker. Standard overload defense for main kitchen appliances.",
    price: 45,
    rating: 4.7,
    reviewsCount: 33,
    availability: "In Stock (140 units)",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Current Rating", value: "20 Amp" },
      { key: "Breaking Strength", value: "3kA at 240V AC" },
      { key: "Mount", value: "Standard Din Rail lock" }
    ],
    features: ["Trips nearly instantly on severe short-circuits", "Toggle is lockable in off-mode for safe maintenance", "High thermal durability"],
    applications: "Boiler, air conditioning, oven, or sub-ring lighting power lines.",
    installationGuide: "Clip securely onto DB rail, lock terminal wire under compression screw with solid torque.",
    warranty: "2 Year replacement guarantee."
  },
  {
    id: "P-025",
    name: "Sunsynk 5kW Hybrid Solar Inverter Pure Sine",
    brand: "Sunsynk",
    category: "Solar Equipment",
    description: "World-class 48V hybrid solar energy inverter. Dual MPPT trackers allow maximizing panels. Pure sine-wave grid feedback control system.",
    price: 15450,
    rating: 4.9,
    reviewsCount: 15,
    availability: "In Stock (3 units available on-site)",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "AC Output Power", value: "5000 Watts continuous" },
      { key: "Battery Volt", value: "48V Nominal Lithium/Lead compat" },
      { key: "Solar Input Power", value: "Up to 6500W Solar PV Max input" }
    ],
    features: ["Touchscreen LCD color monitor dashboard", "Dynamic grid peak-shaving / offgird battery prioritization", "IP65 outdoor waterproof rating"],
    applications: "Sovereign home backup power, solar setups, industrial offices off-grid conversion.",
    installationGuide: "Must be commissioned on wall board by a SADC-certified professional solar electrician. Ground securely.",
    warranty: "5-Year full factory warranty."
  },
  {
    id: "P-026",
    name: "Pedrollo PKm 60 Peripheral Water Pump 0.5HP",
    brand: "Pedrollo",
    category: "Water Pumps",
    description: "Extremely reliable peripheral booster pump tailored for boosting domestic water line pressure and suction distribution.",
    price: 1890,
    rating: 4.8,
    reviewsCount: 31,
    availability: "In Stock (15 units)",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Power Output", value: "0.37 kW / 0.5 HP" },
      { key: "Max Flow Rate", value: "40 Litres/min" },
      { key: "Max Head Lift", value: "40 meters" }
    ],
    features: ["Cast iron structural pump body with epoxy anti-rust treatments", "Brass impeller with radial peripheral blades to prevent locking", "Integrated overload thermal motor protection"],
    applications: "Boosting domestic line pressure, drawing water from shallow storage tanks, garden irrigation feeds.",
    installationGuide: "Install in a dry, ventilated, and weatherproof shelter. Prime the pump cavity with water completely before initial boot.",
    warranty: "2 Year Pedrollo Warranty."
  },
  {
    id: "P-027",
    name: "Ryobi 5.5kVA Four-Stroke Key-Start Petrol Generator",
    brand: "Ryobi",
    category: "Generators",
    description: "Heavy commercial 4-stroke air-cooled generator. Features digital display panel, key start switch, and automatic voltage regulation (AVR).",
    price: 12950,
    rating: 4.8,
    reviewsCount: 16,
    availability: "In Stock (4 items ready in yard)",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Maximum Output", value: "5500 Watts continuous rated" },
      { key: "Starting System", value: "Electric Key Start with pulling cord backup" },
      { key: "Fuel Reservoir", value: "25 Litres unleaded (Approx 10 Hours use)" }
    ],
    features: ["AVR module protects computers and phones from power ripples", "Sturdy wheel kit with soft-grip handle fold bars", "Overload trip switches and oil alert system"],
    applications: "Home backup power, small construction sites, remote farming operations.",
    installationGuide: "Add four-stroke oil to dipstick level prior to initial startup. Operate in outdoor open-air environments only.",
    warranty: "2 Year Ryobi warranty."
  },
  {
    id: "P-028",
    name: "Bosch Professional GSB 13 RE Impact Drill 600W",
    brand: "Bosch",
    category: "Power Tools",
    description: "Compact and powerful impact drill, ideal for work in masonry, wood, and concrete. Robust build with ergonomic soft grip.",
    price: 1295,
    rating: 4.9,
    reviewsCount: 19,
    availability: "In Stock (12 units)",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Power Output", value: "600 Watts" },
      { key: "No-load speed", value: "0 - 2800 rpm" },
      { key: "Impact rate", value: "0 - 44800 bpm" }
    ],
    features: [
      "Extremely handy: No bigger than a glove and weighs only 1.8 kg",
      "Softgrip for a secure, comfortable hold during extended operations",
      "Robust double-sleeve metal keyless chuck for secure bit holding"
    ],
    applications: "Core masonry drilling, wood boring, screw installation, lightweight steel drilling.",
    installationGuide: "Choose correct drill bit (masonry vs wood/metal). Insert fully into chuck and tighten before turning on.",
    warranty: "1 Year Standard Warranty. Extendable to 3 years with professional registration."
  },
  {
    id: "P-029",
    name: "Makita Angle Grinder 115mm (720W)",
    brand: "Makita",
    category: "Power Tools",
    description: "Heavy-duty handy grinder from Makita. Features small circumference barrel grip, high heat resistance, and lab-designed labyrinth seal.",
    price: 1150,
    rating: 4.8,
    reviewsCount: 22,
    availability: "In Stock (18 units)",
    image: "https://images.unsplash.com/photo-1540103711724-ebf833bde8d1?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Disc Diameter", value: "115 mm" },
      { key: "Power", value: "720W motor" },
      { key: "Rot Velocity", value: "11000 rpm" }
    ],
    features: [
      "Machined bevel gears for prolonged mechanical life span",
      "Labyrinth construction blocks foreign ingress from motor internals",
      "Deployable side-handle mountable on either left or right flank"
    ],
    applications: "Cutting steel beams, smoothing welds, scouring bricks, restoring old spade profiles.",
    installationGuide: "Always wear safety goggles. Ensure safety guard is correctly aligned before fitting cut-off or grinding wheels.",
    warranty: "1 Year Professional Warranty."
  },
  {
    id: "P-030",
    name: "Stanley 6-Piece Cushioned Grip Screwdriver Set",
    brand: "Stanley",
    category: "Hand Tools",
    description: "Premium tools set with high-grade chrome vanadium steel shafts. Soft micro-grip handles handle immense torque without slipping.",
    price: 185,
    rating: 4.7,
    reviewsCount: 36,
    availability: "In Stock (50 sets)",
    image: "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Set capacity", value: "3 Flatheads, 3 Pozidriv (Philips)" },
      { key: "Metal Material", value: "Hardened Chrome Vanadium Shafts" },
      { key: "Magnetic Tips", value: "Yes, blackened magnetic bits" }
    ],
    features: ["Color-coded caps speed up right tool selection", "Handle shapes promote excellent grip with minimal palm strain", "SABS standard testing approved"],
    applications: "Electrical hookups, machine maintenance, domestic appliance repairs, woodwork framing adjustments.",
    installationGuide: "Engage flat/cross driver tip fully with the screw head prior to twisting to prevent stripping.",
    warranty: "Lifetime regional service guarantee by Stanley."
  },
  {
    id: "P-031",
    name: "Gardena Comfort Grass Shear & Trimmer",
    brand: "Gardena",
    category: "Garden Equipment",
    description: "Durable manual garden grass edger. Ultra-sharp non-stick steel cutting blades make trimming border lines accurate and smooth.",
    price: 220,
    rating: 4.6,
    reviewsCount: 15,
    availability: "In Stock (32 units)",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Blade Type", value: "Non-stick steel 360 degree swiveling" },
      { key: "Handle Design", value: "Ergonomic soft plastic loop tabs" },
      { key: "Lock Class", value: "Single-hand safety lever" }
    ],
    features: ["Allows easy cutting along lawn edges and block walls", "Integrated blade tensioning controls for various lawn counts", "Highly resistant to leaf sap juices"],
    applications: "Cutting lawns boundary lines, maintaining ornamental flower gardens.",
    installationGuide: "Wipe down with a damp cloth after trimming session. Apply high-grade mineral lubricant to joint hinge annually.",
    warranty: "25 Year Gardena manufacturer warranty."
  },
  {
    id: "P-032",
    name: "Patio Luxe 4-Piece Wicker Conversation Garden Set",
    brand: "Patio Luxe",
    category: "Outdoor Furniture",
    description: "Luxurious outdoor structural steel reinforced wicker conversation set. Complete with water-repellent off-white seating cushions.",
    price: 3450,
    rating: 4.9,
    reviewsCount: 8,
    availability: "In Stock (3 pallets in box)",
    image: "https://images.unsplash.com/photo-1595514534807-68cf650b2ed6?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Set includes", value: "1 Double Sofa, 2 Armchairs, 1 Glass Coffee Table" },
      { key: "Material", value: "UV proof PE Rattan on powder-coated steel frame" },
      { key: "Glass Sheet", value: "5mm tempered transparent glass topper" }
    ],
    features: ["Lightweight components are easily moved around outdoor patios", "Cushion cases are zippered and machine washable", "Resists cracking under harsh summer heat"],
    applications: "Modern home patios, swimming pool lounge decks, regional resort reception setups.",
    installationGuide: "Follow the labeled hex bolt structural assembly guide. Tighten all joints manually before utilizing the seats.",
    warranty: "2 Year weathering guarantee."
  },
  {
    id: "P-033",
    name: "Weber Original Kettle Charcoal Braai Grill 47cm",
    brand: "Weber",
    category: "Braai Equipment",
    description: "The absolute standard for elite outdoor slow grilling. Features porcelain-enameled heavy steel dome and efficient ash sweep controls.",
    price: 2250,
    rating: 5.0,
    reviewsCount: 45,
    availability: "In Stock (15 units in box)",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Cooking Grate Diameter", value: "47 cm" },
      { key: "Steel Finish", value: "Baked Glass-fused Porcelain Enameled Dome" },
      { key: "Ash system", value: "Aluminium One-Touch ash sweeper" }
    ],
    features: ["Extreme lid heat shield prevents hand burns", "Dual air ventilation dampers allow fine temperature controls", "Rust-resistant aluminized steel components"],
    applications: "Traditional outdoor cooking, Sunday braai sessions, slow meat smoking.",
    installationGuide: "Assemble metal tripod legs securely. Use only quality charcoal briquettes. Clean grill grids with wire brush while warm.",
    warranty: "10 Year porcelain dome warranty."
  },
  {
    id: "P-034",
    name: "Franke Double Bowl Stainless Steel Kitchen Sink",
    brand: "Franke",
    category: "Kitchen Fixtures",
    description: "Premium drop-in kitchen double sink. Complete with waste basket strainers and sound deadening underlay layers.",
    price: 1650,
    rating: 4.8,
    reviewsCount: 14,
    availability: "In Stock (12 units)",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Sink Format", value: "Double Bowl Drop-in with Right drain board" },
      { key: "Metal thickness", value: "0.8mm Stainless Steel Grade 304" },
      { key: "Dimensions", value: "1160mm x 500mm outer layout" }
    ],
    features: ["Resists acids, corrosion, and severe impact", "Sleek satin surface is easy to sanitize", "Large bowl depth facilitates large cooking pans"],
    applications: "Luxury home sculleries, catering kitchen basins, washup islands.",
    installationGuide: "Requires cutting counter template meticulously. Seal rims with anti-fungal clear silicone before latching under-clips.",
    warranty: "25 Year steel grade warranty."
  },
  {
    id: "P-035",
    name: "Cobra Chrome Single Lever Basin Mixer Tap",
    brand: "Cobra",
    category: "Bathroom Fixtures",
    description: "Sophisticated hot and cold sink spout tap. Features heavy solid brass core with a flawless brilliant chrome polish layer.",
    price: 795,
    rating: 4.7,
    reviewsCount: 20,
    availability: "In Stock (34 units)",
    image: "https://images.unsplash.com/photo-1620626011160-9928f1b2b64a?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Faucet type", value: "Single Lever Basin Mixer" },
      { key: "Fitting Class", value: "Standard G1/2 Flexi Hose feeds included" },
      { key: "Cartridge", value: "Durable Ceramic Disc technology" }
    ],
    features: ["Neoperl flow aerator saves 45% water usage and controls splash", "Solid solid lead-free brass frame build", "Vibrant chrome mirror polish"],
    applications: "Bathroom vanity washbasins, corporate restroom basins.",
    installationGuide: "Feed flexible inlet hoses down basin hole. Torque solid anchor nuts under rubber gasket and connect to wall angle valves.",
    warranty: "10 Year Cobra local cartridge guarantee."
  },
  {
    id: "P-036",
    name: "Betta Close-Coupled Ceramic Toilet Suite & Seat",
    brand: "Betta",
    category: "Sanitary Ware",
    description: "First-quality vitreous china ceramic toilet. High-flow dual flush mechanism (6L / 3L options) for efficient water use. Clean lines.",
    price: 1450,
    rating: 4.8,
    reviewsCount: 22,
    availability: "In Stock (16 boxes)",
    image: "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Suite format", value: "Close-coupled cistern + pan set" },
      { key: "Toilet Seat", value: "Standard high strength poly seat and flap" },
      { key: "Outlet Trapping", value: "Standard P-Trap configuration" }
    ],
    features: ["Double coated glossy glaze stops sludge adherence", "Water-saving dual flush system SABS certified", "Quiet hydraulic quiet mechanism"],
    applications: "Home lavatories, corporate restroom facilities.",
    installationGuide: "Mount pan into floor utilizing anti-chemical wax ring gasket and plastic toilet screws. Secure tank to wall studs properly.",
    warranty: "20 Year ceramic body warranty."
  },
  {
    id: "P-037",
    name: "HDPE Compression Male Adaptor Fittings Peg (50mm)",
    brand: "SADC Plast",
    category: "Plumbing Supplies",
    description: "Industrial strength compression threaded fitting. High tensile nylon compression ring forms tight lock with heavy HDPE pipes.",
    price: 45,
    rating: 4.5,
    reviewsCount: 65,
    availability: "In Stock (210 units)",
    image: "https://images.unsplash.com/photo-1582010901423-f4478f6dcf3a?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Pipe Diameter", value: "50mm OD HDPE Standard" },
      { key: "Thread Profile", value: "1.5 Inch Male BSP Thread" },
      { key: "Pressure Rating", value: "PN16 (Up to 16 Bar pressure)" }
    ],
    features: ["Zero copper components, zero electrolysis rot danger", "Excellent resistance to corrosive agricultural chemicals", "Interlocking split ring lock grips HDPE secure"],
    applications: "Main solar water tank lines, farm pipeline routing, booster pump outlet connects.",
    installationGuide: "Chamber HDPE tube ends cleanly, insert past dry O-Ring gasket until bottoming out, torque lock collar tight using wrench.",
    warranty: "Guaranteed leak-free performance."
  },
  {
    id: "P-038",
    name: "Standard PVC Gutter Downpipe White (110mm x 6m)",
    brand: "SADC Plast",
    category: "PVC Pipes",
    description: "Commercial white PVC pipe designed for heavy gutter downflows. UV-stabilized PVC resists yellowing and cracking under direct sun.",
    price: 110,
    rating: 4.4,
    reviewsCount: 15,
    availability: "In Stock (120 lengths)",
    image: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Outer Diameter", value: "110 mm SADC Standard" },
      { key: "Length", value: "6.0 Meters" },
      { key: "Wall thickness", value: "1.5 mm Class 0" }
    ],
    features: ["Non-corrosive plumbing pipe", "Lightweight material speeds up high scaffolding layouts", "Highly compatible with PVC solvent cement compounds"],
    applications: "Rainwater harvesting channels, stormwater surface drainage, toilet vent lines.",
    installationGuide: "Clean socket interiors with sandpaper. Apply PVC solvent adhesive evenly, join lengths firmly with quick twist.",
    warranty: "15 Year weathering warranty."
  },
  {
    id: "P-039",
    name: "Hard-Drawn Copper Tubing Class 0 (15mm x 5.5m)",
    brand: "SADC Copper",
    category: "Copper Pipes",
    description: "Extra durable seamless raw copper pipe. Excellent for domestic hot and cold tap water transport lines. Hygienic metal.",
    price: 320,
    rating: 4.7,
    reviewsCount: 12,
    availability: "In Stock (64 lengths)",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Pipe Diameter", value: "15 mm outer" },
      { key: "Wall Class", value: "Class 0 (Extra light domestic use)" },
      { key: "Length", value: "5.5 Meters" }
    ],
    features: ["Pure copper prevents chemical leaching and bacteria growth", "Allows high water pressure flow bounds", "Easily joined utilizing solder or compression fittings"],
    applications: "High pressure hot-water lines, boiler connections, plumbing lines.",
    installationGuide: "Clean joints with steel wool. Paint with solder flux. Apply high-heat propane gas torch flame and wire lead-free solder.",
    warranty: "SABS plumbing pipe SANS 460 compliance."
  },
  {
    id: "P-040",
    name: "JoJo Vertical Water Tank (5000L)",
    brand: "JoJo",
    category: "Water Tanks",
    description: "High capacity storage tank forged from premium food-grade polyethylene. Ideal for secure rain harvesting and utility storage.",
    price: 6250,
    rating: 4.9,
    reviewsCount: 41,
    availability: "In Stock (8 units ready in yard)",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Capacity", value: "5000 Litres" },
      { key: "Diameter", value: "1820 mm" },
      { key: "Height", value: "2100 mm" },
      { key: "Material", value: "Food-grade UV insulated LLDPE" }
    ],
    features: [
      "Agri-heavy duty build structure",
      "Black interior lining inhibits algae growth",
      "Supplied with brass outlet fitting and premium mesh lid filter",
      "10 Year Guarantee"
    ],
    applications: "Household backup supply, rainwater harvesting, agricultural store, fire protection reserves.",
    installationGuide: "Must be installed on a solid, level concrete plinth with thickness of at least 85mm. Ensure base is wider than tank.",
    warranty: "10 Year Guarantee against manufacturer defects."
  },
  {
    id: "P-041",
    name: "Ruwag Premium High-Tensile Wood Screws (100pack)",
    brand: "Ruwag",
    category: "Fasteners",
    description: "Premium counter-sunk Pozidriv steel wood screws. Expertly threaded and coated with zinc-plated defense layer to inhibit rust.",
    price: 125,
    rating: 4.4,
    reviewsCount: 6,
    availability: "In Stock (110 boxes)",
    image: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Screws Count", value: "100 units" },
      { key: "Size", value: "4.5mm x 50mm" },
      { key: "Drive Standard", value: "Pozi No. 2" }
    ],
    features: [
      "Smooth wax dry-glide coating reduces friction during torque insertions",
      "Aggressive deep screw thread provides maximal pull-out defense",
      "Serrated cutting tip prevents wood splitting in most softwoods"
    ],
    applications: "Deck carpentry, cabinet assembly, structural framing joins, general DIY craft projects.",
    installationGuide: "Pre-drill pilot hole for absolute precision and snug seating, especially when assembling hard timber products.",
    warranty: "Quality assured Ruwag standard durability."
  },
  {
    id: "P-042",
    name: "Heavy Duty Industrial Hex Bolts & Nuts M12 (20pack)",
    brand: "Ruwag",
    category: "Bolts",
    description: "High-yield high-tensile structural carbon steel bolts. Standard zinc plating resists industrial corrosion. Complete with matching lock nuts.",
    price: 140,
    rating: 4.8,
    reviewsCount: 15,
    availability: "In Stock (45 boxes)",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Sizing", value: "M12 Bolt Diameter x 80mm Length" },
      { key: "Pack Size", value: "20 pieces with washers" },
      { key: "Grade Class", value: "Class 8.8 Structural Tensile strength" }
    ],
    features: ["Extremely tough steel resists shearing", "Precision cut thread limits thread-slippage under heavy vibration", "Spanner width 19mm standard"],
    applications: "Structural timber carpentry, trailer repairs, steel scaffolding joins, industrial mixer mountings.",
    installationGuide: "Slide through pre-drilled 12.5mm hole. Fit standard flat washers on both sides and torque down nut securely.",
    warranty: "Guaranteed Class 8.8 mechanical standards."
  },
  {
    id: "P-043",
    name: "Zinc Plated Hexagonal Nuts Assortment Box (150pack)",
    brand: "Ruwag",
    category: "Nuts",
    description: "Comprehensive grid array storage box containing industrial grade zinc-plated replacement hex nuts. Sizes M6 to M12.",
    price: 110,
    rating: 4.6,
    reviewsCount: 9,
    availability: "In Stock (80 boxes)",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Pack size", value: "150 Hex Nuts with clear sorting organizer box" },
      { key: "Nut sizes included", value: "M6 (50pcs), M8 (40pcs), M10 (35pcs), M12 (25pcs)" },
      { key: "Material", value: "Cold-forged carbon steel zinc plated" }
    ],
    features: ["Exceptional thread precision", "Excellent resistance to typical workshop water/grease corrosion", "Organized durable clear carry kit"],
    applications: "Contractor toolboxes, garage vehicle repairs, structural steel work adjustments.",
    installationGuide: "Choose correct sizing key to align with bolt thread. Do not over-torque past strip threshold limits.",
    warranty: "Assured dimensional compliance."
  },
  {
    id: "P-044",
    name: "Drywall Bugle Head Black Screws Coarse (500pack)",
    brand: "Ruwag",
    category: "Screws",
    description: "Carbon steel coarse thread gypsum wall board screws. Black phosphate coating prevents paint adhesion failures and resists oxidation.",
    price: 95,
    rating: 4.8,
    reviewsCount: 38,
    availability: "In Stock (150 boxes)",
    image: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Thread Type", value: "Coarse single-lead thread" },
      { key: "Size", value: "3.5mm x 25mm" },
      { key: "Box Yield", value: "500 pieces" }
    ],
    features: ["Bugle head locks down gypsum drywall flat without tearing skin", "Hardened steel tips pierce steel studs easily", "Standard Phillips No. 2 drive"],
    applications: "Hanging drywall ceilings, timber frame partitions, lightweight timber crafts.",
    installationGuide: "Set drill clutch limit correctly to avoid sinking screw too deep which damages drywall core structure.",
    warranty: "Guaranteed sharp point SADC compliance."
  },
  {
    id: "P-045",
    name: "Mica-Safe SADC Approved Steel-Toe Safety Boots",
    brand: "Mica-Safe",
    category: "Safety Equipment",
    description: "Ultra durable agricultural and industrial utility safety boots. SANS certified. Hardened steel toe-cap resists fatal drop weights.",
    price: 395,
    rating: 4.7,
    reviewsCount: 52,
    availability: "In Stock (64 pairs)",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Standards", value: "SANS SABS 20345 certified" },
      { key: "Toe Protection", value: "200 Joule steel toe-cap protection" },
      { key: "Sole Variant", value: "Dual density oil resistant PU sole" }
    ],
    features: ["Genuine high quality split leather uppers", "Anti-slip sole treads prevent falls on wet concrete slabs", "Shock absorbing heel layer pads feet"],
    applications: "Masonry sites, bulk steel handling, industrial warehouses, heavy farm tasks.",
    installationGuide: "Lace up fully to ankle to ensure maximum ligament support. Clean leather weekly with water and dry naturally.",
    warranty: "6 Months site endurance replacement warranty."
  },
  {
    id: "P-046",
    name: "Bio-Clean Heavy-Duty Concrete Cleaner & Degreaser",
    brand: "Bio-Clean",
    category: "Cleaning Products",
    description: "Highly concentrated professional cleaning formula. Digests motor grease, hydraulic spills, and mould stains safely.",
    price: 145,
    rating: 4.5,
    reviewsCount: 16,
    availability: "In Stock (50 bottles)",
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Fluid Volume", value: "5.0 Litres" },
      { key: "Chemical Profile", value: "Biodegradable water-soluble degreaser" },
      { key: "Concentration", value: "Super concentrate (Dilute up to 1:10)" }
    ],
    features: ["Acid-free formula prevents etching finished pavers", "Excellent on grease oil slicks in garages", "Environmentally friendly, water runoff safe"],
    applications: "Scouring oily garage floors, brick pavers cleaning, driveway restoration.",
    installationGuide: "Dilute with hot water, brush onto oil spots using hard bristles, let rest for 10 minutes, scour and rinse with hose.",
    warranty: "Guaranteed oil digestion capability."
  },
  {
    id: "P-047",
    name: "Mica-Bond Porcelain & Ceramic Tile Adhesive (20kg)",
    brand: "Mica-Bond",
    category: "Adhesives",
    description: "Exceptional cement-based floor tile adhesive. Fortified with polymer additives to guarantee high adhesion grip for heavy porcelain.",
    price: 85,
    rating: 4.8,
    reviewsCount: 78,
    availability: "In Stock (220 bags in yard)",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Weight", value: "20 kg" },
      { key: "Setting Time", value: "Open-time: 20 minutes, trafficable: 24 hours" },
      { key: "Standards", value: "SABS 1200 Grade C adhesion standards" }
    ],
    features: ["Reduced slip capability, holds heavy tiles flat", "Waterproof formula suitable for outdoor patios and pool bases", "Superb workability and spread"],
    applications: "Porcelain tiles, ceramics, natural slate, glass mosaics, concrete sub-floors.",
    installationGuide: "Blend with 5.5 Litres of clean water using electrical mixer paddle. Apply using 10mm notched trowel.",
    warranty: "Manufacturer guaranteed adhesive duration."
  },
  {
    id: "P-048",
    name: "Sikaflex 11FC Polyurethane Joint Sealant (300ml)",
    brand: "Sika",
    category: "Sealants",
    description: "Multi-purpose high elasticity concrete adhesive and expansion joint sealant. Resists vibration and thermal movements.",
    price: 115,
    rating: 4.9,
    reviewsCount: 30,
    availability: "In Stock (120 sausages)",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Volume", value: "300 ml cartridge" },
      { key: "Elongation limit", value: "Up to 400%" },
      { key: "Curing Rate", value: "3.0mm per 24 hours" }
    ],
    features: ["Permanently elastic, won't harden and split", "Adheres to concrete, brick, plaster, PVC, and steel", "Excellent weathering and water insulation properties"],
    applications: "Sealing concrete expansion joints, framing window trims, rain-gutters sealing.",
    installationGuide: "Apply into dry joints utilizing standard caulking gun. Tool with light soapy water for smooth finish profile.",
    warranty: "Guaranteed 15-Year joint elasticity."
  },
  {
    id: "P-049",
    name: "Bostik Premium Anti-Fungal Clear Silicone (280ml)",
    brand: "Bostik",
    category: "Silicone",
    description: "Premium sanitary grade silicone. Formula contains powerful anti-fungal agents to prevent black mold stains in wet rooms.",
    price: 55,
    rating: 4.7,
    reviewsCount: 42,
    availability: "In Stock (180 tubes)",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Size", value: "280 ml cartridge" },
      { key: "Curing Type", value: "Acetoxy sanitary grade cure" },
      { key: "Color", value: "Optically Clear" }
    ],
    features: ["100% mold-proof anti-fungal action", "Extremely flexible, waterproof seals around porcelain sinks", "UV-resistant, color remains stable"],
    applications: "Sealing washbasins, bath borders, shower floor boundaries, toilet pan base seals.",
    installationGuide: "Joint must be perfectly bone-dry and oil-free. Snip nozzle at angle and squeeze continuous smooth bead.",
    warranty: "Guaranteed mold protection for 10 years."
  },
  {
    id: "P-050",
    name: "Premium 5-Tier Boltless Metal Utility Shelving Rack",
    brand: "Mica-Store",
    category: "Storage",
    description: "Industrial strength boltless garage racking. Features rigid galvanized frame with 5 thick adjustable MDF support shelves.",
    price: 595,
    rating: 4.8,
    reviewsCount: 22,
    availability: "In Stock (38 racks)",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Dimensions", value: "1800mm (H) x 900mm (W) x 400mm (D)" },
      { key: "Weight Capacity", value: "175 kg per shelf (875 kg total maximum)" },
      { key: "Chassis Material", value: "Powdercoated rustproof steel" }
    ],
    features: ["Boltless layout assembly requires only hammer tap", "Split system frame permits configuration as workbench table", "Stable heavy items base"],
    applications: "Store garages, retail inventory rooms, small business archive vaults.",
    installationGuide: "Interlock steel beams into upright framing slots. Place reinforcing cross spans before slotting in MDF boards.",
    warranty: "5 Year structural load warranty."
  },
  {
    id: "P-051",
    name: "Elegant Textured Linen Drop-Ring Curtains (Single)",
    brand: "Matsapha Decor",
    category: "Home Décor",
    description: "Premium single drop-ring modern curtain. Beautifully textured heavy gray linen blend blocks solar glare elegantly.",
    price: 180,
    rating: 4.6,
    reviewsCount: 19,
    availability: "In Stock (40 items in yard)",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Dimensions", value: "220cm drop height x 140cm width" },
      { key: "Material", value: "Heavy Polyester-Linen Blend weave" },
      { key: "Eyelets", value: "8 Satin-Chrome plated rings (40mm ID)" }
    ],
    features: ["Generates a beautiful natural ripple drape line", "Provides thermal insulation properties to warm rooms", "Durable wash-cycle endurance"],
    applications: "Lounge window framing, bedroom window sets, modern patio doorways.",
    installationGuide: "Slide drop rings over standard stainless steel curtain rods. Steam lightly to dissolve packaging creases.",
    warranty: "1 Year cloth fade warranty."
  },
  {
    id: "P-052",
    name: "Bantex Lever Arch File Folders Black (10pack)",
    brand: "Bantex",
    category: "Office Supplies",
    description: "SADC executive Lever Arch binders. Built with ultra-thick structural board and dynamic stainless steel finger locking rings.",
    price: 295,
    rating: 4.8,
    reviewsCount: 11,
    availability: "In Stock (64 packs)",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Paper sizing", value: "A4 Standard portrait layout" },
      { key: "Spine width", value: "70 mm (Holds 600 paper sheets)" },
      { key: "Pack size", value: "10 matching archive folders" }
    ],
    features: ["Patented Rado file ring closure system supports vertical stacking", "Reinforced steel edge wraps prevent cardboard splitting", "Large slide-out spine label"],
    applications: "Construction company invoice books, architectural blueprint filing systems, offices.",
    installationGuide: "Snap open lever files, load punched papers, lock bar selector down to secure inventory sheets.",
    warranty: "Lifetime mechanism guarantee by Bantex."
  },
  {
    id: "P-053",
    name: "Heavy Duty Webbing Cargo Lash Ratchet Strap (5 Ton)",
    brand: "SADC Industrial",
    category: "Industrial Supplies",
    description: "Industrial strength polyester cargo tiedown belt. Heavy alloy steel ratchet lever tensioner. Double J-hooks.",
    price: 165,
    rating: 4.9,
    reviewsCount: 30,
    availability: "In Stock (80 straps)",
    image: "https://images.unsplash.com/photo-1508847154043-be12360c7a0e?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Width", value: "50 mm dense weave" },
      { key: "Length", value: "8.0 Meters" },
      { key: "Lashing capacity", value: "5000 kg (5.0 Tons breaking bounds)" }
    ],
    features: ["Heavy duty strap refuses weathering stretching", "Ergonomic lock lever allows quick high-pressure tension bounds", "Engineered to SANS cargo transport directives"],
    applications: "Securing heavy cement bags, lumber bundles, and tanks on crane flatbeds or utility bakkies.",
    installationGuide: "Feed raw ribbon through ratchet spindle spool. Hook J-ends to heavy deck brackets. Jack ratchet lever until strap is solid.",
    warranty: "Strength certification stamped on tag."
  },
  {
    id: "P-054",
    name: "Lasher Professional Falcon Solid Steel Wheeled Wheelbarrow",
    brand: "Lasher",
    category: "Agricultural Equipment",
    description: "Legendary heavy duty solid steel concrete pan wheelbarrow. Complete with SADC robust pneumatic wheel and structural steel frames.",
    price: 850,
    rating: 5.0,
    reviewsCount: 34,
    availability: "In Stock (22 units ready in yard)",
    image: "https://images.unsplash.com/photo-1531824475211-72b949baabda?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Volume Capacity", value: "65 Litres wet cement core load" },
      { key: "Bowl Material", value: "1.2mm deep drawn pressed carbon steel pan" },
      { key: "Wheel Variant", value: "Heavy pneumatic rubber with steel ball-bearing" }
    ],
    features: ["Baked protective coatings resist rust and concrete corrosion", "Solid structural legs are reinforced to withstand heavy drops", "Ergonomic grips simplify bulk aggregate hauling"],
    applications: "Farms, gardens, construction site transport, loose sand grading.",
    installationGuide: "Ships fully assembled ready to haul concrete. Inspect wheel tire pressure before loading heavy aggregates.",
    warranty: "5 Year Lasher factory guarantee."
  },
  {
    id: "P-055",
    name: "Shield Premium Car Wash & Carnauba Wax (5L)",
    brand: "Shield",
    category: "Automotive Accessories",
    description: "Premium high foaming automotive soap. Infused with natural carnauba wax to leave a radiant mirror water-wicking shine.",
    price: 115,
    rating: 4.6,
    reviewsCount: 15,
    availability: "In Stock (50 canisters)",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400",
    specifications: [
      { key: "Volume", value: "5.0 Litres" },
      { key: "PH", value: "Balanced 7.0 Neutral (Safe on paint clear coats)" },
      { key: "Concentrate Formula", value: "Wash and Wax 2-in-1 hybrid action" }
    ],
    features: ["Dense micro-bubbles lift stubborn road grime and tar spots safely", "Carnauba wax layer repels regional dust and rainy water lines", "Extremely economical dilutions"],
    applications: "Washing commercial delivery trucks, contractor bakkies, family cars.",
    installationGuide: "Mix 50ml of concentrate wash into a 10-litre bucket of warm water. Apply utilizing microfiber washing mitts.",
    warranty: "Guaranteed high-shine Shield warranty."
  }
];

// 1. DYNAMIC API FOR PRODUCTS
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const { name, brand, category, description, price, availability, image } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ error: "Missing required product fields (name, price, category)" });
  }
  const newProduct = {
    id: `P-00${products.length + 1}`,
    name,
    brand: brand || "Generic",
    category,
    description: description || "",
    price: Number(price),
    rating: 5.0,
    reviewsCount: 0,
    availability: availability || "In Stock (10 units)",
    image: image || "https://images.unsplash.com/photo-1531824475211-72b949baabda?auto=format&fit=crop&q=80&w=400",
    specifications: [{ key: "Inception", value: "Newly Added Product" }],
    features: ["Expert product chosen by team"],
    applications: "General Use",
    installationGuide: "No special instructions",
    warranty: "1 Year general service"
  };
  products.unshift(newProduct);
  res.status(201).json(newProduct);
});

app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const initialLen = products.length;
  products = products.filter(p => p.id !== id);
  if (products.length === initialLen) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json({ message: "Product deleted successfully" });
});

// 2. DYNAMIC API FOR QUOTES
app.get("/api/quotes", (req, res) => {
  res.json(quotes);
});

app.post("/api/quotes", (req, res) => {
  const { customerName, email, phone, projectType, items, notes, planFile, boqFile, imageFiles } = req.body;
  if (!customerName || !email || !items || !items.length) {
    return res.status(400).json({ error: "Missing required fields (customerName, email, items)" });
  }
  
  const totalPrice = items.reduce((sum: number, item: any) => sum + (Number(item.price) * Number(item.quantity)), 0);
  const newQuote = {
    id: `Q-${1000 + quotes.length + 1}`,
    customerName,
    email,
    phone: phone || "Not Provided",
    projectType: projectType || "General Store Quotation",
    items: items.map((i: any) => ({
      name: i.name,
      quantity: Number(i.quantity),
      price: Number(i.price),
      brand: i.brand || "Mica Selected"
    })),
    status: "Pending",
    notes: notes || "",
    planFile: planFile || null,
    boqFile: boqFile || null,
    imageFiles: imageFiles || [],
    createdAt: new Date().toISOString(),
    totalPrice: totalPrice
  };
  quotes.unshift(newQuote);
  res.status(201).json(newQuote);
});

app.patch("/api/quotes/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const quote = quotes.find(q => q.id === id);
  if (!quote) {
    return res.status(404).json({ error: "Quotation not found" });
  }
  quote.status = status || quote.status;
  res.json(quote);
});

// 3. DYNAMIC API FOR FEEDBACK/INQUIRIES
app.get("/api/inquiries", (req, res) => {
  res.json(inquiries);
});

app.post("/api/inquiries", (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields (name, email, message)" });
  }
  const newInq = {
    id: `INQ-${500 + inquiries.length + 1}`,
    name,
    email,
    phone: phone || "Not Provided",
    subject: subject || "General Hardware Request",
    message,
    status: "New",
    createdAt: new Date().toISOString()
  };
  inquiries.unshift(newInq);
  res.status(201).json(newInq);
});

// 4. DYNAMIC API FOR CAREER VACANCIES
app.get("/api/careers", (req, res) => {
  res.json(careerApplications);
});

app.post("/api/careers", (req, res) => {
  const { name, email, phone, position, experience } = req.body;
  if (!name || !email || !position) {
    return res.status(400).json({ error: "Missing required application parameters" });
  }
  const newApp = {
    id: `APP-${800 + careerApplications.length + 1}`,
    name,
    email,
    position,
    phone: phone || "Not Provided",
    experience: experience || "Entered dynamically via application form.",
    status: "Submitted",
    createdAt: new Date().toISOString()
  };
  careerApplications.unshift(newApp);
  res.status(201).json(newApp);
});

// === CUSTOMER ACCOUNTS & ORDER TRACKING API ===

// 1. Register Client Account
app.post("/api/customers/register", (req, res) => {
  const { name, email, password, phone, contractorApproved, contractorNumber, preferences, addresses } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email and password are required fields." });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = customers.find(c => c.email.toLowerCase() === normalizedEmail);
  if (existing) {
    return res.status(400).json({ error: "An account is already registered with this email address." });
  }

  const newCustomer = {
    id: `C-${200 + customers.length + 1}`,
    name,
    email: normalizedEmail,
    phone: phone || "",
    password,
    contractorApproved: !!contractorApproved,
    contractorNumber: contractorNumber || "",
    preferences: preferences || { marketing: true, smsNotifications: true },
    addresses: addresses || {
      delivery: { street: "", city: "", province: "", postalCode: "" },
      billing: { street: "", city: "", province: "", postalCode: "" }
    },
    wishlist: []
  };

  customers.push(newCustomer);
  // Return user without password
  const { password: _, ...userSafe } = newCustomer;
  res.status(201).json(userSafe);
});

// 2. Login Client Account
app.post("/api/customers/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = customers.find(c => c.email.toLowerCase() === normalizedEmail);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Invalid email address or password. Please try again." });
  }

  const { password: _, ...userSafe } = user;
  res.json(userSafe);
});

// 3. Update Profile & Addresses
app.put("/api/customers/profile", (req, res) => {
  const { email, name, phone, preferences, addresses, password } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email is required to update profile." });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const userIndex = customers.findIndex(c => c.email.toLowerCase() === normalizedEmail);
  if (userIndex === -1) {
    return res.status(404).json({ error: "Customer profile not found." });
  }

  const user = customers[userIndex];
  if (name !== undefined) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (password !== undefined && password !== "") user.password = password;
  if (preferences !== undefined) user.preferences = { ...user.preferences, ...preferences };
  if (addresses !== undefined) user.addresses = { ...user.addresses, ...addresses };

  const { password: _, ...userSafe } = user;
  res.json(userSafe);
});

// 4. Update Wishlist in Customer Profile
app.post("/api/customers/wishlist", (req, res) => {
  const { email, wishlist } = req.body;
  if (!email || !wishlist || !Array.isArray(wishlist)) {
    return res.status(400).json({ error: "Email and wishlist array are required." });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = customers.find(c => c.email.toLowerCase() === normalizedEmail);
  if (!user) {
    return res.status(404).json({ error: "Customer not found." });
  }

  user.wishlist = wishlist;
  res.json({ success: true, wishlist: user.wishlist });
});

// 5. Submit Order (Direct Purchase)
app.post("/api/customers/orders", (req, res) => {
  const { customerEmail, customerName, phone, items, totalPrice, paymentMethod, deliveryMethod, deliveryAddress, quoteId } = req.body;
  if (!customerEmail || !items || !items.length) {
    return res.status(400).json({ error: "Customer email and order items are required." });
  }

  const newOrder = {
    id: `O-${2000 + orders.length + 1}`,
    quoteId: quoteId || null,
    customerEmail: customerEmail.trim().toLowerCase(),
    customerName: customerName || "Guest Customer",
    phone: phone || "",
    items: items.map((i: any) => ({
      name: i.name,
      quantity: Number(i.quantity),
      price: Number(i.price),
      brand: i.brand || "Mica Selected"
    })),
    totalPrice: Number(totalPrice),
    paymentMethod: paymentMethod || "card",
    deliveryMethod: deliveryMethod || "pickup",
    deliveryAddress: deliveryAddress || null,
    status: "Processing" as const,
    createdAt: new Date().toISOString()
  };

  // If order was created from an invoiced quote, lock quote state to completed/invoiced
  if (quoteId) {
    const q = quotes.find(quote => quote.id === quoteId);
    if (q) {
      q.status = "Invoiced"; // marked as approved/completed
    }
  }

  orders.unshift(newOrder);
  res.status(201).json(newOrder);
});

// 6. Get Customer Orders / History
app.get("/api/customers/orders", (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.json(orders); // Return all for Admin or general check
  }
  const matched = orders.filter(o => o.customerEmail.toLowerCase() === String(email).trim().toLowerCase());
  res.json(matched);
});

// 5. SECURE SERVER-SIDE GEMINI API ENDPOINT
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required for chatbot assistance." });
  }

  // Backup hardware knowledge engine in case API key is empty or calls fail
  const fallbackResponse = (prompt: string) => {
    const p = prompt.toLowerCase();
    if (p.includes("cement") || p.includes("slab") || p.includes("concrete")) {
      return "For a durable concrete slab, the recommended ratio is 1 part Afrisam SupaSet cement, 2.5 parts sand, and 3 parts stone (crushed rock). For a 5x4m slab with a standard 10cm depth, you will require a volume of 2 cubic meters, translating into roughly 17 to 20 bags of SupaSet cement (50kg), plus 2 tons of sand and 2.5 tons of stone. We have SupaSet at E115 per bag at Matsapha Mega Mica!";
    }
    if (p.includes("paint") || p.includes("mical") || p.includes("micatex") || p.includes("color")) {
      return "Plascon Micatex exterior textured paint is our best-selling shield against harsh UV rays. It spread-rates at 4-6 m² per Litre per coat. If you are painting a 20sqm wall (2 coats), you will need roughly 8-10 Litres of Plascon paint. Drop by the Lifestyle Centre and our staff will handle live paint mixing to any tone you specify!";
    }
    if (p.includes("tank") || p.includes("water") || p.includes("jojo")) {
      return "We highly recommend a JoJo Vertical Water Tank (5000L) priced at E6250. It features food-grade, algae-inhibiting lining and comes with standard brass outlets. Perfect for rainfall storage at home. You will also need a peripheral boost pump, such as our Pedrollo 0.5HP PKm 60 pump (E1890) to ensure continuous, high-pressure house-line distribution.";
    }
    if (p.includes("hours") || p.includes("open") || p.includes("close") || p.includes("contact")) {
      return "Matsapha Mega Mica is located at Shop B1, Matsapha Lifestyle Centre, Plot 186, Corner Ludvonga Lomawa Street, Matsapha, Eswatini. We are open Mon-Sats 08h00 - 17h00 and Sundays/Holidays 09h00 - 13h00. Phone: +268 2518 7851. Come visit us for all construction support!";
    }
    if (p.includes("tool") || p.includes("bosch") || p.includes("drill")) {
      return "We supply Bosch Professional GSB 13 RE drill (600W with impact speed pilot controls) at E1295, and Makita 115mm Angle Grinders at E1150. Both are highly durable electrical assets built for intense masonry/steel tasks.";
    }
    return "Thank you for contacting Matsapha Mega Mica! We are Eswatini's trusted home improvement depot. I can help recommend tools, estimate concrete volumes (slab mixes), advise on paint spreads (Plascon Micatex), configure JoJo water tank sizes, and detail plumbing materials. Let me know what project you are currently constructing!";
  };

  const userPrompt = messages[messages.length - 1]?.content || "";

  if (!ai) {
    // Graceful fallback when API key is missing
    const reply = fallbackResponse(userPrompt);
    return res.json({ reply });
  }

  try {
    const formattedMessages = messages.map(m => `${m.role === 'user' ? 'Customer' : 'Assistant'}: ${m.content}`).join("\n");
    const systemInstruction = 
      "You are the Official AI hardware store assistant for Matsapha Mega Mica, which is located at Shop B1, Matsapha Lifestyle Centre, Plot 186, Corner Ludvonga Lomawa Street, Matsapha, Eswatini (Phone: +268 2518 7851).\n" +
      "Your duties and capabilities:\n" +
      "1. Guide customers professionally about building materials, carpentry, power tools (such as Bosch professional drill for E1295, Makita grinder for E1150), paint mixing (Plascon Micatex 20L for E1650), plumbing, lighting, solar backup setups, fasteners and secure hardware accessories.\n" +
      "2. Guide calculators and estimations:\n" +
      "   - Paint estimation: Spread rate is 4-6 m² per Litre per coat. Urge double-coating exterior structures.\n" +
      "   - Concrete/cement estimation: Slabs mix formula is often 1 part cement (Afrisam SupaSet is E115), 2.5 parts sand, and 3 parts stone. Give real counts for specified Dimensions (Length * Width * Thickness in meters), and recommend 50kg bag specifications.\n" +
      "   - Water tanks sizing: JoJo Vertical 5000L tank (E6250) is standard. Suggest peripheral booster pumps (e.g. Pedrollo 0.5HP booster pump at E1890).\n" +
      "3. You must recommend actual store products where possible and always remind them they can select and add these products to their Online Quotation via the catalogue on this website!\n" +
      "4. Be friendly, clean, objective, structured, and prioritize Eswatini building conditions (such as warm summer rays, UV exposure, water protection measures).\n" +
      "Provide answers directly as clean text.";

    const contentPrompt = `${formattedMessages}\nAssistant:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contentPrompt,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    const replyText = response.text || fallbackResponse(userPrompt);
    res.json({ reply: replyText });
  } catch (err: any) {
    console.error("Gemini API execution error:", err);
    // Gracefully fallback to our local knowledge system on client/server errors
    const reply = fallbackResponse(userPrompt);
    res.json({ reply, note: "Loaded via backup local database model due to temporary network limit." });
  }
});

// Create Vite server dynamically in development, or serve built assets in production
async function run() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting on port ${PORT}`);
    console.log(`Development URL active on http://localhost:${PORT}`);
  });
}

run();
