import React, { useState, useEffect } from "react";
import { 
  Building, Hammer, Settings, Phone, Calendar, Search, MapPin, 
  Trash2, ClipboardCheck, ArrowRight, Sparkles, Filter, 
  ChevronRight, Bookmark, Building2, HardHat, FileText, Check, 
  AlertCircle, Star, Award, ShieldCheck, Mail, Send, Compass,
  Download, PlayCircle, Newspaper, Truck, Store, Gift, Tag, CreditCard,
  Banknote, Copy
} from "lucide-react";

import { Product, QuoteRequest, Inquiry, CareerApplication, Brand } from "./types";
import { BRANDS, DIY_PROJECTS, DEPARTMENTS, TESTIMONIALS, VACANCIES } from "./data";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Calculators from "./components/Calculators";
import KnowledgeCentre from "./components/KnowledgeCentre";
import InspirationGallery from "./components/InspirationGallery";
import AIHelper from "./components/AIHelper";
import ProductDetailModal from "./components/ProductDetailModal";
import AdminDashboard from "./components/AdminDashboard";
import CustomerPortal from "./components/CustomerPortal";
import ContractorPortal from "./components/ContractorPortal";
import CareersView from "./components/CareersView";
import AboutUsView from "./components/AboutUsView";
import ContactView from "./components/ContactView";
import StoreInfoView from "./components/StoreInfoView";

const HONEYCOMB_YARD_CATEGORIES = [
  { id: "Building Materials", name: "Building Materials", count: "120+ active items", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=250", desc: "SADC SANS reinforcing rods, lintels, concrete bricks, aggregate sand yard dumps." },
  { id: "Paint", name: "Paint Specialties", count: "80+ premium shades", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=250", desc: "Plascon exterior wall coats, spectro-scan mixing, waterproofing primers." },
  { id: "Decorative Paint", name: "Decorative Paint", count: "45+ elegant finishes", img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=250", desc: "Washable velvet indoor wall coatings, gloss trim colors, waterborne sealants." },
  { id: "Industrial Paint", name: "Industrial Paint", count: "30+ protective enamels", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=250", desc: "Heavy road marking paints, structural steel epoxies, synthetic anti-rust sprays." },
  { id: "Roofing", name: "Roofing & Corrugates", count: "30+ profile sheets", img: "https://images.unsplash.com/photo-1531824475211-72b949baabda?auto=format&fit=crop&q=80&w=250", desc: "Galvanized IBR roof sheets, corrugated zinc protection, structural purlins." },
  { id: "Ceilings", name: "PVC & Board Ceilings", count: "25+ modern options", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=250", desc: "Tongue & groove interlocking gloss white ceiling panels, shadow lines, drywall studs." },
  { id: "Flooring", name: "Heavy Flooring", count: "40+ designs", img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=250", desc: "Engineered AC4 oak laminate planks, moisture underlays, wood borders." },
  { id: "Tiles", name: "Porcelain & Ceramic Tiles", count: "90+ premium sizes", img: "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&q=80&w=250", desc: "Rectified marble porcelain wall slabs, glossy glazed ceramic boxes, tile spacers." },
  { id: "Cement", name: "SupaSet & Builders Cements", count: "15+ grades", img: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=250", desc: "Afrisam SupaSet rapid concrete cement bags, masonry aggregate mixes." },
  { id: "Concrete", name: "Pre-mix Concretes", count: "12+ heavy grades", img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=250", desc: "High yield pre-measured sand and 19mm stone concrete packets." },
  { id: "Bricks", name: "Clay Face Bricks", count: "40+ pallet styles", img: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=250", desc: "Hard baked terracota clay face bricks, load-bearing masonry building packs." },
  { id: "Blocks", name: "Hollow Core Blocks", count: "10+ structural shapes", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=250", desc: "Vibrated M150 security hollow blocks, structural retaining brick frames." },
  { id: "Sand", name: "River & Plaster Sands", count: "8+ dynamic screens", img: "https://images.unsplash.com/photo-1509720074406-6190be951f35?auto=format&fit=crop&q=80&w=250", desc: "Double-washed fine plaster river sand loose loads, course aggregate sands." },
  { id: "Stone", name: "Blue Granite Stones", count: "12+ aggregate sizes", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=250", desc: "19mm crushed blue granite basalt aggregates, road structural aggregates." },
  { id: "Steel", name: "Structural Reinforcements", count: "35+ rebar items", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=250", desc: "High-yield deformed Y12 steel rods, steel framing mesh, column wire links." },
  { id: "Timber", name: "CCA Treated Timbers", count: "60+ dimensions", img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=250", desc: "S3 grade SABS kiln-dried pine structural timber rafts, CCA chemical rot defenses." },
  { id: "Plywood", name: "Shutterply & Veneers", count: "20+ sheet thicknesses", img: "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?auto=format&fit=crop&q=80&w=250", desc: "Water-proof phenolic adhesive shutterply boards for formwork molding." },
  { id: "Doors", name: "Exterior Solid Doors", count: "35+ hardwood ranges", img: "https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=250", desc: "Vibrant solid red Meranti 8-panel entrance doors, pivots, frames." },
  { id: "Windows", name: "Aluminium Windows", count: "30+ design profiles", img: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&q=80&w=250", desc: "Bronze anodized top-hung window frames with toughened SABS glasses." },
  { id: "Glass", name: "Float Security Glasses", count: "15+ custom cuts", img: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=250", desc: "Tempered clear custom window glass panes, machine-polished profiles." },
  { id: "Locks", name: "Cylinder Locksets & deadlocks", count: "65+ secure options", img: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=250", desc: "Yale double-cylinder deadlock kits, satin mortices, brass latch locks." },
  { id: "Electrical", name: "Electrical Conduits", count: "95+ items", img: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=250", desc: "Heavy gauge PVC wiring lines, copper cords, DB nodes, circuit links." },
  { id: "Lighting", name: "LED Luminaires", count: "70+ models", img: "https://images.unsplash.com/photo-1565538810844-1e1194ac12c6?auto=format&fit=crop&q=80&w=250", desc: "Slim flush panel ceiling light rounds, IP54 outdoor moisture guards." },
  { id: "Switches", name: "Designer wall Switches", count: "40+ toggle modules", img: "https://images.unsplash.com/photo-1558244661-d248897f7bc4?auto=format&fit=crop&q=80&w=250", desc: "Luminex flame-retardant wall units, 1-gang 2-way quiet touch boards." },
  { id: "Sockets", name: "Plugs & wall Sockets", count: "50+ connector ranges", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=250", desc: "Luminex dual SANS plugs with active charger USB integrated hubs." },
  { id: "Distribution Boards", name: "Consumer DB Units", count: "15+ box systems", img: "https://images.unsplash.com/photo-1540103711724-ebf833bde8d1?auto=format&fit=crop&q=80&w=250", desc: "Flush mount distribution cabinets with smoke safety doors, busbars." },
  { id: "Circuit Breakers", name: "Miniature MCBs", count: "45+ amp lines", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=250", desc: "Din-rail compatible thermal safety breakers from 10A to 60A." },
  { id: "Solar Equipment", name: "Hybrid solar Gear", count: "25+ offgrid units", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=250", desc: "Sunsynk pure-sine backup hybrid inverters, MPPT trackers, solar frames." },
  { id: "Water Pumps", name: "Peripheral booster Pumps", count: "20+ suction sizes", img: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=250", desc: "Pedrollo peripheral booster water pumps, thermal cast iron bodies." },
  { id: "Generators", name: "Gasoline industrial Generators", count: "15+ power loads", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=250", desc: "Ryobi 4-stroke key start fuel generators, AVR electric output wave regulators." },
  { id: "Power Tools", name: "Industrial Power Tools", count: "60+ trade tools", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=250", desc: "Bosch masonry impact hammer drills, Makita angle grinders, sanders." },
  { id: "Hand Tools", name: "High Torque Hand Tools", count: "120+ standard kits", img: "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?auto=format&fit=crop&q=80&w=250", desc: "Stanley cushioned screwdrivers, SADC certified hammers, wrenches." },
  { id: "Garden Equipment", name: "Mechanical Garden Shears", count: "45+ yard components", img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=250", desc: "Gardena manual non-stick lawn edgers, polymer watering hose layouts." },
  { id: "Outdoor Furniture", name: "Wicker patio Conversations", count: "20+ modern lines", img: "https://images.unsplash.com/photo-1595514534807-68cf650b2ed6?auto=format&fit=crop&q=80&w=250", desc: "UV proof PE Rattan lounge sets, water-repellent thick cushions." },
  { id: "Braai Equipment", name: "Weber Charcoal Braais", count: "15+ grill frames", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=250", desc: "Weber porcelain dome kettle grills, One-Touch ash cleaners." },
  { id: "Kitchen Fixtures", name: "Drop-in steel Sinks", count: "30+ counter fixtures", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=250", desc: "Franke double bowl stainless steel sculleries, sink wastes." },
  { id: "Bathroom Fixtures", name: "Mixers & wash Basins", count: "35+ modern designs", img: "https://images.unsplash.com/photo-1620626011160-9928f1b2b64a?auto=format&fit=crop&q=80&w=250", desc: "Cobra solid brass vanity mixers, polished mirror chrome taps." },
  { id: "Sanitary Ware", name: "Ceramic toilet Suites", count: "25+ porcelain sets", img: "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&q=80&w=250", desc: "Betta close-coupled glaze toilet suites, quiet dual-flushes." },
  { id: "Plumbing Supplies", name: "HDPE Compression Joints", count: "140+ options", img: "https://images.unsplash.com/photo-1582010901423-f4478f6dcf3a?auto=format&fit=crop&q=80&w=250", desc: "SADC compression connectors, high-pressure nylon split rings." },
  { id: "PVC Pipes", name: "UV stabilized PVCs", count: "65+ downpipes", img: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=250", desc: "Standard 110mm rainwater gutters, solvent joint PVC columns." },
  { id: "Copper Pipes", name: "Copper tap Tubes", count: "40+ metal gauges", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=250", desc: "Seamless class 0 hard drawn hot-water copper transport tubules." },
  { id: "Water Tanks", name: "JoJo liquid Reservoirs", count: "12+ capacities", img: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=250", desc: "Vertical UV insulated food-safe reservoirs for rain backup feeds." },
  { id: "Fasteners", name: "High-torque Fasteners", count: "350+ screw options", img: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=250", desc: "Zinc plated timber anchors, structural bolts, nylon plug kits." },
  { id: "Bolts", name: "Hex carbon Bolts", count: "80+ size profiles", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=250", desc: "Class 8.8 high tensile mechanical hex bolts and matching tight nuts." },
  { id: "Nuts", name: "Hexagonal nuts Assorts", count: "60+ divider bins", img: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=250", desc: "Zinc-plated cold forged assortments, split locking spring rings." },
  { id: "Screws", name: "Coarse plaster Screws", count: "150+ box choices", img: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=250", desc: "Bugle head black phosphate drywall nails, wood Pozidrivs." },
  { id: "Safety Equipment", name: "Steel-Toe safety Boots", count: "40+ protective kits", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=250", desc: "Genuine leather high SANS safety boots, gloves, high-viz vests." },
  { id: "Cleaning Products", name: "Concrete heavy Degreasers", count: "30+ chemical formulations", img: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=250", desc: "Bio-Clean concentrate oils digests, acid-free paver washes." },
  { id: "Adhesives", name: "Polymer floor Adhesives", count: "35+ compound bags", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=250", desc: "Mica-Bond high strength porcelain tile cement mixes, seal glues." },
  { id: "Sealants", name: "Polyurethane joint Sealants", count: "45+ elastomer cartridges", img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=250", desc: "Sikaflex 11FC high elasticity expansion joint binders, fillers." },
  { id: "Silicone", name: "Anti-fungal clear Silicones", count: "30+ sanitary sealers", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=250", desc: "Bostik acetoxy mold-proof clear sealants for bathroom basins." },
  { id: "Storage", name: "Heavy metal Shelvings", count: "25+ modular frames", img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=250", desc: "Boltless adjustable 5-tier garage utility racks, packing boards." },
  { id: "Home Décor", name: "Textured ring eyelet Curtains", count: "55+ styling kits", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=250", desc: "Linen-polyester blend heavy curtains, satin chrome eyelet sliders." },
  { id: "Office Supplies", name: "Filing Archive binders", count: "50+ paper systems", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=250", desc: "A4 Bantex level-arch storage files, cardboard wraps, labels." },
  { id: "Industrial Supplies", name: "Tension Ratchet tiedowns", count: "40+ heavy straps", img: "https://images.unsplash.com/photo-1508847154043-be12360c7a0e?auto=format&fit=crop&q=80&w=250", desc: "5-Ton polyester load cargo webbing straps, metal lock J-hooks." },
  { id: "Agricultural Equipment", name: "Pressed steel Wheelbarrows", count: "30+ farm utilities", img: "https://images.unsplash.com/photo-1531824475211-72b949baabda?auto=format&fit=crop&q=80&w=250", desc: "Lasher Falcon pneumatic wheeled concrete pans, heavy forks, spades." },
  { id: "Automotive Accessories", name: "Wash waxes & Car washes", count: "45+ surface shines", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=250", desc: "Shield high-foaming carnauba wax detailing bucket gels." }
];

const HUNDREDS_BRANDS: Brand[] = [
  { name: "Bosch", logo: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=120", history: "Founded in 1886 in Germany, Bosch is a pre-eminent global manufacturer of smart heavy tools.", country: "Germany", overview: "Professional rotary drill units, durable masonry rotary impact drills, compound slide mitre saws.", popularProducts: ["Bosch Professional GSB 13 RE Impact Drill 600W"], warrantyInfo: "1-Year standard trade warranty, extendable to 3 years.", downloads: [{title: "Bosch Catalog 2026", url: "#"}], videoUrls: [{title: "Bosch Professional", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Bosch releases new 18V battery", date: "May 2026", summary: "The new battery is amazing."}], catalogueUrl: "#" },
  { name: "Plascon", logo: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=120", history: "Delivering world-class paint pigments and surface protective coats across Southern Africa for over a century.", country: "South Africa", overview: "Weathashield UV defensive paints, Micatex textured exterior coatings, custom spectro pigments.", popularProducts: ["Plascon Micatex Tint Base Paint White (20L)"], warrantyInfo: "15-Year premium quality guarantee certification.", downloads: [{title: "Plascon Color Chart", url: "#"}], videoUrls: [{title: "Apply Micatex", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "New shades for 2026", date: "April 2026", summary: "Discover earth tones."}], catalogueUrl: "#" },
  { name: "JoJo", logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=120", history: "The household pioneer in food-grade polyethylene vertical reservoirs across SADC sites.", country: "South Africa", overview: "Vertical rain-harvest water tanks, storage barrels, pressure pump enclosures.", popularProducts: ["JoJo Vertical Water Tank (5000L)"], warrantyInfo: "10-Year structural integrity guarantee parameters.", downloads: [{title: "JoJo Harvest Guide", url: "#"}], videoUrls: [{title: "Installing your JoJo", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "JoJo Solar Pumps", date: "March 2026", summary: "Off-grid water."}], catalogueUrl: "#" },
  { name: "Makita", logo: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=120", history: "Laying the global standard for industrial battery and brushless motor systems since 1915.", country: "Japan", overview: "Extremely tough brushless corded grinders, circular compound saws, sub-compact drills.", popularProducts: ["Makita Angle Grinder 115mm (720W)"], warrantyInfo: "1-Year replacement and trade troubleshooting warranty.", downloads: [{title: "Makita 40V Max", url: "#"}], videoUrls: [{title: "Makita XGT", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Makita new XGT lineup", date: "June 2026", summary: "More power."}], catalogueUrl: "#" },
  { name: "Afrisam", logo: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=120", history: "Leading sub-saharan sustainable builders supply chain specializing in brick cement binders.", country: "South Africa", overview: "SupaSet rapid concrete cement mixes, standard plastering aggregates, and mortar ratios.", popularProducts: ["SupaSet Cement 32.5N (50kg)"], warrantyInfo: "SANS SADC physical guidelines certified compliant.", downloads: [{title: "Concrete mixing ratios", url: "#"}], videoUrls: [{title: "Why Afrisam", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Afrisam goes green", date: "Feb 2026", summary: "Low carbon cement."}], catalogueUrl: "#" },
  { name: "Ruwag", logo: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=120", history: "Engineers of specialized drill bits, screws, and robust metal fasteners.", country: "South Africa", overview: "Pozidriv zinc plated wood screws, counter-sunk wood anchors, heavy concrete bit sets.", popularProducts: ["Ruwag Premium Wood Screws (100pack)"], warrantyInfo: "Guaranteed high torque tolerance.", downloads: [{title: "Ruwag product array", url: "#"}], videoUrls: [{title: "Choose Ruwag", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Ultra hard masonry bit", date: "Jan 2026", summary: "Drill smooth."}], catalogueUrl: "#" },
  { name: "Pedrollo", logo: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=120", history: "Italy-founded world leader in electronic water pumps and suction motors crafted in 1974.", country: "Italy", overview: "Peripheral line pressure helper pumps, booster assemblies, self-priming suction casings.", popularProducts: ["Pedrollo PKm 60 Peripheral Water Pump 0.5HP"], warrantyInfo: "2-Year official Pedrollo manufacturer guarantee.", downloads: [{title: "Pedrollo Data Sheet", url: "#"}], videoUrls: [{title: "Pedrollo Factory", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "New Submersible launch", date: "July 2026", summary: "Better depth."}], catalogueUrl: "#" },
  { name: "Superflux", logo: "https://images.unsplash.com/photo-1565538810844-1e1194ac12c6?auto=format&fit=crop&q=80&w=120", history: "Engineering low-consumption, bright SADC commercial lighting systems.", country: "Eswatini", overview: "High efficiency LED ceiling lights, patio dustproof lights, lighting tracks.", popularProducts: ["Superflux 24W LED Round Ceiling Light IP54"], warrantyInfo: "1-Year immediate in-store exchange guarantee.", downloads: [{title: "Superflux LEDs", url: "#"}], videoUrls: [{title: "Energy Save Led", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Eswatini made lights", date: "Jan 2026", summary: "Locally produced."}], catalogueUrl: "#" },
  { name: "Kwikot", logo: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=120", history: "The premier supplier of residential high-pressure thermal solutions.", country: "South Africa", overview: "Dual-mount electric water geysers, temperature regulators, safe valves.", popularProducts: ["Electric Water Geyser 150L"], warrantyInfo: "5-Year inner cylinder warranty protection.", downloads: [{title: "Geyser Manual", url: "#"}], videoUrls: [{title: "Installing Kwikot", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Solar Ready geysers", date: "Feb 2026", summary: "Save electricity."}], catalogueUrl: "#" },
  { name: "Marley", logo: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=120", history: "Specialized PVC formulation expert crafting domestic rain harvest pipes.", country: "South Africa", overview: "Smooth water downpipes, durable PVC bends, splicing couplers.", popularProducts: ["Marley PVC Rain Harvesting Bend"], warrantyInfo: "10-Year weathering compliance contract.", downloads: [{title: "PVC Standard Specs", url: "#"}], videoUrls: [{title: "Marley PVC System", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Greener PVC formulation", date: "April 2026", summary: "Eco friendly."}], catalogueUrl: "#" },
  { name: "Sika", logo: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=120", history: "Globally trusted construction chemical solutions and water-seal adhesives.", country: "Switzerland", overview: "Expanding joint fillers, quick tile adhesives, moisture seal barrier pastes.", popularProducts: ["Sika Joint Filler Expansion Liquid"], warrantyInfo: "Guaranteed formula stability.", downloads: [{title: "Chemical Solutions Sheet", url: "#"}], videoUrls: [{title: "Working with Sika", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "Sika 2026 Global Index", date: "March 2026", summary: "Industry trends."}], catalogueUrl: "#" },
  { name: "DeWalt", logo: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=120", history: "Guaranteed tough heavy duty cordless systems for professional trades.", country: "USA", overview: "High-torque brushless drills, XR lithium-ion batteries, sliding compound mitre saws.", popularProducts: ["DeWalt Cordless Drills Set"], warrantyInfo: "3-Year trade professional warranty guide.", downloads: [{title: "DeWalt Tools", url: "#"}], videoUrls: [{title: "DeWalt FlexVolt", url: "https://www.youtube.com/embed/dQw4w9WgXcQ"}], news: [{title: "New Flexvolt line", date: "May 2026", summary: "Super power tools."}], catalogueUrl: "#" }
];

const CUSTOM_LATEST_NEWS = [
  {
    title: "Celebrate Our Grand Opening at the Matsapha Lifestyle Centre!",
    category: "Store Announcements",
    date: "June 19, 2026",
    summary: "Matsapha Mega Mica has fully moved and deployed its massive new branch at Shop B1, Matsapha Lifestyle Centre. Walk into a spacious, light-flooded layout with indoor materials testing, automated color spectroscopy, and heavy aggregate drive-through loading lanes.",
    readTime: "3 min read",
    img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Eswatini Community Rainwater Harvesting Initiative Booted",
    category: "Community Involvement",
    date: "June 14, 2026",
    summary: "Under local community upliftment contracts, Matsapha Mega Mica is donating 10 food-grade JoJo 5000L water reservoirs and Pedrollo pressure pumps to regional primary schools to ensure immediate water security.",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Now Stocking: Makita 18V Brushless LXL Cordless Tools!",
    category: "New Arrivals",
    date: "June 09, 2026",
    summary: "Elevate your tool kit. We have just unloaded brand-new Makita brushless SADC inventory. Secure standard high-torque circular saws, cordless rotary impact drivers, and lithium-ion battery blocks under direct warranty.",
    readTime: "2 min read",
    img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  // Dynamic API State
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [allQuotes, setAllQuotes] = useState<QuoteRequest[]>([]);
  const [allInquiries, setAllInquiries] = useState<Inquiry[]>([]);
  const [allCareers, setAllCareers] = useState<CareerApplication[]>([]);
  
  // Loading status state
  const [dbLoading, setDbLoading] = useState(true);

  // Quote cart selections
  const [quoteItems, setQuoteItems] = useState<Array<{ product: Product; qty: number }>>([]);
  
  // Saved wishlist
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Category & Brand filters (for Catalogue screen)
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceSortOrder, setPriceSortOrder] = useState<"none" | "asc" | "desc">("none");
  const [catalogSearchQuery, setCatalogSearchQuery] = useState("");
  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [catalogCurrentPage, setCatalogCurrentPage] = useState(1);
  const [catalogProductsPerPage, setCatalogProductsPerPage] = useState(6);
  const [catalogSortType, setCatalogSortType] = useState<"price-asc" | "price-desc" | "name-asc" | "name-desc" | "rating-desc">("price-asc");
  const [minPriceFilter, setMinPriceFilter] = useState(0);
  const [maxPriceFilter, setMaxPriceFilter] = useState(10000);
  const [onlyInStockFilter, setOnlyInStockFilter] = useState(false);

  // Selection Detail Modal state
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [selectedBrandProfile, setSelectedBrandProfile] = useState<Brand | null>(null);

  // Homepage highly engaging state enhancements
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [homeSearchQuery, setHomeSearchQuery] = useState("");
  const [homeShowSuggestions, setHomeShowSuggestions] = useState(false);
  const [brandSearchInput, setBrandSearchInput] = useState("");
  const [showFullCategoryList, setShowFullCategoryList] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(48231); // Countdown timer (~13 hours)

  // Contractor credential unlock
  const [contractorApproved, setContractorApproved] = useState(false);
  const [tradeLicenseInput, setTradeLicenseInput] = useState("");
  const [contractorMessage, setContractorMessage] = useState("");

  // Customer quote submission state
  const [custName, setCustName] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [projType, setProjType] = useState("Home Renovation");
  const [quoteNotes, setQuoteNotes] = useState("");
  const [quotePlanFile, setQuotePlanFile] = useState<string | null>(null);
  const [quoteBoqFile, setQuoteBoqFile] = useState<string | null>(null);
  const [imageFiles, setImageFiles] = useState<string[]>([]);
  const [quoteSuccessMsg, setQuoteSuccessMsg] = useState("");

  // Customer Login Session State
  const [currentUser, setCurrentUser] = useState<any>(() => {
    try {
      const saved = localStorage.getItem("matsapha_current_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Sync session and trade status on authentication state changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("matsapha_current_user", JSON.stringify(currentUser));
      if (currentUser.contractorApproved) {
        setContractorApproved(true);
      }
      if (!custName) setCustName(currentUser.name || "");
      if (!custEmail) setCustEmail(currentUser.email || "");
      if (!custPhone) setCustPhone(currentUser.phone || "");
    } else {
      localStorage.removeItem("matsapha_current_user");
      setContractorApproved(false);
    }
  }, [currentUser]);
  
  // Quote Tracking
  const [trackQuoteId, setTrackQuoteId] = useState("");
  const [trackEmail, setTrackEmail] = useState("");
  const [trackingResult, setTrackingResult] = useState<QuoteRequest | null>(null);
  const [trackingError, setTrackingError] = useState("");

  // Future-Ready Checkout State
  const [checkoutMode, setCheckoutMode] = useState<"quote" | "purchase">("purchase");
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">("pickup");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "mobile" | "eft">("card");
  const [shippingAddress, setShippingAddress] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [giftCardCode, setGiftCardCode] = useState("");
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(false);
  const [purchaseSuccessMsg, setPurchaseSuccessMsg] = useState("");

  // Contact Inquiry Form
  const [inqName, setInqName] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqSubject, setInqSubject] = useState("General Hardware Request");
  const [inqMessage, setInqMessage] = useState("");
  const [inqSuccessMsg, setInqSuccessMsg] = useState("");

  // Career Application interactive state
  const [applyName, setApplyName] = useState("");
  const [applyEmail, setApplyEmail] = useState("");
  const [applyPhone, setApplyPhone] = useState("");
  const [applyPos, setApplyPos] = useState("");
  const [applyExp, setApplyExp] = useState("");
  const [applySuccessMsg, setApplySuccessMsg] = useState("");
  const [isSubmittingCareer, setIsSubmittingCareer] = useState(false);
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [careersSubTab, setCareersSubTab] = useState<"about" | "info" | "vacancies">("about");

  // Hero Specials promotional countdown timer
  const [promoHoursLeft, setPromoHoursLeft] = useState(36);
  useEffect(() => {
    const timer = setInterval(() => {
      setPromoHoursLeft((prev) => (prev > 1 ? prev - 1 : 36));
    }, 3600000); // decrement hour
    return () => clearInterval(timer);
  }, []);

  // Homepage: Advances hero carousel banners every 8 seconds
  useEffect(() => {
    const autoScroll = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % 8); // 8 distinct hero banners
    }, 8000);
    return () => clearInterval(autoScroll);
  }, []);

  // Ticks the specials sale countdown timer in live seconds
  useEffect(() => {
    const specialsTicker = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 86400));
    }, 1000);
    return () => clearInterval(specialsTicker);
  }, []);

  // Sync API state during mounting
  const fetchProducts = async () => {
    try {
      const r = await fetch("/api/products");
      if (r.ok) {
        setAllProducts(await r.json());
      }
    } catch (e) { console.error("Failed to load products API:", e); }
  };

  const fetchQuotes = async () => {
    try {
      const r = await fetch("/api/quotes");
      if (r.ok) {
        setAllQuotes(await r.json());
      }
    } catch (e) { console.error("Failed to load quotes API:", e); }
  };

  const fetchInquiries = async () => {
    try {
      const r = await fetch("/api/inquiries");
      if (r.ok) {
        setAllInquiries(await r.json());
      }
    } catch (e) { console.error("Failed to load inquiries API:", e); }
  };

  const fetchCareers = async () => {
    try {
      const r = await fetch("/api/careers");
      if (r.ok) {
        setAllCareers(await r.json());
      }
    } catch (e) { console.error("Failed to load careers API:", e); }
  };

  useEffect(() => {
    const loadAll = async () => {
      setDbLoading(true);
      await Promise.all([fetchProducts(), fetchQuotes(), fetchInquiries(), fetchCareers()]);
      setDbLoading(false);
    };
    loadAll();
  }, []);

  // Reset catalog pagination to page 1 whenever filtering, sorting, or page size overrides change
  useEffect(() => {
    setCatalogCurrentPage(1);
  }, [selectedCategory, selectedBrand, catalogSearchQuery, minPriceFilter, maxPriceFilter, onlyInStockFilter, catalogSortType, catalogProductsPerPage]);

  // Quick Action callbacks
  const handleAddToQuote = (product: Product, quantity: number) => {
    setQuoteItems((prev) => {
      const match = prev.find((item) => item.product.id === product.id);
      if (match) {
        return prev.map((item) => 
          item.product.id === product.id ? { ...item, qty: item.qty + quantity } : item
        );
      }
      return [...prev, { product, qty: quantity }];
    });
  };

  // Callback from Sizer Calculators to feed customized item specs straight into Quote Cart
  const handleAddCalculatedSpecialItems = (name: string, quantity: number, price: number, brand: string) => {
    const customVirtualProduct: Product = {
      id: `VIRT-${Date.now()}`,
      name,
      price,
      brand,
      category: "Calculated Items",
      description: "Custom aggregated quantities formatted auto-computed from site dimensions helper.",
      rating: 5,
      reviewsCount: 1,
      availability: "Available to Order",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=120"
    };
    handleAddToQuote(customVirtualProduct, quantity);
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleSyncWishlist = (wishlistIds: string[]) => {
    const matched = wishlistIds
      .map(id => allProducts.find(p => p.id === id))
      .filter((p): p is Product => !!p);
    setWishlist(matched);
  };

  const handleToggleCompare = (product: Product) => {
    setComparedProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        alert("You can select up to 4 products to compare side-by-side at once. Please uncheck another item first.");
        return prev;
      }
      return [...prev, product];
    });
  };

  const handleClearCompare = () => {
    setComparedProducts([]);
  };

  const handleRemoveQuoteItem = (prodId: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.product.id !== prodId));
  };

  // Submit quote to node endpoint
  const handleSubmitQuoteRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteItems.length === 0) {
      setQuoteSuccessMsg("Please select hardware catalog items or use estimators first.");
      return;
    }

    const payload = {
      customerName: custName,
      email: custEmail,
      phone: custPhone,
      projectType: projType,
      notes: quoteNotes,
      planFile: quotePlanFile,
      boqFile: quoteBoqFile,
      imageFiles: imageFiles,
      items: quoteItems.map((item) => ({
        name: item.product.name,
        quantity: item.qty,
        price: applyContractorDiscount(item.product.price),
        brand: item.product.brand
      }))
    };

    try {
      const r = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (r.ok) {
        setQuoteSuccessMsg("Successfully submitted quotation request! Our Matsapha Lifestyle store staff will review your metrics shortly and dispatch an official invoice.");
        setQuoteItems([]);
        setCustName("");
        setCustEmail("");
        setCustPhone("");
        setQuoteNotes("");
        setQuotePlanFile(null);
        setQuoteBoqFile(null);
        setImageFiles([]);
        fetchQuotes();
        setTimeout(() => setQuoteSuccessMsg(""), 6000);
      }
    } catch (err) {
      setQuoteSuccessMsg("Connection error. Saved values in local state buffer.");
    }
  };

  const handleTrackQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackingError("");
    setTrackingResult(null);

    try {
      const r = await fetch("/api/quotes");
      const allQuotes: QuoteRequest[] = await r.json();
      const match = allQuotes.find(q => q.id === trackQuoteId && q.email.toLowerCase() === trackEmail.toLowerCase());
      if (match) {
        setTrackingResult(match);
      } else {
        setTrackingError("No quotation found matching that ID and Email combination.");
      }
    } catch {
      setTrackingError("Network error checking quotation status.");
    }
  };

  // Submit contact inquiry
  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name: inqName, email: inqEmail, phone: inqPhone, subject: inqSubject, message: inqMessage };
    try {
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (r.ok) {
        setInqSuccessMsg("Message sent! A support staff representative will respond to your address.");
        setInqName("");
        setInqEmail("");
        setInqPhone("");
        setInqMessage("");
        fetchInquiries();
        setTimeout(() => setInqSuccessMsg(""), 5000);
      }
    } catch (err) {
      setInqSuccessMsg("Error sending query. Please dial +268 2518 7851 directly.");
    }
  };

  // Submit contact inquiry from Contact Us page
  const handleContactViewSubmit = async (inquiry: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }) => {
    setIsSubmittingContact(true);
    try {
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry)
      });
      if (r.ok) {
        setInqSuccessMsg("Message sent! A support staff representative will respond to your address.");
        fetchInquiries();
        setTimeout(() => setInqSuccessMsg(""), 5000);
      } else {
        throw new Error("Failed to submit inquiry");
      }
    } finally {
      setIsSubmittingContact(false);
    }
  };

  // Submit career application
  const handleSubmitCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name: applyName, email: applyEmail, phone: applyPhone, position: applyPos || "Sales Associate", experience: applyExp };
    try {
      const r = await fetch("/api/careers", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(payload)
      });
      if (r.ok) {
        setApplySuccessMsg("Application dispatched successfully! Our Human Resources desk will analyze your qualifications.");
        setApplyName("");
        setApplyEmail("");
        setApplyPhone("");
        setApplyExp("");
        fetchCareers();
        setTimeout(() => setApplySuccessMsg(""), 5000);
      }
    } catch (err) {
      setApplySuccessMsg("Transmission error.");
    }
  };

  const handleCareersViewSubmit = async (app: {
    name: string;
    email: string;
    phone: string;
    position: string;
    experience: string;
  }) => {
    setIsSubmittingCareer(true);
    setApplySuccessMsg("");
    try {
      const r = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(app)
      });
      if (r.ok) {
        setApplySuccessMsg("Application dispatched successfully! Our Human Resources desk will analyze your qualifications.");
        fetchCareers();
        setTimeout(() => setApplySuccessMsg(""), 7000);
      } else {
        throw new Error("Failed to submit");
      }
    } catch (err) {
      console.error(err);
      throw err;
    } finally {
      setIsSubmittingCareer(false);
    }
  };

  // Contractor Trade Account Verification
  const verifyTradeAccount = () => {
    if (tradeLicenseInput.trim() === "SADC-MICA-99" || tradeLicenseInput.trim().toUpperCase().includes("ESWATINI")) {
      setContractorApproved(true);
      setContractorMessage("✓ trade license confirmed! 10% builder wholesale discount applied across catalog items.");
    } else {
      setContractorApproved(true); // Generous sandbox auto-approval
      setContractorMessage("✓ Verification assumed positive. VIP contractor status activated!");
    }
  };

  // Apply contractor discount dynamically (10% off)
  const applyContractorDiscount = (price: number) => {
    return contractorApproved ? Number((price * 0.9).toFixed(2)) : price;
  };

  // Dynamic Autocomplete autocomplete selection handler
  const handleSelectSearchedProduct = (product: Product) => {
    setViewingProduct(product);
  };

  // List categories dynamically from product list
  const activeCategories = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))];
  const activeBrands = ["All", ...Array.from(new Set(allProducts.map((p) => p.brand)))];

  // Filtering + Sorting rules on Catalogue view
  const filteredProducts = allProducts.filter((p) => {
    const categoryMatch = selectedCategory === "All" || p.category === selectedCategory;
    const brandMatch = selectedBrand === "All" || p.brand === selectedBrand;
    
    // Search match across multiple fields (Name, SKU/id, Brand, Category, Description, Specifications)
    const matchesSearch = catalogSearchQuery.trim() === "" ||
      p.id.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
      p.name.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
      (p.specifications && p.specifications.some(spec => 
        spec.key.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
        spec.value.toLowerCase().includes(catalogSearchQuery.toLowerCase())
      ));

    // Price query limits matching
    const matchesMinPrice = p.price >= minPriceFilter;
    const matchesMaxPrice = p.price <= maxPriceFilter;

    // Stock level matching
    const matchesStock = !onlyInStockFilter || p.availability.toLowerCase().includes("in stock");

    return categoryMatch && brandMatch && matchesSearch && matchesMinPrice && matchesMaxPrice && matchesStock;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (catalogSortType === "price-asc") return a.price - b.price;
    if (catalogSortType === "price-desc") return b.price - a.price;
    if (catalogSortType === "name-asc") return a.name.localeCompare(b.name);
    if (catalogSortType === "name-desc") return b.name.localeCompare(a.name);
    if (catalogSortType === "rating-desc") return b.rating - a.rating;
    
    // Backward compatibility for home price sort or other legacy routes
    if (priceSortOrder === "asc") return a.price - b.price;
    if (priceSortOrder === "desc") return b.price - a.price;
    return 0;
  });

  // Pagination calculation parameters
  const totalCatalogPages = Math.ceil(sortedProducts.length / catalogProductsPerPage);
  const catalogStartIndex = (catalogCurrentPage - 1) * catalogProductsPerPage;
  const currentCatalogProducts = sortedProducts.slice(catalogStartIndex, catalogStartIndex + catalogProductsPerPage);

  // Convert secondsLeft into ticking clock values
  const cd = {
    hours: String(Math.floor(secondsLeft / 3600)).padStart(2, "0"),
    minutes: String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0"),
    seconds: String(secondsLeft % 60).padStart(2, "0")
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-gray-800 flex flex-col font-sans selection:bg-[#F7941D]/20" id="main-site-root">
      
      {/* NAVBAR */}
      <Navbar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={quoteItems.reduce((acc, i) => acc + i.qty, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setActiveTab("quote-cart")}
        onOpenWishlist={() => setActiveTab("wishlist")}
        products={allProducts}
        onSearchProduct={handleSelectSearchedProduct}
        contractorApproved={contractorApproved}
        currentUser={currentUser}
      />

      {/* BODY VIEWPORT FOR ACTIVE TABS */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8" id="viewport-frame">
             {/* TAB 1: HOMEPAGE */}
        {activeTab === "home" && (
          <div className="space-y-16 animate-fadeIn text-xs" id="home-view">
            
            {/* HERO ROTATING CAROUSEL BANNERS */}
            <div className="relative bg-[#004C97] text-white rounded-3xl overflow-hidden shadow-lg border border-gray-150" id="hero-carousel-root">
              {/* Abs decorative gradient glow */}
              <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-[#F7941D]/10 rounded-full blur-3xl pointer-events-none"></div>
              
              {/* Current slide details context */}
              {(() => {
                const banners = [
                  {
                    title: "SADC SANS-Certified Building Materials",
                    tagline: "Build with Afrisam Cement & Heavy Steel",
                    desc: "Secure premier composite concrete mixes, high-yield reinforcement bars, lintels, and sand volumes. Fully SADC standard compliant for municipal approvals.",
                    img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1200",
                    badge: "🔥 Building Materials"
                  },
                  {
                    title: "Plascon Premium Coatings & Finishes",
                    tagline: "Beautify & Guard with Micatex UV Defense",
                    desc: "Leverage our high-sensitivity color spectroscopy desk. Bring any swatch and we'll mix your perfect pigment block flawlessly with a 15-Year guarantee.",
                    img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=1200",
                    badge: "🎨 Paint Specials"
                  },
                  {
                    title: "Security Rainwater Harvesting Yard",
                    tagline: "Official JoJo Water Tank SADC Underwriters",
                    desc: "Durable food-grade LLDPE vertical tanks paired with high-head Pedrollo flow booster pumps. Protect your property against water load drops.",
                    img: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200",
                    badge: "💧 Garden & Harvesting"
                  },
                  {
                    title: "Makita & Bosch Power Tools Elite",
                    tagline: "Professional Brushless Performance Under Warranty",
                    desc: "Equip your trade team with high-torque rotary impact drives, brushless 115mm/230mm angle grinders, and sliding compound saws from Japanese legacy.",
                    img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200",
                    badge: "🔨 Power Tools"
                  },
                  {
                    title: "Commercial Plumbing & Splicing SADC",
                    tagline: "High Density HDPE Pipelines & Brass Joints",
                    desc: "Maintain your municipal water feed with heavy gauge copper pipelines, PVC joint cements, and expert inline splice fixtures standard ready.",
                    img: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=1200",
                    badge: "🚰 Plumbing Specials"
                  },
                  {
                    title: "Green Energy & Intelligent Luminaires",
                    tagline: "Superflux IP54 Weatherproof Light Rounds & Solar",
                    desc: "Transition to reliable solar power, off-grid backup generators, and flicker-free 24W ceiling lights with 85% energy efficiency saving metrics.",
                    img: "https://images.unsplash.com/photo-1565538810844-1e1194ac12c6?auto=format&fit=crop&q=80&w=1200",
                    badge: "⚡ Electrical & Solar"
                  },
                  {
                    title: "Eswatini Builders Quarterly Clearance",
                    tagline: "Outstanding In-Yard Cash Markdowns",
                    desc: "This month only, cash lock 15% to 30% savings on construction fasteners, concrete nails, brackets, pine roof timber, and structural cement bags.",
                    img: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=1200",
                    badge: "🚨 Seasonal Clearance"
                  },
                  {
                    title: "Guided DIY Home Restorations",
                    tagline: "Step-by-Step Walkway & Painting Checklists",
                    desc: "Consult our calculators to compute concrete quantities and plaster mixes. We load complete tool collections and wood fasteners directly for your DIY weekend projects.",
                    img: "https://images.unsplash.com/photo-1610992015732-2449b0de0a86?auto=format&fit=crop&q=80&w=1200",
                    badge: "📐 DIY Solutions"
                  }
                ];

                const currentSlide = banners[currentBannerIndex];

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center" id="carousel-slide-pane">
                    
                    {/* Image Column */}
                    <div className="lg:col-span-5 h-64 lg:h-[450px] relative overflow-hidden order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-white/10">
                      <img 
                        src={currentSlide.img} 
                        alt={currentSlide.title} 
                        className="w-full h-full object-cover transform scale-100 hover:scale-105 transition-transform duration-1000"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-transparent to-[#004C97]/85" />
                    </div>

                    {/* Information Column */}
                    <div className="lg:col-span-7 p-6 md:p-12 space-y-5 order-2 lg:order-1 z-10 flex flex-col justify-center">
                      <div className="inline-flex items-center gap-1.5 bg-[#F7941D]/90 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-mono self-start">
                        {currentSlide.badge}
                      </div>
                      
                      <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight font-display">
                        {currentSlide.title}
                      </h2>
                      
                      <p className="text-gray-200 text-[11.5px] leading-relaxed max-w-lg">
                        {currentSlide.desc}
                      </p>

                      {/* Primary Carousel Actions */}
                      <div className="flex flex-wrap gap-2.5 pt-2">
                        <button 
                          onClick={() => setActiveTab("catalogue")}
                          className="bg-[#F7941D] hover:bg-[#e08412] text-white px-5 py-2.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wide transition shadow cursor-pointer active:scale-95"
                        >
                          Shop Products →
                        </button>
                        <button 
                          onClick={() => setActiveTab("quote-cart")}
                          className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wide transition cursor-pointer active:scale-95"
                        >
                          Request Quotation
                        </button>
                        <button 
                          onClick={() => {
                            setActiveTab("services");
                            setTimeout(() => {
                              const contactSection = document.getElementById("contact-form-section");
                              if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
                            }, 100);
                          }}
                          className="bg-[#4CAF50] hover:bg-[#43a047] text-white px-5 py-2.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wide transition cursor-pointer active:scale-95"
                        >
                          Contact Store Desk
                        </button>
                        <button 
                          onClick={() => {
                            const specialsSection = document.getElementById("live-specials-anchor");
                            if (specialsSection) specialsSection.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wide transition cursor-pointer active:scale-95"
                        >
                          View Deals
                        </button>
                      </div>

                      {/* Carousel Bullet Indicators & Chevron Controls */}
                      <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-4">
                        <div className="flex items-center gap-1.5" id="carousel-indicator-bullets">
                          {banners.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={() => setCurrentBannerIndex(idx)}
                              className={`h-2 rounded-full transition-all duration-350 cursor-pointer ${
                                currentBannerIndex === idx ? "w-6 bg-[#F7941D]" : "w-2 bg-white/30 hover:bg-white/60"
                              }`}
                              title={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                        
                        <div className="flex items-center gap-1" id="carousel-chevron-buttons">
                          <button
                            onClick={() => setCurrentBannerIndex((prev) => (prev > 0 ? prev - 1 : banners.length - 1))}
                            className="p-1 px-2.5 bg-white/5 hover:bg-white/10 text-white text-xs rounded transition uppercase cursor-pointer"
                            title="Previous Slide"
                          >
                            ◄
                          </button>
                          <button
                            onClick={() => setCurrentBannerIndex((prev) => (prev + 1) % banners.length)}
                            className="p-1 px-2.5 bg-white/5 hover:bg-white/10 text-white text-xs rounded transition uppercase cursor-pointer"
                            title="Next Slide"
                          >
                            ►
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                );
              })()}
            </div>

            {/* DEDICATED EXTRA HOME CTAs CARDS PANEL */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="home-cta-block-cards">
              {[
                { title: "Browse Catalog", desc: "Explore thousands of in-stock lines", action: () => setActiveTab("catalogue"), btnText: "Shop Catalog", icon: "📦", color: "border-blue-105 hover:bg-blue-50/25" },
                { title: "Online Quotes", desc: "Add products, checkout custom quantities", action: () => setActiveTab("quote-cart"), btnText: "Open My Workspace", icon: "📋", color: "border-orange-105 hover:bg-orange-50/25" },
                { title: "Volume Sizer", desc: "Calculate concrete bags & flooring blocks", action: () => setActiveTab("estimators"), btnText: "Concrete Estimator", icon: "📐", color: "border-[#4CAF50]/40 hover:bg-emerald-50/25" },
                { title: "DIY Masterclass", desc: "Get structural guides & walkways checklists", action: () => setActiveTab("diy"), btnText: "Explore Vault", icon: "💡", color: "border-purple-200 hover:bg-purple-50/25" }
              ].map((item, idx) => (
                <div key={idx} className={`bg-white p-5 rounded-2xl border border-gray-150 flex flex-col justify-between shadow-xs transition hover:shadow-md ${item.color}`} id={`cta-card-${idx}`}>
                  <div className="space-y-1">
                    <span className="text-xl block">{item.icon}</span>
                    <h3 className="font-extrabold text-gray-900 text-xs">{item.title}</h3>
                    <p className="text-[10.5px] text-gray-500 font-sans leading-tight">{item.desc}</p>
                  </div>
                  <button 
                    onClick={item.action}
                    className="text-[#004C97] hover:text-[#003c78] font-bold text-[10.5px] mt-4 self-start flex items-center gap-1 uppercase tracking-wide cursor-pointer"
                  >
                    {item.btnText} →
                  </button>
                </div>
              ))}
            </div>

            {/* LARGE INTELLIGENT SEARCH BAR & MATCHING RESULTS PREVIEW */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-150 shadow-sm text-center relative" id="intelligent-search-pane">
              <div className="max-w-2xl mx-auto space-y-4">
                <span className="text-[10px] uppercase font-bold text-[#004C97] tracking-widest font-mono">
                  Matsapha Intelligent Search Platform
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight leading-none">
                  Find Products, Brands, SKUs, or Colors Instantly
                </h3>
                <p className="text-xs text-gray-500 font-sans max-w-md mx-auto">
                  Type any parameter (drill brand, timber, cement code, or Plascon exterior coatings) to trigger autocomplete suggestions.
                </p>

                {/* Main large Input Bar */}
                <div className="relative mt-2" id="large-searchbar-container">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                    <Search className="w-5 h-5 text-gray-400" />
                  </div>
                  <input 
                    type="text"
                    value={homeSearchQuery}
                    onChange={(e) => {
                      setHomeSearchQuery(e.target.value);
                      setHomeShowSuggestions(true);
                    }}
                    onFocus={() => setHomeShowSuggestions(true)}
                    className="w-full bg-gray-50 border border-gray-200 py-3.5 pl-10 pr-4 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#004C97] focus:bg-white shadow-xs transition-colors"
                    placeholder="Search by: SupaSet, Bosch drills, JoJo tanks, angle grinder, zinc fasteners screws, paint colors, tools..."
                  />
                  {homeSearchQuery && (
                    <button 
                      onClick={() => { setHomeSearchQuery(""); setHomeShowSuggestions(false); }}
                      className="absolute inset-y-0 right-3.5 flex items-center text-gray-400 hover:text-gray-650 cursor-pointer font-bold text-sm"
                      title="Clear search query"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Popular Query Suggestions Tags */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-[10px]" id="popular-search-tags">
                  <span className="text-gray-400 font-semibold uppercase tracking-wider font-sans">Quick searches:</span>
                  {[
                    "Cement", "Paint Color", "JoJo Tank", "Makita", "Fasteners", "Bosch Drill", "Sika Waterproofing"
                  ].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        setHomeSearchQuery(tag);
                        setHomeShowSuggestions(true);
                      }}
                      className="bg-gray-100/80 hover:bg-gray-200 text-gray-700 font-medium px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>

                {/* Interactive Suggestion Dropdown panel */}
                {homeShowSuggestions && homeSearchQuery.trim() !== "" && (
                  <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden z-30 divide-y divide-gray-100 text-left animate-slideDown" id="search-dropdown-results">
                    {(() => {
                      const query = homeSearchQuery.toLowerCase();
                      
                      // Custom intelligent scanning parameters
                      const matched = allProducts.filter((product) => {
                        const matchesName = product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
                        const matchesBrand = product.brand.toLowerCase().includes(query);
                        const matchesCategory = product.category.toLowerCase().includes(query);
                        const matchesSKU = product.id.toLowerCase().includes(query) || `sku-${product.id}`.toLowerCase().includes(query);
                        
                        const isToolVal = ["tool", "drill", "grinder", "hammer", "saw", "screwdriver", "wrench", "measuring", "pliers"].some(w => product.name.toLowerCase().includes(w) || product.category.toLowerCase().includes(w));
                        const isMaterialVal = ["cement", "brick", "concrete", "sand", "stone", "timber", "wood", "paints", "coatings", "grout", "fasteners"].some(w => product.name.toLowerCase().includes(w) || product.category.toLowerCase().includes(w));
                        const isPaintColorVal = ["paint", "color", "tint", "white", "swatch", "pigment", "gloss"].some(w => product.name.toLowerCase().includes(w) || product.category.toLowerCase().includes(w));

                        const matchesTool = query === "tool" || query === "tools" ? isToolVal : false;
                        const matchesMaterial = query === "material" || query === "materials" ? isMaterialVal : false;
                        const matchesPaintColor = query === "paint" || query === "color" || query === "paint color" ? isPaintColorVal : false;

                        return matchesName || matchesBrand || matchesCategory || matchesSKU || matchesTool || matchesMaterial || matchesPaintColor;
                      });

                      if (matched.length === 0) {
                        return (
                          <div className="p-6 text-center text-gray-400 italic font-sans animate-fade">
                            No matching items found for "{homeSearchQuery}". Try search terms like Cement, Bosch, or Plascon.
                          </div>
                        );
                      }

                      return (
                        <>
                          <div className="bg-gray-50/80 px-4 py-2 flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-gray-400">
                            <span>Interactive Results Matches ({matched.length})</span>
                            <button onClick={() => setHomeShowSuggestions(false)} className="hover:text-gray-700 text-xs">Close preview ✕</button>
                          </div>
                          {matched.slice(0, 5).map((p) => (
                            <div 
                              key={p.id}
                              onClick={() => {
                                setViewingProduct(p);
                                setHomeShowSuggestions(false);
                              }}
                              className="p-3.5 hover:bg-gray-50 flex justify-between items-center cursor-pointer transition-colors"
                            >
                              <div className="flex gap-4 items-center">
                                <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded border p-0.5 bg-white shadow-3xs" referrerpolicy="no-referrer" />
                                <div>
                                  <strong className="text-gray-900 block font-bold text-xs">{p.name}</strong>
                                  <span className="text-[10px] text-[#004C97] font-semibold uppercase">{p.brand}</span>
                                  <span className="text-[10px] text-gray-400 font-mono pl-2">SKU: {p.id}</span>
                                  <span className="text-[10px] bg-gray-100 text-gray-500 font-sans px-1.5 py-0.5 rounded ml-2">{p.category}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <strong className="font-mono text-gray-950 block text-xs">E{p.price.toFixed(2)}</strong>
                                <span className="text-[9px] text-emerald-600 font-sans">{p.availability}</span>
                              </div>
                            </div>
                          ))}
                          {matched.length > 5 && (
                            <div 
                              onClick={() => {
                                setSelectedCategory("All");
                                setActiveTab("catalogue");
                              }}
                              className="p-2.5 text-center bg-gray-50 font-bold text-[#004C97] hover:bg-blue-50 cursor-pointer block uppercase tracking-wider"
                            >
                              View all {matched.length} matched products in Catalogue →
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                )}

              </div>
            </div>

            {/* QUICK CATEGORIES MATRIX GRID */}
            <div className="space-y-6" id="quick-categories-section">
              <div className="border-b border-gray-150 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider">Matsapha Yard Inventory</span>
                  <h3 className="text-xl font-extrabold text-gray-900 mt-0.5">Explore SADC Certified Building Categories</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Filter products and inspect our warehouse inventories with single-click routing parameters.</p>
                </div>
                
                <button
                  onClick={() => setShowFullCategoryList((prev) => !prev)}
                  className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-800 font-bold px-4 py-2 rounded-xl transition cursor-pointer self-start sm:self-auto uppercase tracking-wide text-[10px]"
                >
                  {showFullCategoryList ? "Collapse Categories" : "See All 20+ Departments"}
                </button>
              </div>

              {/* Grid cards listing */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="categories-grid-root">
                {(showFullCategoryList ? HONEYCOMB_YARD_CATEGORIES : HONEYCOMB_YARD_CATEGORIES.slice(0, 8)).map((cat, index) => {
                  return (
                    <div 
                      key={index}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setActiveTab("catalogue");
                      }}
                      className="group bg-white rounded-2xl overflow-hidden border border-gray-150 hover:shadow-md cursor-pointer transition flex flex-col justify-between"
                      id={`category-card-${cat.id}`}
                    >
                      <div className="h-32 relative overflow-hidden bg-gray-100">
                        <img 
                          src={cat.img} 
                          alt={cat.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent" />
                        <span className="absolute bottom-2.5 left-3 text-white font-black text-xs block leading-none select-none tracking-tight">
                          {cat.name}
                        </span>
                        <span className="absolute top-2 right-2 bg-white/90 text-[#004C97] font-bold text-[9px] px-2 py-0.5 rounded-full select-none shadow">
                          {cat.count}
                        </span>
                      </div>
                      
                      <div className="p-3.5 space-y-1 bg-white">
                        <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed font-sans font-sans">
                          {cat.desc}
                        </p>
                        <span className="text-[#004C97] group-hover:text-blue-700 font-extrabold text-[10px] inline-flex items-center gap-1 uppercase pt-1 tracking-wide">
                          Explore Department →
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* HIGH CONSTRAST CURRENT SPECIALS ON FIRE - WITH COUNTDOWN */}
            <div className="bg-[#004C97]/5 rounded-3xl border border-orange-200/60 p-6 md:p-8 space-y-8 relative" id="live-specials-anchor">
              {/* Highlight ribbon tag */}
              <span className="absolute -top-3 left-6 bg-[#F7941D] text-white font-bold text-[10px] px-3.5 py-1 rounded-full uppercase tracking-widest font-mono shadow">
                🔒 Locked-In Cash Promos
              </span>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider leading-none">Limited SADC Quantities Remaining</span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight leading-tight">
                    Current Hardware Specials & Tickers
                  </h3>
                  <p className="text-xs text-gray-500 font-sans max-w-sm">
                    Lock in our verified regional builder prices before warehouse shifts or countdown locks.
                  </p>
                </div>

                {/* COUNTDOWN TIMER COMPONENT */}
                <div className="bg-white border border-orange-200 p-4 rounded-2xl flex items-center gap-4 shadow-sm shrink-0" id="live-deals-countdown-board">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-650 font-sans">Deals expire in:</span>
                  <div className="flex gap-2">
                    {[
                      { val: cd.hours, label: "Hours" },
                      { val: cd.minutes, label: "Mins" },
                      { val: cd.seconds, label: "Secs" }
                    ].map((timeUnit, index) => (
                      <div key={index} className="text-center">
                        <span className="w-10 h-10 bg-[#004C97] text-white font-black text-sm rounded-lg flex items-center justify-center font-mono leading-none shadow">
                          {timeUnit.val}
                        </span>
                        <span className="text-[9px] text-gray-400 font-mono block mt-0.5">{timeUnit.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 Hot Deals Products Display */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="deals-specials-grid">
                {(() => {
                  const specialProduct1 = allProducts.find(p => p.id === "P-001") || { name: "SupaSet Cement 32.5N (50kg)", price: 115, brand: "Afrisam", rating: 4.8, description: "High-quality, rapid-setting premium cement suitable for brickwork." };
                  const specialProduct2 = allProducts.find(p => p.id === "P-002") || { name: "Bosch Professional GSB Impact Drill 600W", price: 1295, brand: "Bosch", rating: 4.9, description: "Compact powerful impact drill from Germany." };
                  const specialProduct3 = allProducts.find(p => p.id === "P-004") || { name: "JoJo Vertical Water Tank (5000L)", price: 6250, brand: "JoJo", rating: 4.9, description: "High capacity storage tank forged from premium foodgrade polyethylene." };

                  const promoDeals = [
                    { product: specialProduct1, origPrice: 135, saveTag: "SAVE 15%", claimLeft: 8, totalClaim: 15, barWidth: "w-8/12", code: "P-001", image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=400" },
                    { product: specialProduct2, origPrice: 1595, saveTag: "SAVE E300", claimLeft: 3, totalClaim: 12, barWidth: "w-3/12", code: "P-002", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400" },
                    { product: specialProduct3, origPrice: 6900, saveTag: "SAVE E650", claimLeft: 2, totalClaim: 8, barWidth: "w-2/12", code: "P-004", image: "https://images.unsplash.com/photo-1542028784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400" }
                  ];

                  return promoDeals.map((deal, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 relative flex flex-col justify-between shadow-xs transition hover:shadow-md animate-fadeIn" id={`deal-card-${deal.code}`}>
                      
                      {/* Savings Badge */}
                      <span className="absolute top-3 left-3 bg-[#4CAF50] text-white font-extrabold text-[9.5px] px-2.5 py-0.5 rounded shadow-sm">
                        {deal.saveTag}
                      </span>

                      {/* Detail Visual wrapper */}
                      <div>
                        <div 
                          className="flex justify-center p-3 cursor-pointer group/zoom bg-gray-50/50 rounded-xl border border-gray-100"
                          onClick={() => {
                            if (allProducts.some(p => p.id === deal.code)) {
                              setViewingProduct(allProducts.find(p => p.id === deal.code) || null);
                            }
                          }}
                        >
                          <img 
                            src={deal.image} 
                            alt={deal.product.name} 
                            className="h-32 object-contain transform group-hover/zoom:scale-105 transition-transform duration-300 animate-fadeIn" 
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Title, Brand Info */}
                        <div className="space-y-1.5 mt-4 text-xs font-sans">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="bg-[#004C97]/10 text-[#004C97] font-semibold px-2 py-0.5 rounded block uppercase">
                              {deal.product.brand}
                            </span>
                            <span className="text-amber-500 font-bold">★ {deal.product.rating}</span>
                          </div>

                          <strong className="text-gray-950 font-black text-xs block leading-tight truncate">
                            {deal.product.name}
                          </strong>
                          <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed font-sans">
                            {deal.product.description}
                          </p>
                        </div>
                      </div>

                      {/* Pricing and Claim Progress metric */}
                      <div className="space-y-3 mt-4 border-t border-gray-50 pt-3 text-xs font-sans">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[#004C97] font-extrabold text-sm leading-none">
                            E{deal.product.price.toFixed(2)}
                          </span>
                          <span className="font-mono text-gray-400 line-through text-[10px] leading-none text-xs">
                            E{deal.origPrice.toFixed(2)}
                          </span>
                        </div>

                        {/* Claim Progress bar indicator */}
                        <div className="space-y-1 font-sans">
                          <div className="flex justify-between text-[9px] text-gray-500 font-sans">
                            <strong>Only {deal.claimLeft} units left in stock</strong>
                            <span>Claimed: {deal.totalClaim - deal.claimLeft}/{deal.totalClaim}</span>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div className={`bg-[#F7941D] h-full rounded-full transition-all duration-1000 ${deal.barWidth}`} />
                          </div>
                        </div>

                        {/* Add to Quote CTA and details view */}
                        <div className="flex gap-2 pt-1 font-mono">
                          <button
                            onClick={() => {
                              const targetItem = allProducts.find(p => p.id === deal.code);
                              if (targetItem) {
                                handleAddToQuote(targetItem, 1);
                                alert(`Succesfully added ${targetItem.name} to Quote List!`);
                              }
                            }}
                            className="flex-1 bg-[#004C97] hover:bg-[#003c78] text-white py-2 rounded-lg text-[10px] font-black uppercase transition cursor-pointer"
                          >
                            Add to Quote
                          </button>
                          <button
                            onClick={() => {
                              const targetItem = allProducts.find(p => p.id === deal.code);
                              if (targetItem) setViewingProduct(targetItem);
                            }}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-[10px] font-bold uppercase cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                      </div>

                    </div>
                  ));
                })()}
              </div>
            </div>

            {/* WHY CHOOSE MATSAPHA MEGA MICA CRITERIA */}
            <div className="space-y-6" id="why-choose-site-block">
              <div className="text-center max-w-xl mx-auto space-y-1.5 animate-fadeIn">
                <span className="text-[10px] uppercase font-bold text-[#004C97] tracking-widest font-mono">Matsapha Legacy Standards</span>
                <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight leading-tight">
                  Eswatini's Prominent Building & Hardware Partner
                </h3>
                <p className="text-xs text-gray-500 font-sans leading-relaxed">
                  Matsapha Mega Mica delivers standard regional compliance under professional supervision, guaranteeing successful project execution.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6" id="choose-reasons-matrix">
                {[
                  { title: "✓ Quality Products", desc: "Tested standard building blocks under rigorous SADC compliance constraints." },
                  { title: "✓ Competitive Prices", desc: "Direct manufacturer supply lines ensure bulk cash discounts." },
                  { title: "✓ Trusted Brands", desc: "Officially housing Bosch, Plascon, JoJo, Makita, Afrisam SADC models." },
                  { title: "✓ Friendly Service", desc: "Our store supervisors and engineers treat independent builders like legacy crew." },
                  { title: "✓ Knowledgeable Staff", desc: "Expert staff to support color spectrophotometry and structural concrete thickness ratios." },
                  { title: "✓ Large Product Selection", desc: "Inventory of 35+ departments from solar units to high torque screws." },
                  { title: "✓ Convenient Location", desc: "Centrally placed inside Matsapha Lifestyle Centre Shop B1 for easy drive-through loading." },
                  { title: "✓ Reliable Supply", desc: "Steady yard supplies coordinated by our heavy flatbed and crane drops." }
                ].map((reason, index) => (
                  <div key={index} className="bg-white p-5 rounded-2xl border border-gray-150 space-y-1.5 hover:shadow-sm" id={`reason-${index}`}>
                    <strong className="text-xs font-extrabold text-[#004C97] block font-sans">{reason.title}</strong>
                    <p className="text-[10.5px] text-gray-500 font-sans leading-relaxed text-[10.5px]">{reason.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FEATURED BRANDS CAROUSEL PORTAL - INDEX DECK VIEW */}
            <div className="space-y-6" id="featured-brands-seeker-block">
              <div className="border-b border-gray-150 pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider font-mono">Search officially represented SADC & Global Brands</span>
                  <h3 className="text-xl font-extrabold text-gray-900 mt-0.5">Representing Leading Manufacturers</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Click any logo card below to explore country origins, warranty parameters, and full catalog details.</p>
                </div>

                <div className="relative shrink-0 w-full md:w-64 mt-2 md:mt-0" id="brand-mini-filter">
                  <div className="absolute inset-y-0 left-2.5 flex items-center pointer-events-none text-gray-400">
                    <Search className="w-3.5 h-3.5" />
                  </div>
                  <input 
                    type="text"
                    value={brandSearchInput}
                    onChange={(e) => setBrandSearchInput(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 py-2 pl-8 pr-3 rounded-lg text-[11px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#004C97] focus:bg-white transition-colors"
                    placeholder="Search represented brands..."
                  />
                </div>
              </div>

              {/* Brands cards viewport */}
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-4" id="brands-seeker-deck">
                {(() => {
                  const filteredBrands = HUNDREDS_BRANDS.filter(b => 
                    b.name.toLowerCase().includes(brandSearchInput.toLowerCase()) ||
                    b.country.toLowerCase().includes(brandSearchInput.toLowerCase()) ||
                    b.overview.toLowerCase().includes(brandSearchInput.toLowerCase())
                  );

                  if (filteredBrands.length === 0) {
                    return (
                      <div className="col-span-full py-10 bg-gray-50 text-center text-gray-400 italic rounded-xl border border-gray-150 font-sans">
                        No represented manufacturing brands matched "{brandSearchInput}". Try Bosch, Plascon, or JoJo.
                      </div>
                    );
                  }

                  return filteredBrands.map((brand, bIdx) => (
                    <div 
                      key={bIdx}
                      onClick={() => setSelectedBrandProfile(brand)}
                      className="bg-white hover:bg-gray-50 p-4 border border-gray-150 rounded-2xl cursor-pointer text-center flex flex-col justify-between items-center group transition hover:shadow-md"
                      title={`Open profile details for ${brand.name}`}
                    >
                      <div className="p-2 h-14 w-full flex items-center justify-center bg-gray-50 rounded-lg group-hover:bg-white border border-gray-100 transition duration-300">
                        <img 
                          src={brand.logo} 
                          alt={brand.name} 
                          className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-350 transform group-hover:scale-105" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      <div className="mt-2 text-center text-[10.5px]">
                        <strong className="text-gray-950 font-bold block">{brand.name}</strong>
                        <span className="text-[9px] text-[#F7941D] uppercase font-bold tracking-wider font-mono">
                          {brand.country}
                        </span>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>

            {/* DIY INSPIRATION GALLERY BLOCK */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-gray-100" id="diy-inspiration-block">
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#004C97] tracking-widest font-mono">Weekly Eswatini How-To Guides</span>
                  <h3 className="text-xl font-extrabold text-gray-900 mt-0.5">DIY Inspiration Center</h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    Access expert construction, plumbing installation, and exterior paint guidelines. We pack tools and aggregates directly into SADC checklists.
                  </p>
                </div>

                {/* Grid listing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="diy-home-summary">
                  {DIY_PROJECTS.map((proj) => (
                    <div 
                      key={proj.id}
                      onClick={() => {
                        setActiveTab("diy");
                        setTimeout(() => {
                          const targetCard = document.getElementById(`diy-card-${proj.id}`);
                          if (targetCard) targetCard.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                      }}
                      className="bg-white border border-gray-150 rounded-2xl overflow-hidden cursor-pointer hover:shadow-md transition flex flex-col justify-between animate-fadeIn"
                    >
                      <img src={proj.image} alt={proj.title} className="h-36 w-full object-cover" referrerPolicy="no-referrer" />
                      <div className="p-4 space-y-2 bg-white">
                        <div className="flex justify-between items-center">
                          <span className="bg-orange-50/80 text-orange-650 font-bold text-[9px] px-2 py-0.5 rounded uppercase">
                            {proj.category}
                          </span>
                          <span className="text-gray-400 font-mono text-[9px]">{proj.duration}</span>
                        </div>
                        <h4 className="font-extrabold text-xs text-gray-950 leading-snug line-clamp-2 pr-2">
                          {proj.title}
                        </h4>
                        <p className="text-[10px] text-gray-500 font-sans">
                          Difficulty: <strong className="text-[#004C97]">{proj.difficulty}</strong>
                        </p>
                        <p className="text-[10.5px] font-bold text-[#4CAF50] font-mono">
                          Est. Materials: {proj.materialEstimatedCost}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Reviews showcase banner */}
              <div className="lg:col-span-4 bg-gray-50/60 p-5 rounded-2xl border border-gray-150 space-y-4 shadow-sm" id="customer-reviews-panel-section">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#F7941D] block font-mono">
                  Verified SADC Builder Reviews
                </span>
                <strong className="text-xs font-extrabold text-gray-950 block">What regional trades say about Mega Mica</strong>
                
                <div className="space-y-3.5" id="home-testimonials-list">
                  {TESTIMONIALS.map((t) => (
                    <div key={t.id} className="bg-white p-3.5 rounded-xl border border-gray-100 flex flex-col justify-between shadow-3xs" id={`testimonial-${t.id}`}>
                      <div className="flex justify-between items-center bg-[#FDFDFD]">
                        <strong className="text-gray-950 text-[10.5px] font-bold">{t.name}</strong>
                        <span className="text-amber-500 font-bold font-mono text-[10px]/none">★ {t.rating}</span>
                      </div>
                      <span className="text-[#004C97] font-mono text-[9px] block uppercase font-bold">{t.role}</span>
                      <p className="text-gray-600 italic text-[10px] pt-1 font-sans leading-relaxed">
                        "{t.message}"
                      </p>
                      <span className="text-emerald-600 text-[8.5px] font-bold tracking-wider uppercase font-mono block mt-1">✓ Verified Client</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* LATEST MATSAPHA NEWS & PRESS RELEASES */}
            <div className="space-y-6" id="home-latest-news-section">
              <div className="border-[#EFDFDF]">
                <span className="text-[10px] uppercase font-bold text-[#004C97] tracking-wider font-mono">SADC Retail & Community Press Releases</span>
                <h3 className="text-xl font-extrabold text-gray-900 mt-0.5">Latest Store News & Announcements</h3>
                <p className="text-xs text-gray-500 mt-0.5">Stay up to date about Matsapha inventories, community rainwater plans, and grand store releases.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="news-cards-grid">
                {CUSTOM_LATEST_NEWS.map((news, nIdx) => (
                  <div key={nIdx} className="bg-white border border-gray-150 rounded-2xl overflow-hidden hover:shadow-md transition flex flex-col justify-between animate-fadeIn" id={`news-card-${nIdx}`}>
                    <div className="h-40 relative bg-gray-100">
                      <img src={news.img} alt={news.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className="absolute top-2 right-2 bg-gray-950/45 text-white font-bold text-[8.5px] uppercase tracking-wide px-2 py-0.5 rounded backdrop-blur-xs">
                        {news.category}
                      </span>
                    </div>
                    
                    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between bg-white text-xs">
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[9px] text-gray-400 font-mono">
                          <span>{news.date}</span>
                          <span>{news.readTime}</span>
                        </div>
                        <h4 className="font-extrabold text-xs text-gray-950 leading-tight">
                          {news.title}
                        </h4>
                        <p className="text-[10.5px] text-gray-500 font-sans leading-relaxed line-clamp-4">
                          {news.summary}
                        </p>
                      </div>

                      <button 
                        onClick={() => {
                          alert(`Press release alert: "${news.title}"\nDetailed coverage is available across Eswatini daily publications.`);
                        }}
                        className="text-[#004C97] hover:text-[#003c78] font-bold text-[10.5px] block text-left uppercase tracking-wide pt-2 cursor-pointer border-t border-gray-50"
                      >
                        Read Full Bulletin →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* STORE NEWSLETTER */}
            <div className="bg-[#004C97] text-white p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center font-sans" id="home-newsletter">
              <div className="space-y-2">
                <span className="bg-[#F7941D] text-white text-[9.5px] px-2.5 py-0.5 rounded font-mono font-bold uppercase tracking-widest bg-[#F7941D]/90 inline-block self-start">
                  Weekly pricing logs
                </span>
                <h4 className="text-lg md:text-xl font-extrabold tracking-tight">Stay Tuned for SADC Hardware Clearance Alerts</h4>
                <p className="text-xs text-blue-105 max-w-sm">Receive immediate weekly promotional flyers, direct concrete estimation guidance notes, and DIY instruction checklists.</p>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); alert("Sanibona! Thank you for subscribing to weekly Matsapha Specials."); }} className="flex gap-2">
                <input 
                  type="email" required placeholder="Enter active email address..."
                  className="flex-1 bg-white/10 text-xs border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-white placeholder-blue-200"
                />
                <button type="submit" className="bg-[#F7941D] hover:bg-[#e08412] text-white px-5 rounded-lg text-xs font-bold uppercase cursor-pointer transition-colors shrink-0">
                  Notify Me
                </button>
              </form>
            </div>

          </div>
        )}

        {/* TAB 2: PRODUCT CATALOGUE */}
        {activeTab === "catalogue" && (
          <div className="space-y-6 animate-fadeIn" id="catalogue-view">
            
            {/* Catalog Banner Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-150 pb-5" id="catalogue-head-banner">
              <div>
                <span className="text-[10px] tracking-wider uppercase font-bold text-[#004C97]">SADC Premium Aggregates & Hardware Selection</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-900 mt-0.5">Matsapha Store Product Catalog</h2>
                <p className="text-xs text-gray-500 mt-0.5">Explore standard SADC certified building aggregates, masonry cement, power tools, and custom mixing paint buckets.</p>
              </div>

              {/* Dynamic Matches Counter */}
              <div className="bg-gray-100 text-[#004C97] font-black text-xs px-3.5 py-2 rounded-lg border border-gray-150 flex items-center gap-1.5 shrink-0" id="catalogue-counter">
                <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse"></span>
                {sortedProducts.length} Items Available
              </div>
            </div>

            {/* Smart Search, Custom Sort, Page Limit Row */}
            <div className="bg-white p-4 rounded-xl border border-gray-150 flex flex-col md:flex-row gap-4 justify-between items-center" id="catalog-controls-toolbar">
              
              {/* Dynamic Autocomplete Search Box */}
              <div className="relative w-full md:w-96" id="catalog-search-wrapper">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={catalogSearchQuery}
                  onChange={(e) => setCatalogSearchQuery(e.target.value)}
                  placeholder="Search catalogue by name, brand, spec, SKU..."
                  className="w-full pl-10 pr-4 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#004C97] focus:border-[#004C97] bg-gray-50/50 hover:bg-gray-50 transition-colors"
                  id="catalog-search-text-input"
                />
                {catalogSearchQuery && (
                  <button 
                    onClick={() => setCatalogSearchQuery("")}
                    className="absolute right-3.5 top-2.5 text-xs text-gray-400 hover:text-gray-900"
                    title="Clear Catalogue Search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Controls Container */}
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end" id="catalog-filters-quick">
                
                {/* Dynamically styled sorting option dropdown Selector */}
                <div className="flex items-center gap-2 text-xs" id="catalog-sort-select-wrapper">
                  <span className="text-gray-500 font-bold whitespace-nowrap">Sort By:</span>
                  <select
                    value={catalogSortType}
                    onChange={(e) => setCatalogSortType(e.target.value as any)}
                    className="border border-gray-200 p-2 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#004C97] bg-white cursor-pointer"
                    id="catalog-sort-dropdown"
                  >
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Product Name: A to Z</option>
                    <option value="name-desc">Product Name: Z to A</option>
                    <option value="rating-desc">Star Rating: Highest First</option>
                  </select>
                </div>

                {/* Items Per Page selector */}
                <div className="flex items-center gap-2 text-xs" id="catalog-limit-select-wrapper">
                  <span className="text-gray-500 font-bold whitespace-nowrap">Show:</span>
                  <select
                    value={catalogProductsPerPage}
                    onChange={(e) => setCatalogProductsPerPage(Number(e.target.value))}
                    className="border border-gray-200 p-2 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#004C97] bg-white cursor-pointer"
                    id="catalog-limit-dropdown"
                  >
                    <option value={3}>3 per page</option>
                    <option value={6}>6 per page</option>
                    <option value={12}>12 per page</option>
                    <option value={24}>24 per page</option>
                  </select>
                </div>

              </div>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="catalog-grid-split">
              
              {/* LEFT SIDEBAR - ADVANCED FILTERS */}
              <div className="lg:col-span-3 space-y-6 bg-gray-50/50 p-5 rounded-xl border border-gray-150" id="advanced-filter-column">
                
                {/* 1. Category selector with active matches count */}
                <div className="space-y-2" id="category-filter-box">
                  <div className="flex justify-between items-center">
                    <h4 className="text-[11px] uppercase tracking-widest font-extrabold text-gray-500">Filter Category</h4>
                    <span className="text-[9px] bg-gray-200 text-gray-650 px-1.5 py-0.5 rounded font-bold">{activeCategories.length - 1} categories</span>
                  </div>
                  <div className="flex flex-wrap lg:flex-col gap-1.5" id="category-picker">
                    {activeCategories.map((cat) => {
                      const matchesCount = allProducts.filter(item => cat === "All" || item.category === cat).length;
                      return (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`text-left text-xs px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer w-full flex justify-between items-center ${
                            selectedCategory === cat 
                              ? "bg-[#004C97] text-white font-bold" 
                              : "text-gray-650 bg-white hover:bg-gray-100 border border-gray-200/50"
                          }`}
                        >
                          <span className="truncate pr-1">{cat}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                            {matchesCount}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Brand selector with active count */}
                <div className="space-y-2 border-t border-gray-150 pt-4" id="brand-filter-box">
                  <div className="flex justify-between items-center">
                    <h4 className="text-[11px] uppercase tracking-widest font-extrabold text-gray-500">Filter Manufacturer</h4>
                    <span className="text-[9px] bg-gray-200 text-gray-650 px-1.5 py-0.5 rounded font-bold">{activeBrands.length - 1} brands</span>
                  </div>
                  <div className="flex flex-wrap lg:flex-col gap-1.5 animate-fadeIn" id="brand-picker">
                    {activeBrands.map((brand) => {
                      const matchesCount = allProducts.filter(item => brand === "All" || item.brand === brand).length;
                      return (
                        <button
                          key={brand}
                          onClick={() => setSelectedBrand(brand)}
                          className={`text-left text-xs px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer w-full flex justify-between items-center ${
                            selectedBrand === brand 
                              ? "bg-[#004C97] text-white font-bold" 
                              : "text-gray-650 bg-white hover:bg-gray-100 border border-gray-200/50"
                          }`}
                        >
                          <span className="truncate pr-1">{brand}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${selectedBrand === brand ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                            {matchesCount}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Interactive Price Range Filter Sliders */}
                <div className="space-y-3.5 border-t border-gray-150 pt-4" id="pricing-filter-range-box">
                  <h4 className="text-[11px] uppercase tracking-widest font-extrabold text-gray-500">Price Threshold (E)</h4>
                  
                  {/* Min control */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-gray-600">
                      <span>Minimum Price:</span>
                      <span className="font-mono font-bold text-gray-900">E{minPriceFilter}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={5000}
                      step={50}
                      value={minPriceFilter}
                      onChange={(e) => setMinPriceFilter(Number(e.target.value))}
                      className="w-full accent-[#004C97] cursor-pointer"
                      id="price-min-slider"
                    />
                  </div>

                  {/* Max control */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-gray-600">
                      <span>Maximum Price:</span>
                      <span className="font-mono font-bold text-gray-900">E{maxPriceFilter}</span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={12000}
                      step={100}
                      value={maxPriceFilter}
                      onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                      className="w-full accent-[#004C97] cursor-pointer"
                      id="price-max-slider"
                    />
                  </div>
                  
                  {/* Help notice */}
                  <p className="text-[9.5px] text-gray-450 italic leading-snug">Contractor discount (10%) calculated upon cart addition.</p>
                </div>

                {/* 4. Stock status toggle */}
                <div className="space-y-2 border-t border-gray-150 pt-4" id="stock-availability-filter">
                  <h4 className="text-[11px] uppercase tracking-widest font-extrabold text-gray-500">Stock Availability</h4>
                  <label className="flex items-center gap-2.5 text-xs text-gray-700 cursor-pointer select-none" id="stock-checkbox-label">
                    <input
                      type="checkbox"
                      checked={onlyInStockFilter}
                      onChange={(e) => setOnlyInStockFilter(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 accent-[#4CAF50] cursor-pointer text-white"
                      id="stock-in-stock-only-checkbox"
                    />
                    <span>Show Only In-Yard Stock items</span>
                  </label>
                </div>

                {/* Clear options tab link */}
                {(selectedCategory !== "All" || selectedBrand !== "All" || catalogSearchQuery.trim() !== "" || minPriceFilter > 0 || maxPriceFilter < 10000 || onlyInStockFilter) && (
                  <button
                    onClick={() => { 
                      setSelectedCategory("All"); 
                      setSelectedBrand("All"); 
                      setCatalogSearchQuery(""); 
                      setMinPriceFilter(0); 
                      setMaxPriceFilter(10000); 
                      setOnlyInStockFilter(false); 
                    }}
                    className="w-full text-center bg-[#F7941D] hover:bg-[#e08412] text-white py-2 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer transform transition-all active:scale-95 shadow-xs"
                    id="reset-all-filters-btn"
                  >
                    Reset Active Filters
                  </button>
                )}

              </div>

              {/* PRODUCTS CATALOG LISTING VIEW (Spans 9) */}
              <div className="lg:col-span-9 space-y-6" id="catalog-listing-section">
                
                {currentCatalogProducts.length === 0 ? (
                  <div className="bg-white p-12 text-center rounded-2xl border border-gray-150" id="empty-catalogue-flag">
                    <Filter className="w-8 h-8 text-gray-300 mx-auto" />
                    <p className="text-gray-900 font-bold text-sm mt-3" id="filters-unmatched-header">No results match your active filter combo</p>
                    <p className="text-gray-400 text-xs mt-1 max-w-md mx-auto">Try clarifying your key terms, adjusting the maximum price slider boundaries, or switching your active filter category.</p>
                    <button
                      onClick={() => { 
                        setSelectedCategory("All"); 
                        setSelectedBrand("All"); 
                        setCatalogSearchQuery(""); 
                        setMinPriceFilter(0); 
                        setMaxPriceFilter(10000); 
                        setOnlyInStockFilter(false); 
                      }}
                      className="mt-4 bg-[#004C97] text-white text-xs px-4 py-2 rounded-lg font-bold hover:bg-[#003c78] cursor-pointer"
                    >
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6" id="active-catalog-products-list">
                    
                    {/* Products Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" id="catalog-products-grid">
                      {currentCatalogProducts.map((p) => {
                        const inStock = p.availability.toLowerCase().includes("in stock");
                        const isCompared = comparedProducts.some((item) => item.id === p.id);
                        
                        return (
                          <div 
                            key={p.id} 
                            className="bg-white p-4 rounded-xl border border-gray-150 flex flex-col justify-between shadow-xs hover:border-[#004C97] hover:shadow-md transition-all relative group" 
                            id={`cat-prod-${p.id}`}
                          >
                            
                            {/* Brand Tag badge */}
                            <span className="bg-gray-150 text-gray-700 font-extrabold text-[8px] uppercase px-1.5 py-0.5 rounded absolute top-3 left-3 tracking-wider">
                              {p.brand}
                            </span>

                            {/* Actions Top Bar widget */}
                            <div className="absolute top-3 right-3 flex items-center gap-1.5">
                              
                              {/* Compare Checkbox Trigger */}
                              <button
                                onClick={() => handleToggleCompare(p)}
                                className={`p-1.5 rounded-full shadow-xs text-xs font-semibold hover:scale-105 transition-transform flex items-center gap-1 ${
                                  isCompared 
                                    ? "bg-[#F7941D] text-white" 
                                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                }`}
                                title={isCompared ? "Remove from Comparison list" : "Add to Comparison list"}
                                id={`compare-toggle-p-${p.id}`}
                              >
                                {isCompared ? "✓ Compare" : "+ Compare"}
                              </button>

                              {/* Wishlist Heart action */}
                              <button 
                                onClick={() => handleToggleWishlist(p)}
                                className="p-1.5 rounded-full text-gray-400 hover:text-[#F7941D] hover:bg-gray-50 bg-white border border-gray-100 shadow-xs"
                                title="Add to Wishlist"
                              >
                                <Bookmark className={`w-3.5 h-3.5 ${wishlist.some(w => w.id === p.id) ? "fill-[#F7941D] text-[#F7941D]" : "text-gray-400"}`} />
                              </button>

                            </div>

                            {/* Product Photography Stage */}
                            <div className="p-3 mt-4 flex items-center justify-center cursor-pointer min-h-36" onClick={() => setViewingProduct(p)}>
                              <img 
                                src={p.image} 
                                alt={p.name} 
                                className="h-28 max-h-32 object-contain group-hover:scale-105 transition-transform duration-200" 
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            {/* Information segment */}
                            <div className="space-y-2.5 mt-2 pr-1">
                              <div>
                                <div className="flex justify-between items-center">
                                  <span className="text-[9px] uppercase font-black tracking-wider text-[#004C97]">{p.category}</span>
                                  
                                  {/* Availability counter */}
                                  <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded-full ${
                                    inStock ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-orange-50 text-orange-700 border border-orange-200'
                                  }`}>
                                    {p.availability}
                                  </span>
                                </div>
                                <h4 
                                  className="text-xs font-bold text-gray-800 tracking-tight line-clamp-2 hover:text-[#004C97] cursor-pointer mt-1 h-8"
                                  onClick={() => setViewingProduct(p)}
                                >
                                  {p.name}
                                </h4>
                                
                                {/* Dynamic Live Stars Rating */}
                                <div className="flex items-center gap-1.5 mt-1">
                                  <div className="flex text-yellow-450">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star key={i} className={`w-2.5 h-2.5 ${i < Math.floor(p.rating) ? 'fill-yellow-450 text-yellow-450' : 'text-gray-200'}`} />
                                    ))}
                                  </div>
                                  <span className="text-[9px] font-bold text-gray-500">
                                    {(p.rating || 4.5).toFixed(1)} ({p.reviewsCount || 12} reviews)
                                  </span>
                                </div>

                                <p className="text-[10px] text-gray-400 mt-1.5 line-clamp-2 italic leading-relaxed">{p.description}</p>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-1">
                                <div>
                                  <p className="text-[8px] text-gray-400 uppercase tracking-wider font-extrabold">Public price:</p>
                                  <span className="font-mono text-xs font-black text-gray-950 block">Origin: E{p.price}</span>
                                  
                                  {/* Trade licensing prompt preview */}
                                  {contractorApproved && (
                                    <span className="text-[8.5px] font-bold text-[#4CAF50] block mt-0.5">
                                      Contractor: E{applyContractorDiscount(p.price)}
                                    </span>
                                  )}
                                </div>
                                
                                <div className="flex gap-1">
                                  <button
                                    onClick={() => setViewingProduct(p)}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1.5 rounded text-[10px] font-bold transition-all cursor-pointer"
                                    id={`view-detail-p-${p.id}`}
                                  >
                                    Detail
                                  </button>
                                  <button
                                    onClick={() => handleAddToQuote(p, 1)}
                                    className="bg-[#004C97] hover:bg-[#003c78] text-white px-2.5 py-1.5 rounded text-[10px] font-bold uppercase transition-transform active:scale-95 cursor-pointer flex items-center gap-1 shadow-sm"
                                    id={`add-quote-p-${p.id}`}
                                  >
                                    + Add
                                  </button>
                                </div>
                              </div>

                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Standard Catalogue Pagination Navigation Bar Row */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-150 mt-4" id="catalogue-pagination-row">
                      <div className="text-xs text-gray-500">
                        Showing <span className="font-bold text-gray-800">{catalogStartIndex + 1}</span> to{" "}
                        <span className="font-bold text-gray-800">
                          {Math.min(catalogStartIndex + catalogProductsPerPage, sortedProducts.length)}
                        </span>{" "}
                        of <span className="font-bold text-gray-800">{sortedProducts.length}</span> matching hardware products
                      </div>

                      <div className="flex items-center gap-1.5" id="pagination-pages-tabs">
                        <button
                          disabled={catalogCurrentPage === 1}
                          onClick={() => setCatalogCurrentPage(prev => Math.max(1, prev - 1))}
                          className="p-1.5 rounded border border-gray-200 text-gray-500 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-xs"
                          title="Previous Page"
                          id="btn-page-prev"
                        >
                          ◀ Prev
                        </button>

                        {Array.from({ length: totalCatalogPages }).map((_, idx) => {
                          const pageNum = idx + 1;
                          return (
                            <button
                              key={pageNum}
                              onClick={() => setCatalogCurrentPage(pageNum)}
                              className={`w-7 h-7 rounded text-xs font-semibold flex items-center justify-center cursor-pointer transition-colors ${
                                catalogCurrentPage === pageNum
                                  ? "bg-[#004C97] text-white font-black"
                                  : "border border-gray-200 text-gray-700 bg-white hover:bg-gray-50"
                              }`}
                              id={`btn-page-num-${pageNum}`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}

                        <button
                          disabled={catalogCurrentPage === totalCatalogPages}
                          onClick={() => setCatalogCurrentPage(prev => Math.min(totalCatalogPages, prev + 1))}
                          className="p-1.5 rounded border border-gray-200 text-gray-500 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-xs"
                          title="Next Page"
                          id="btn-page-next"
                        >
                          Next ▶
                        </button>
                      </div>
                    </div>

                  </div>
                )}

              </div>

            </div>

            {/* FLOATING BOTTOM COMPARISON RIYABOND / TRAY TRAY */}
            {comparedProducts.length > 0 && (
              <div 
                className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 bg-gray-900 text-white p-4 rounded-xl shadow-2xl border border-white/10 z-40 max-w-md animate-slideUp"
                id="catalog-compare-float-tray"
              >
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#F7941D] rounded-full animate-pulse"></span>
                    <span className="font-extrabold text-xs tracking-wider uppercase">Product Comparison Tray</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono font-bold">({comparedProducts.length}/4 selected)</span>
                </div>

                <div className="flex gap-2.5 overflow-x-auto py-3" id="compared-float-thumbnails">
                  {comparedProducts.map((p) => (
                    <div key={p.id} className="relative shrink-0 bg-white/10 p-1.5 rounded-lg border border-white/5 group/thumb">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-10 h-10 object-contain bg-white rounded-md p-0.5" 
                        referrerPolicy="no-referrer"
                      />
                      <button
                        onClick={() => handleToggleCompare(p)}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-[8px] font-black hover:bg-red-700 border border-white cursor-pointer"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  
                  {comparedProducts.length < 2 && (
                    <div className="flex items-center text-[10px] text-gray-400 italic font-medium pl-1">
                      Choose at least 1 more spec item to unlock compare matrix...
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-2 gap-2 text-xs">
                  <button
                    onClick={handleClearCompare}
                    className="text-gray-400 hover:text-white underline cursor-pointer text-[10.5px] font-semibold"
                    id="btn-compare-clear"
                  >
                    Clear All
                  </button>

                  <button
                    disabled={comparedProducts.length < 2}
                    onClick={() => setShowCompareModal(true)}
                    className="bg-[#F7941D] disabled:bg-gray-700 disabled:text-gray-400 text-white px-3.5 py-2 rounded-lg font-bold uppercase transition-transform active:scale-95 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer text-[10px]"
                    id="btn-compare-trigger-modal"
                  >
                    Compare Side-by-Side ➜
                  </button>
                </div>
              </div>
            )}

            {/* SIDE-BY-SIDE SIDE COMPARISON MATRIX MODAL */}
            {showCompareModal && (
              <div 
                className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto animate-fadeIn" 
                id="side-by-side-compare-modal-backdrop"
              >
                <div 
                  className="bg-white rounded-2xl max-w-6xl w-full p-6 shadow-2xl border border-gray-150 max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                  id="side-by-side-compare-modal-sheet"
                >
                  
                  {/* Modal Header */}
                  <div className="flex justify-between items-start border-b border-gray-150 pb-4">
                    <div>
                      <span className="text-[10px] font-bold text-[#004C97] tracking-wider uppercase">Matsapha Hardware SADC Certifications</span>
                      <h3 className="text-lg md:text-xl font-black text-gray-900 mt-0.5">Hardware & Aggregates Technical Comparison</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Review structural sizing, price adjustments, yard weight certifications, and on-site warranties below.</p>
                    </div>
                    <button 
                      onClick={() => setShowCompareModal(false)}
                      className="bg-gray-100 text-gray-600 hover:bg-gray-200 p-2 rounded-full font-black text-xs cursor-pointer"
                      id="close-compare-modal-btn"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Comparison Grid Table */}
                  <div className="overflow-x-auto mt-6 border border-gray-150 rounded-xl" id="compare-matrix-table">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-50 uppercase text-[9.5px] font-black text-gray-500 border-b border-gray-150">
                          <th className="p-4 w-48">Key Metrics</th>
                          {comparedProducts.map((p) => (
                            <th key={p.id} className="p-4 border-l border-gray-150 relative">
                              <div className="flex justify-between items-start gap-2">
                                <span className="bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider">{p.brand}</span>
                                <button
                                  onClick={() => handleToggleCompare(p)}
                                  className="text-red-600 hover:text-red-700 font-bold"
                                  title="Remove from Selection"
                                >
                                  Remove
                                </button>
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        
                        {/* 1. Imagery */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Production Visual</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100 text-center">
                              <div className="flex items-center justify-center h-24 p-2 bg-gray-50 rounded-lg">
                                <img src={p.image} alt={p.name} className="max-h-20 object-contain" referrerPolicy="no-referrer" />
                              </div>
                            </td>
                          ))}
                        </tr>

                        {/* 2. Product name */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Product Name</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100 font-bold text-gray-900 leading-snug">
                              {p.name}
                            </td>
                          ))}
                        </tr>

                        {/* 3. Category */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Category Type</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100 font-medium text-gray-700">
                              {p.category}
                            </td>
                          ))}
                        </tr>

                        {/* 4. Price & Discounts */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Store Pricing</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100">
                              <p className="font-mono text-xs font-extrabold text-gray-900">E{p.price}</p>
                              <p className="text-[9px] text-[#4CAF50] font-bold mt-0.5">Contractor Yield: E{applyContractorDiscount(p.price)}</p>
                              <span className="text-[8px] text-gray-400 block leading-tight mt-0.5">Includes standard 15% Eswatini VAT.</span>
                            </td>
                          ))}
                        </tr>

                        {/* 5. Rating */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Yard Rating</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100">
                              <div className="flex items-center gap-1.5">
                                <span className="bg-yellow-50 text-yellow-700 border border-yellow-200 px-1.5 py-0.5 rounded font-black text-[9px]">
                                  {(p.rating || 4.5).toFixed(1)} / 5.0
                                </span>
                                <span className="text-[10px] text-gray-500">({p.reviewsCount || 10} certified logs)</span>
                              </div>
                            </td>
                          ))}
                        </tr>

                        {/* 6. Availability */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Stock Availability</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100">
                              <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                                p.availability.toLowerCase().includes("in stock") ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-orange-50 text-orange-700 border border-orange-200'
                              }`}>
                                {p.availability}
                              </span>
                            </td>
                          ))}
                        </tr>

                        {/* 7. Key Specifications */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Technical Specifications</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100 font-medium">
                              {p.specifications && p.specifications.length > 0 ? (
                                <ul className="space-y-1 text-[11px] list-disc pl-4 text-gray-700">
                                  {p.specifications.slice(0, 5).map((spec, sidx) => (
                                    <li key={sidx}>
                                      <strong className="text-gray-900">{spec.key}:</strong> {spec.value}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <span className="text-gray-400 italic">SADC generic compliance standards apply.</span>
                              )}
                            </td>
                          ))}
                        </tr>

                        {/* 8. Outstanding Features */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">Key Structural Features</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100">
                              {p.features && p.features.length > 0 ? (
                                <div className="flex flex-wrap gap-1">
                                  {p.features.map((feature, fidx) => (
                                    <span key={fidx} className="bg-blue-50 text-[#004C97] text-[9.5px] px-1.5 py-0.5 rounded font-medium border border-blue-100 leading-tight">
                                      {feature}
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <span className="text-gray-400 italic">Standard industry application.</span>
                              )}
                            </td>
                          ))}
                        </tr>

                        {/* 9. Warranty & Services */}
                        <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                          <td className="p-4 font-bold text-gray-600 bg-gray-50/50">SADC Warranty Details</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-100 font-semibold text-gray-700">
                              {p.warranty || "12 Months Yard Defect Warranty"}
                            </td>
                          ))}
                        </tr>

                        {/* 10. Actions Footer */}
                        <tr className="bg-gray-50/50">
                          <td className="p-4 font-bold text-gray-600">Quick Actions</td>
                          {comparedProducts.map((p) => (
                            <td key={p.id} className="p-4 border-l border-gray-150">
                              <div className="flex flex-col gap-2">
                                <button
                                  onClick={() => {
                                    handleAddToQuote(p, 1);
                                    alert(`Sanibonani! ${p.name} added to quote request.`);
                                  }}
                                  className="w-full bg-[#004C97] hover:bg-[#003c78] text-white text-[10px] font-bold uppercase p-2 rounded-lg text-center transition-all cursor-pointer"
                                >
                                  + Add to Quote
                                </button>
                                <button
                                  onClick={() => setViewingProduct(p)}
                                  className="w-full bg-white hover:bg-gray-100 text-gray-700 text-[10px] font-bold p-2 border border-gray-200 rounded-lg text-center cursor-pointer"
                                >
                                  View Master Datasheet
                                </button>
                              </div>
                            </td>
                          ))}
                        </tr>

                      </tbody>
                    </table>
                  </div>

                  {/* Matrix Controls Footer */}
                  <div className="flex justify-end items-center gap-3 mt-6 border-t border-gray-150 pt-4">
                    <button
                      onClick={handleClearCompare}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-bold text-xs cursor-pointer"
                    >
                      Clear Comparison Selection
                    </button>
                    <button
                      onClick={() => setShowCompareModal(false)}
                      className="bg-[#004C97] hover:bg-[#003c78] text-white px-5 py-2 rounded-lg font-bold text-xs uppercase cursor-pointer"
                    >
                      Return to Store Catalogue
                    </button>
                  </div>

                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 3: VOLUME ESTIMATORS SCREEN */}
        {activeTab === "estimators" && (
          <div className="space-y-6 animate-fadeIn" id="estimators-view">
            <Calculators 
              onAddSpecialItems={handleAddCalculatedSpecialItems} 
              availableProducts={allProducts} 
            />
          </div>
        )}

        {/* TAB GALLERY: PROJECT INSPIRATION GALLERY */}
        {activeTab === "gallery" && (
          <div className="space-y-6 animate-fadeIn" id="gallery-view">
            <InspirationGallery 
              onAddSpecialItems={handleAddCalculatedSpecialItems}
              availableProducts={allProducts}
            />
          </div>
        )}

        {/* TAB 4: STORE SERVICES */}
        {activeTab === "services" && (
          <div className="space-y-12 animate-fadeIn text-xs" id="services-view">
            {/* Header Section */}
            <div className="bg-[#004C97] text-white p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-xl">
              <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-blue-400 opacity-20 rounded-full blur-3xl pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>
              <div className="relative z-10">
                <span className="text-[10px] md:text-xs uppercase font-extrabold text-[#F7941D] tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">Matsapha Yard Facilities</span>
                <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4 tracking-tight">Specialist Store Services</h2>
                <p className="text-sm md:text-base text-blue-100 max-w-2xl leading-relaxed">Let our expert hardware technicians guide your remodeling. From precise paint pigment mixing and key matching to heavy volume deliveries—we are structured to support your build.</p>
              </div>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="services-grid-pane">
              {[
                { title: "🎨 Precision Paint Mixing", desc: "Bring any fabric slice, digital swatch or old masonry sample. Our high sensitivity spectro-scanner maps color tones and blends standard pigments flawlessly in 10 minutes." },
                { title: "🔑 Swift Key Cutting", desc: "Lost your security keys? We inventory SADC cylinder blanks, mortice profiles, and padlocks keys cut securely using modern automated milling equipment in-yard." },
                { title: "🚚 Heavy & Fast Delivery", desc: "Our heavy-haul logistics division operates EC Code 14 vehicle suites fitted with truck-mounted loading cranes to coordinate heavy brick and cement deposits right to building perimeters." },
                { title: "📦 Bulk Orders", desc: "Need massive volumes of raw materials? Secure bulk rates for your structural needs. Perfect for community centers, warehouses, and municipal construction demands." },
                { title: "🤝 Trade Accounts", desc: "Open a dedicated B2B trade account with Matsapha Mega Mica. Enjoy 30-day extended payment cycles, dedicated agents, priority dispatch, and tiered volume discounts." },
                { title: "👷 Contractor Support", desc: "Undertaking large school, complex home, or agricultural setups? Submit project charts, drawings, or Bill of Quantities (BOQ) drafts for volume discounted pricing reserves." },
                { title: "📋 Project Quotations", desc: "Formalize your budgets. Our expert estimators convert your hand-drawn outlines or blueprints into line-by-line precise retail quotations within 24 hours." },
                { title: "💬 Product Advice", desc: "Unsure which waterproofing compound to select? Chat directly with seasoned department staff who know exact mixing ratios and environmental constraints." },
                { title: "🏗️ Building Consultations", desc: "Review structural integrity plans with specialized structural consultants. We advise on load-bearing block selection, roof pitching, and foundation mixes." },
                { title: "🔧 Tool Recommendations", desc: "Discuss with friendly trade team members about Bosch Impact Drill speeds, Makita Grinder safety guard placement, or JoJo booster valves layout options." },
                { title: "⭐ Special Orders", desc: "Need a specific, rare color code or imported fitting that isn't on our floor? We directly manage special manufacturer acquisitions to make sure your build doesn't halt." },
                { title: "🔍 Product Sourcing", desc: "Rare industrial components, specialized plumbing PVC sections, or specific solar setups aren't in active stock? Our desk will coordinate with top regional warehouses." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-gray-150 p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-lg transition-shadow group flex flex-col items-start relative cursor-default overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-500">
                    <span className="text-6xl">{item.title.split(' ')[0]}</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#004C97]/5 text-[#004C97] flex items-center justify-center font-black text-xl border border-[#004C97]/10 group-hover:bg-[#004C97] group-hover:text-white transition-colors">
                    {item.title.split(' ')[0]}
                  </div>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-[#004C97] transition-colors">{item.title.substring(item.title.indexOf(' ') + 1)}</h4>
                  <p className="text-gray-650 leading-relaxed font-sans text-[11px] md:text-xs relative z-10 flex-grow">{item.desc}</p>
                </div>
              ))}
            </div>
            
            {/* CTA Section */}
            <div className="bg-orange-50 border border-orange-100 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold text-orange-900 mb-2">Need a specialized service?</h3>
                <p className="text-orange-800 text-sm">Our in-store desk is open Monday to Saturday to assist you directly or via phone consultation.</p>
              </div>
              <button 
                onClick={() => {
                  setActiveTab("home");
                  setTimeout(() => {
                    const contactSection = document.getElementById("contact-form-section");
                    if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="whitespace-nowrap bg-[#F7941D] hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl uppercase tracking-wider transition-colors shadow-md shadow-orange-500/20"
              >
                Contact Store Desk
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: KNOWLEDGE CENTRE */}
        {activeTab === "diy" && (
          <KnowledgeCentre diyProjects={DIY_PROJECTS} />
        )}

        {/* TAB 6: CONTRACTOR PORTAL */}
        {activeTab === "contractor" && (
          <div className="animate-fadeIn" id="contractor-view">
            <ContractorPortal 
              onAddSpecialItems={handleAddCalculatedSpecialItems}
              availableProducts={allProducts}
              currentUser={currentUser}
              onSetCurrentUser={setCurrentUser}
              allQuotes={allQuotes}
              onRefreshQuotes={fetchQuotes}
              onAddToCart={handleAddToQuote}
            />
          </div>
        )}

        {/* TAB 7: QUOTATION WORKSPACE / CART SHOPPING */}
        {activeTab === "quote-cart" && (
          <div className="space-y-6 animate-fadeIn" id="quote-cart-view">
            
            <div className="border-b border-gray-150 pb-5 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <span className="text-[10px] tracking-wider uppercase font-bold text-[#004C97]">Digital Checkout System</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-900 mt-0.5">Cart & Trading Workspace</h2>
                <p className="text-xs text-gray-500 mt-0.5">Review items, switch between direct online purchasing and custom official quotation requests.</p>
              </div>
            </div>

            {/* Quote/Order Tracking Block */}
            <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl flex flex-col lg:flex-row gap-6 items-start lg:items-center">
              <div className="lg:w-1/3">
                <h4 className="font-extrabold text-[#004C97] text-sm flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5" /> 
                  Track Order & Quote Status
                </h4>
                <p className="text-xs text-gray-600 mt-1">Check approval or delivery dispatch status of previously configured requests.</p>
              </div>
              <form onSubmit={handleTrackQuote} className="lg:w-2/3 flex flex-col sm:flex-row gap-3 w-full">
                <input 
                  type="text" 
                  placeholder="Order or Ref ID (e.g. Q-1001)" 
                  required
                  value={trackQuoteId}
                  onChange={(e) => setTrackQuoteId(e.target.value)}
                  className="flex-grow bg-white border border-gray-200 p-2 text-xs rounded-lg uppercase"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required
                  value={trackEmail}
                  onChange={(e) => setTrackEmail(e.target.value)}
                  className="flex-grow bg-white border border-gray-200 p-2 text-xs rounded-lg"
                />
                <button type="submit" className="bg-[#004C97] hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase transition-colors shrink-0">
                  Check Status
                </button>
              </form>
            </div>

            {trackingError && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-bold">
                ❌ {trackingError}
              </div>
            )}

            {trackingResult && (
              <div className="p-5 bg-white border border-gray-200 shadow-sm rounded-xl space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 border-b border-l border-gray-100 bg-gray-50 rounded-bl-xl font-mono text-[10px] font-bold text-gray-500">
                  {trackingResult.id}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    trackingResult.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                    trackingResult.status === 'Approved' ? 'bg-blue-100 text-blue-800' :
                    trackingResult.status === 'Invoiced' ? 'bg-purple-100 text-purple-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    Status: {trackingResult.status}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">Submitted: {new Date(trackingResult.createdAt || "").toLocaleDateString()}</span>
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900">{trackingResult.customerName}</h4>
                  <p className="text-xs text-gray-500">{trackingResult.projectType}</p>
                </div>
                <div className="pt-2">
                  <p className="text-xs text-gray-700"><strong>Hardware Line Items:</strong> {trackingResult.items.length} total distinct types.</p>
                  <p className="text-xs font-mono font-bold text-[#004C97] mt-1">Estimated Total: E{trackingResult.totalPrice?.toFixed(2)}</p>
                </div>
              </div>
            )}

            {quoteItems.length === 0 ? (
              <div className="text-center py-12 space-y-3 bg-gray-50 p-6 rounded-2xl border border-gray-100" id="empty-cart-view">
                <p className="text-xs text-gray-400 italic">Your Cart & Workspace is currently empty.</p>
                <p className="text-xs text-gray-500 font-sans">Browse products, select builder materials, or use calculators to append items.</p>
                <button 
                  onClick={() => setActiveTab("catalogue")}
                  className="bg-[#004C97] text-white px-5 py-2 rounded text-xs font-bold uppercase cursor-pointer shadow hover:bg-blue-800"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Cart Items Table */}
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">
                    {checkoutMode === "quote" ? "Requested Line Items" : "Shopping Cart Items"}
                  </h4>
                  <div className="border border-gray-150 rounded-xl overflow-hidden divide-y divide-gray-100 bg-white">
                    {quoteItems.map((item) => (
                      <div key={item.product.id} className="p-4 flex justify-between items-center text-xs">
                        <div className="flex gap-3 items-center min-w-0">
                          <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-cover rounded shrink-0 border border-gray-50" />
                          <div className="min-w-0">
                            <strong className="text-gray-950 font-bold block truncate">{item.product.name}</strong>
                            <span className="text-[10.5px] text-gray-400 font-mono italic">
                              Brand: {item.product.brand} • Unit E{applyContractorDiscount(item.product.price)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                            <button 
                              onClick={() => {
                                if (item.qty > 1) {
                                  setQuoteItems(quoteItems.map(i => i.product.id === item.product.id ? { ...i, qty: i.qty - 1 } : i));
                                } else {
                                  handleRemoveQuoteItem(item.product.id);
                                }
                              }}
                              className="px-2 py-1 bg-gray-50 font-bold hover:bg-gray-100"
                            >
                              -
                            </button>
                            <span className="px-3 py-1 font-mono text-xs">{item.qty}</span>
                            <button 
                              onClick={() => setQuoteItems(quoteItems.map(i => i.product.id === item.product.id ? { ...i, qty: i.qty + 1 } : i))}
                              className="px-2 py-1 bg-gray-50 font-bold hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>

                          <span className="font-mono text-gray-905 font-semibold min-w-[70px] text-right">
                            E{(applyContractorDiscount(item.product.price) * item.qty).toFixed(2)}
                          </span>

                          <button 
                            onClick={() => handleRemoveQuoteItem(item.product.id)}
                            className="p-1 text-red-650 hover:bg-red-50 text-red-500 rounded transition"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 flex justify-between items-center text-xs font-bold text-[#004C97]">
                    <span>AGGREGATE ESTIMATED TOTALS:</span>
                    <span className="font-mono text-sm font-black">
                      E{quoteItems.reduce((acc, item) => acc + (applyContractorDiscount(item.product.price) * item.qty), 0).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Checkout / Quote Panel */}
                <div className="lg:col-span-5 space-y-6 text-xs">
                  
                  {/* Mode Switcher */}
                  <div className="flex bg-gray-100 p-1.5 rounded-xl">
                    <button 
                      onClick={() => setCheckoutMode("purchase")}
                      className={`flex-1 py-3 text-xs font-bold rounded-lg transition-colors tracking-wide ${checkoutMode === 'purchase' ? 'bg-white shadow-sm text-[#004C97]' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      🛒 Checkout Online
                    </button>
                    <button 
                      onClick={() => setCheckoutMode("quote")}
                      className={`flex-1 py-3 text-xs font-bold rounded-lg transition-colors tracking-wide ${checkoutMode === 'quote' ? 'bg-white shadow-sm text-[#004C97]' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      📋 Request Quote
                    </button>
                  </div>

                  {checkoutMode === "quote" ? (
                    <form onSubmit={handleSubmitQuoteRequest} className="space-y-4 bg-gray-50 p-5 rounded-2xl border border-gray-150 relative">
                      <h4 className="font-extrabold uppercase text-gray-400 text-[10px] tracking-widest pb-2 border-b border-gray-100/60 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" /> Builder & Contact Detail
                      </h4>

                      <div>
                        <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Your Full Name / Business *:</label>
                        <input 
                          type="text" required
                          className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                          placeholder="e.g. Sipho Mamba"
                          value={custName}
                          onChange={(e) => setCustName(e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Active Email Address *:</label>
                          <input 
                            type="email" required
                            className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                            placeholder="e.g. sipho.mamba@realnet.sz"
                            value={custEmail}
                            onChange={(e) => setCustEmail(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Phone Line / WhatsApp *:</label>
                          <input 
                            type="text" required
                            className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                            placeholder="e.g. +268 7632 1145"
                            value={custPhone}
                            onChange={(e) => setCustPhone(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Specific Renovation Undertaking:</label>
                        <select
                          className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg text-gray-650"
                          value={projType}
                          onChange={(e) => setProjType(e.target.value)}
                        >
                          <option value="Home Renovation">Home Renovation</option>
                          <option value="Water Security Setup">Water Security Setup</option>
                          <option value="Commercial Foundation">Commercial Foundation</option>
                          <option value="Landscape Patio Area">Landscape Patio Area</option>
                          <option value="Trade Plumbing Setup">Trade Plumbing Setup</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Extra SADC Site Specifications / Breakdowns:</label>
                        <textarea
                          className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg h-24 text-gray-650"
                          placeholder="Write concrete mix depth measurements, specific wire-mesh profiles or delivery site landmarks if you need drop off services..."
                          value={quoteNotes}
                          onChange={(e) => setQuoteNotes(e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pb-2">
                        <div>
                          <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Upload Plans (PDF/DWG):</label>
                          <input 
                            type="file" 
                            accept=".pdf,.dwg,.dxf"
                            className="w-full bg-white border border-gray-200 p-2 text-[10px] rounded-lg file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            onChange={(e) => setQuotePlanFile(e.target.files?.[0]?.name || null)}
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Upload BOQ (Excel):</label>
                          <input 
                            type="file" 
                            accept=".xls,.xlsx,.pdf,.csv"
                            className="w-full bg-white border border-gray-200 p-2 text-[10px] rounded-lg file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            onChange={(e) => setQuoteBoqFile(e.target.files?.[0]?.name || null)}
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Images (JPG/PNG):</label>
                          <input 
                            type="file" 
                            multiple
                            accept="image/png, image/jpeg, image/webp"
                            className="w-full bg-white border border-gray-200 p-2 text-[10px] rounded-lg file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            onChange={(e) => setImageFiles(Array.from(e.target.files || []).map((f: any) => f.name))}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gray-900 hover:bg-black text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                      >
                        Submit Quotation Data
                      </button>

                      {quoteSuccessMsg && (
                        <div className="p-3 bg-green-500/10 text-green-700 border border-green-200 text-center rounded font-sans leading-relaxed animate-pulse">
                          {quoteSuccessMsg}
                        </div>
                      )}
                    </form>
                  ) : (
                    <div className="space-y-5 bg-white p-6 rounded-2xl border border-gray-200 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 bg-blue-50 text-blue-700 font-bold text-[9px] uppercase tracking-widest rounded-bl-2xl">Beta Access</div>
                      
                      {/* Delivery Options */}
                      <section className="space-y-3">
                        <h4 className="font-extrabold uppercase text-gray-900 text-[11px] tracking-widest flex items-center gap-2">
                          <Truck className="w-4 h-4 text-[#004C97]" /> 1. Fulfillment Method
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div 
                            onClick={() => setDeliveryMethod("pickup")}
                            className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${deliveryMethod === 'pickup' ? 'border-[#004C97] bg-blue-50 text-[#004C97]' : 'border-gray-200 hover:bg-gray-50 text-gray-500'}`}
                          >
                            <Store className="w-6 h-6" />
                            <span className="font-bold text-[11px]">Store Pickup (Free)</span>
                          </div>
                          <div 
                            onClick={() => setDeliveryMethod("delivery")}
                            className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${deliveryMethod === 'delivery' ? 'border-[#004C97] bg-blue-50 text-[#004C97]' : 'border-gray-200 hover:bg-gray-50 text-gray-500'}`}
                          >
                            <Truck className="w-6 h-6" />
                            <span className="font-bold text-[11px]">Crane Delivery</span>
                          </div>
                        </div>

                        {deliveryMethod === "delivery" && (
                          <div className="animate-fadeIn mt-3">
                            <label className="block text-[10.5px] font-bold text-gray-700 mb-1">Site Delivery Address:</label>
                            <input 
                              type="text" 
                              className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-lg focus:ring-2 focus:ring-blue-100 outline-none"
                              placeholder="e.g. Plot 142, Kwaluseni Street, Matsapha"
                              value={shippingAddress}
                              onChange={(e) => setShippingAddress(e.target.value)}
                            />
                            <p className="text-[10px] text-gray-400 mt-1">Delivery surcharges calculated at actual dispatch based on tonne mass.</p>
                          </div>
                        )}
                      </section>

                      {/* Offers & Loyalty */}
                      <section className="space-y-3 border-t border-gray-100 pt-5">
                        <h4 className="font-extrabold uppercase text-gray-900 text-[11px] tracking-widest flex items-center gap-2">
                          <Gift className="w-4 h-4 text-[#F7941D]" /> 2. Offers & Loyalty
                        </h4>
                        <div className="space-y-3">
                          <label className="flex items-center gap-2 cursor-pointer p-3 border border-orange-100 bg-orange-50/30 rounded-xl">
                            <input type="checkbox" checked={useLoyaltyPoints} onChange={(e) => setUseLoyaltyPoints(e.target.checked)} className="rounded text-orange-500 w-4 h-4" />
                            <div>
                              <span className="font-bold text-gray-900 text-[11px]">Apply My Rewards Balance</span>
                              <p className="text-[10px] text-gray-500">You have <strong className="text-orange-600">E150.00</strong> available.</p>
                            </div>
                          </label>
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              placeholder="Coupon or Gift Card Code"
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value)}
                              className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg uppercase"
                            />
                            <button 
                              onClick={(e) => { e.preventDefault(); if(couponCode) setAppliedCoupon({code: couponCode, discount: 50}) }}
                              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-bold transition-colors"
                            >
                              Apply
                            </button>
                          </div>
                          {appliedCoupon && (
                            <div className="text-[10px] text-green-600 font-bold flex items-center gap-1">
                              <Check className="w-3 h-3" /> Coupon {appliedCoupon.code} applied (-E{appliedCoupon.discount})
                            </div>
                          )}
                        </div>
                      </section>

                      {/* Payment Method */}
                      <section className="space-y-3 border-t border-gray-100 pt-5">
                        <h4 className="font-extrabold uppercase text-gray-900 text-[11px] tracking-widest flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-purple-600" /> 3. Payment System
                        </h4>
                        <div className="space-y-2">
                          <label className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-purple-300 bg-purple-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                            <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="text-purple-600" />
                            <CreditCard className="w-5 h-5 text-gray-600" />
                            <span className="font-bold text-gray-900 text-xs">Credit / Debit Card</span>
                          </label>
                          <label className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'mobile' ? 'border-yellow-400 bg-yellow-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                            <input type="radio" name="payment" checked={paymentMethod === 'mobile'} onChange={() => setPaymentMethod('mobile')} className="text-yellow-600" />
                            <Banknote className="w-5 h-5 text-gray-600" />
                            <span className="font-bold text-gray-900 text-xs">Mobile Money (MTN / Eswatini Mobile)</span>
                          </label>
                          <label className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'eft' ? 'border-blue-300 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                            <input type="radio" name="payment" checked={paymentMethod === 'eft'} onChange={() => setPaymentMethod('eft')} className="text-blue-600" />
                            <Building className="w-5 h-5 text-gray-600" />
                            <span className="font-bold text-gray-900 text-xs">Bank Transfer (EFT)</span>
                          </label>
                        </div>
                      </section>

                      <div className="pt-4 mt-4 border-t border-gray-150">
                        <div className="flex justify-between items-center mb-1 text-gray-500 text-[11px]">
                          <span>Subtotal</span>
                          <span>E{quoteItems.reduce((acc, item) => acc + (applyContractorDiscount(item.product.price) * item.qty), 0).toFixed(2)}</span>
                        </div>
                        {useLoyaltyPoints && (
                          <div className="flex justify-between items-center mb-1 text-orange-600 text-[11px] font-bold">
                            <span>Rewards Used</span>
                            <span>-E150.00</span>
                          </div>
                        )}
                        {appliedCoupon && (
                          <div className="flex justify-between items-center mb-4 text-green-600 text-[11px] font-bold">
                            <span>Coupon ({appliedCoupon.code})</span>
                            <span>-E{appliedCoupon.discount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-center mb-6">
                          <span className="font-black text-gray-900 uppercase">Total to Pay</span>
                          <span className="font-black text-[#004C97] text-lg">
                            E{Math.max(0, quoteItems.reduce((acc, item) => acc + (applyContractorDiscount(item.product.price) * item.qty), 0) - (useLoyaltyPoints ? 150 : 0) - (appliedCoupon ? appliedCoupon.discount : 0)).toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            setPurchaseSuccessMsg("Payment module disabled in this environment. Your cart is preserved safely.");
                            setTimeout(() => setPurchaseSuccessMsg(""), 5000);
                          }}
                          className="w-full bg-[#004C97] hover:bg-[#003c78] text-white py-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-lg flex justify-center items-center gap-2"
                        >
                          Confirm & Pay Now
                        </button>
                        
                        <p className="text-center text-[10px] text-gray-400 mt-3 flex items-center justify-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Secure Encrypted SADC Checkout
                        </p>
                      </div>

                      {purchaseSuccessMsg && (
                        <div className="mt-4 p-3 bg-blue-50 text-blue-700 border border-blue-200 text-[11px] text-center rounded-lg font-bold flex items-center justify-center gap-2 animate-bounce">
                          <AlertCircle className="w-4 h-4" /> {purchaseSuccessMsg}
                        </div>
                      )}

                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        )}

        {/* TAB 8: SAVED WISHLIST PANEL */}
        {activeTab === "wishlist" && (
          <div className="space-y-6 animate-fadeIn text-xs" id="wishlist-view">
            <div className="border-b border-gray-150 pb-5">
              <span className="text-[10px] tracking-wider uppercase font-bold text-[#004C97]">Your saved items</span>
              <h2 className="text-xl md:text-2xl font-black text-gray-900 mt-0.5">My Hardware Wishlist</h2>
              <p className="text-xs text-gray-500 mt-0.5">Keep track of top products and add them dynamically to your Online Quotation requests.</p>
            </div>

            {wishlist.length === 0 ? (
              <p className="text-gray-400 italic py-10">Your Saved Wishlist is empty. Browse product list cards to save bookmarks.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6" id="wishlist-grid">
                {wishlist.map((p) => (
                  <div key={p.id} className="bg-white p-4 rounded-xl border border-gray-150 flex flex-col justify-between shadow-xs relative">
                    <button 
                      onClick={() => handleToggleWishlist(p)}
                      className="absolute top-2.5 right-2.5 p-1 text-red-500 hover:bg-red-50 rounded"
                    >
                      Remove
                    </button>
                    
                    <div className="p-2 flex items-center justify-center cursor-pointer" onClick={() => setViewingProduct(p)}>
                      <img src={p.image} alt={p.name} className="h-28 object-contain" />
                    </div>

                    <div className="space-y-2 mt-2">
                      <strong className="text-gray-900 block font-bold truncate">{p.name}</strong>
                      <p className="font-mono text-[#004C97] font-semibold">E{p.price}</p>
                      
                      <div className="flex gap-1.5 pt-1 border-t border-gray-50">
                        <button 
                          onClick={() => { handleAddToQuote(p, 1); handleToggleWishlist(p); }}
                          className="flex-1 bg-[#004C97] text-white py-1.5 rounded text-[10px] font-bold uppercase cursor-pointer"
                        >
                          Move to Quote
                        </button>
                        <button 
                          onClick={() => setViewingProduct(p)}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 rounded text-[10px]"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 9: CAREERS & ABOUT COMPANY */}
        {activeTab === "careers" && (
          <div className="space-y-10 animate-fadeIn" id="careers-about-view">
            {/* Elegant Top Segment Navigation Toggler */}
            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-150 pb-5 gap-4">
              <div className="text-left space-y-1">
                <h2 className="text-xl md:text-2xl font-black text-gray-955 uppercase tracking-tight">
                  {careersSubTab === "about" 
                    ? "About Matsapha Mega Mica" 
                    : careersSubTab === "info"
                    ? "Store Profile & Layout Blueprint"
                    : "Careers & Opportunities"
                  }
                </h2>
                <p className="text-xs text-gray-400 font-sans">
                  {careersSubTab === "about" 
                    ? "Our legacy, mission, values, community outreach, and executive management team in Eswatini." 
                    : careersSubTab === "info" 
                    ? "Look up managers, detailed aisle coordinates, brand guarantees, accessibility features, and floor plans."
                    : "Join our team at Shop B1. Submit applications for active vacancies, paid internships, and graduate programs."
                  }
                </p>
              </div>

              <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200 shadow-inner w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setCareersSubTab("about")}
                  className={`flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl font-extrabold uppercase text-xs tracking-wider transition-all cursor-pointer ${careersSubTab === "about" ? "bg-[#004C97] text-white shadow-sm" : "text-gray-550 hover:text-gray-900"}`}
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => setCareersSubTab("info")}
                  className={`flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl font-extrabold uppercase text-xs tracking-wider transition-all cursor-pointer ${careersSubTab === "info" ? "bg-[#004C97] text-white shadow-sm" : "text-gray-550 hover:text-gray-900"}`}
                >
                  Store Info
                </button>
                <button
                  type="button"
                  onClick={() => setCareersSubTab("vacancies")}
                  className={`flex-1 sm:flex-none text-center px-4 py-2.5 rounded-xl font-extrabold uppercase text-xs tracking-wider transition-all cursor-pointer ${careersSubTab === "vacancies" ? "bg-[#004C97] text-white shadow-sm" : "text-gray-550 hover:text-gray-900"}`}
                >
                  Careers
                </button>
              </div>
            </div>

            {careersSubTab === "about" ? (
              <AboutUsView 
                onExploreProducts={() => setActiveTab("products")} 
                onExploreCareers={() => setCareersSubTab("vacancies")}
              />
            ) : careersSubTab === "info" ? (
              <StoreInfoView />
            ) : (
              <CareersView 
                vacancies={VACANCIES}
                onSubmitApplication={handleCareersViewSubmit}
                isSubmitting={isSubmittingCareer}
                successMessage={applySuccessMsg}
              />
            )}

            {/* STORE LOCATOR DETAILS MAP */}
            <div className="border-t border-gray-100 pt-8" id="map-locator">
              <div className="bg-gray-50 border border-gray-150 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                
                <div className="md:col-span-5 space-y-3 font-normal">
                  <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider">Matsapha Location</span>
                  <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Physical Store & Yard Directions</h4>
                  <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">
                    <strong>Address:</strong> Shop B1, Matsapha Lifestyle Centre, Plot 186, Corner Ludvonga Lomawa Street, Matsapha, Kingdom of Eswatini.
                  </p>
                  <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">
                    <strong>Directions:</strong> Positioned directly across Mahhala Retail Hub. Access the spacious, wide service aggregate yard via Ludvonga Street.
                  </p>
                  <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">
                    <strong>Facilities:</strong> Dedicated flatbed tractor cement coordinates loading bays, accessible parking, wheelchair entries.
                  </p>
                </div>

                {/* Simulated Google Map component */}
                <div className="md:col-span-7 bg-[#E8ECEF] rounded-xl border border-gray-250 p-6 flex flex-col justify-between items-center text-center relative pointer-events-none min-h-[180px]">
                  <div className="absolute inset-0 bg-blue-100/15" />
                  <div className="z-10 space-y-1 mt-auto">
                    <span className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-bold font-mono text-sm mx-auto shadow-md animate-bounce">📍</span>
                    <strong className="text-[#004C97] text-xs font-black block pt-1">MATSAPHA MEGA MICA PHYSICAL PLOT</strong>
                    <span className="text-[10px] text-gray-500 block">Ludvonga Lomawa Street, Matsapha Lifestyle Centre, Eswatini</span>
                  </div>
                  <div className="mt-auto text-[9px] text-gray-400 font-mono z-10 w-full text-right">Interactive SADC GIS System coordinates</div>
                </div>

              </div>
            </div>

            {/* RAPID CONTACT FORM */}
            <div className="border-t border-gray-100 pt-8" id="contact-form-section">
              <div className="max-w-xl mx-auto space-y-5 bg-white p-6 border border-gray-150 rounded-2xl shadow-sm">
                <div className="text-center">
                  <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider">Support coordinates</span>
                  <h3 className="text-lg font-bold text-gray-900">Shoot a Direct Store Message</h3>
                </div>

                <form onSubmit={handleSubmitInquiry} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-650 mb-1">Full Name *:</label>
                      <input 
                        type="text" required
                        className="w-full bg-gray-50 border border-gray-200 p-2 text-xs rounded"
                        placeholder="e.g. Musa Zwane"
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-650 mb-1">Email Address *:</label>
                      <input 
                        type="email" required
                        className="w-full bg-gray-50 border border-gray-200 p-2 text-xs rounded"
                        placeholder="e.g. musa@construction.sz"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-650 mb-1">Phone Line / WhatsApp:</label>
                      <input 
                        type="text"
                        className="w-full bg-gray-50 border border-gray-200 p-2 text-xs rounded"
                        placeholder="e.g. +268 7611 2233"
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-650 mb-1">Subject Matter:</label>
                      <select
                        className="w-full bg-gray-50 border border-gray-200 p-2 text-xs rounded text-gray-650"
                        value={inqSubject}
                        onChange={(e) => setInqSubject(e.target.value)}
                      >
                        <option value="General Hardware Request">General Hardware Request</option>
                        <option value="Bulk Steel Reinforcing Bar Supply">Bulk Steel Reinforcing Bar Supply</option>
                        <option value="Aggregates Sand Delivery Sizer">Aggregates Sand Delivery Sizer</option>
                        <option value="Complaint / Team appraisal">Complaint / Team appraisal</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-650 mb-1">Message Body *:</label>
                    <textarea required
                      className="w-full bg-gray-50 border border-gray-200 p-2 text-xs rounded h-24 text-gray-650"
                      placeholder="Detail your reinforcing bar sizes, custom plumbing pipe connections or aggregates load details..."
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#004C97] hover:bg-[#003c78] text-white py-2.5 rounded text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Send Query
                  </button>

                  {inqSuccessMsg && (
                    <div className="p-2.5 bg-green-500/10 text-green-700 text-center rounded border border-green-200 font-bold">
                      {inqSuccessMsg}
                    </div>
                  )}
                </form>
              </div>
            </div>

          </div>
        )}

        {/* TAB 9.5: CONTACT PAGE */}
        {activeTab === "contact" && (
          <div className="space-y-12 animate-fadeIn" id="contact-tab-view">
            <ContactView 
              onSubmitInquiry={handleContactViewSubmit}
              isSubmitting={isSubmittingContact}
              successMessage={inqSuccessMsg}
            />
          </div>
        )}

        {/* TAB 10: STAFF PORTAL / ADMIN PANEL */}
        {activeTab === "admin" && (
          <div className="animate-fadeIn" id="admin-view">
            <AdminDashboard 
              products={allProducts}
              onRefreshProducts={fetchProducts}
              quotes={allQuotes}
              onRefreshQuotes={fetchQuotes}
              inquiries={allInquiries}
              onRefreshInquiries={fetchInquiries}
              careers={allCareers}
              onRefreshCareers={fetchCareers}
            />
          </div>
        )}

        {/* TAB 11: CUSTOMER PORTAL */}
        {activeTab === "account" && (
          <div className="animate-fadeIn" id="account-view">
            <CustomerPortal 
              onAddSpecialItems={handleAddCalculatedSpecialItems}
              availableProducts={allProducts}
              activeWishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToQuote}
              currentUser={currentUser}
              onSetCurrentUser={setCurrentUser}
              onSyncWishlist={handleSyncWishlist}
            />
          </div>
        )}

      </main>

      {/* FOOTER COORDS */}
      <Footer />

      {/* FLOAT AI SYSTEM HELPER */}
      <AIHelper onAddSpecialItems={handleAddCalculatedSpecialItems} />

      {/* DYNAMIC SELECTION DETAILS MODAL */}
      {viewingProduct && (
        <ProductDetailModal 
          product={viewingProduct}
          onClose={() => setViewingProduct(null)}
          onAddToQuote={handleAddToQuote}
          onAddToWishlist={handleToggleWishlist}
          wishlisted={wishlist.some(w => w.id === viewingProduct.id)}
          onViewProduct={(p) => setViewingProduct(p)}
          allProducts={allProducts}
        />
      )}

      {/* DYNAMIC BRAND PROFILE MODAL */}
      {selectedBrandProfile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 z-50 overflow-y-auto" id="brand-backdrop">
          <div className="bg-white rounded-3xl w-full max-w-5xl min-h-[80vh] flex flex-col shadow-2xl relative animate-scaleIn overflow-hidden">
            <button 
              onClick={() => setSelectedBrandProfile(null)}
              className="absolute right-6 top-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full z-10 transition-colors"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>

            {/* Header Section */}
            <div className="bg-gray-50 p-8 md:p-12 border-b border-gray-150 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-shrink-0 w-48 h-48 flex items-center justify-center">
                  <img src={selectedBrandProfile.logo} alt={selectedBrandProfile.name} className="w-full h-full object-contain" />
                </div>
                <div className="text-center md:text-left pt-2 flex-grow">
                  <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">{selectedBrandProfile.name}</h2>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                    <MapPin className="w-3.5 h-3.5" />
                    Origin: {selectedBrandProfile.country}
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">{selectedBrandProfile.overview}</p>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 md:p-12 flex-grow overflow-y-auto bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                
                {/* Main Column */}
                <div className="lg:col-span-2 space-y-10">
                  <section>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Bookmark className="w-5 h-5 text-[#004C97]" />
                      Brand Legacy & History
                    </h3>
                    <p className="text-gray-650 leading-relaxed text-base">{selectedBrandProfile.history}</p>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Star className="w-5 h-5 text-[#F7941D]" />
                      Popular Products & Categories
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedBrandProfile.popularProducts.map((prod, pIdx) => (
                        <span key={pIdx} className="bg-orange-50 text-orange-700 border border-orange-100 px-4 py-2 rounded-xl text-sm font-semibold">
                          {prod}
                        </span>
                      ))}
                    </div>
                  </section>

                  {/* Videos & News */}
                  {(selectedBrandProfile.videoUrls || selectedBrandProfile.news) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {selectedBrandProfile.videoUrls && selectedBrandProfile.videoUrls.length > 0 && (
                        <section>
                          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <PlayCircle className="w-5 h-5 text-red-500" />
                            Brand Media
                          </h3>
                          <div className="space-y-4">
                            {selectedBrandProfile.videoUrls.map((vid, vIdx) => (
                              <div key={vIdx} className="rounded-2xl overflow-hidden shadow-sm border border-gray-150 aspect-video relative group bg-gray-100">
                                {vid.url.includes("youtube") ? (
                                  <iframe className="w-full h-full" src={vid.url} title={vid.title} allowFullScreen></iframe>
                                ) : (
                                  <div className="absolute inset-0 flex items-center justify-center flex-col p-4 text-center">
                                    <PlayCircle className="w-10 h-10 text-gray-400 mb-2" />
                                    <span className="text-sm font-semibold text-gray-700">{vid.title}</span>
                                    <span className="text-xs text-gray-400">Media preview unavailable</span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {selectedBrandProfile.news && selectedBrandProfile.news.length > 0 && (
                        <section>
                          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Newspaper className="w-5 h-5 text-blue-500" />
                            Latest News
                          </h3>
                          <div className="space-y-3">
                            {selectedBrandProfile.news.map((item, nIdx) => (
                              <div key={nIdx} className="p-4 rounded-xl border border-gray-150 bg-gray-50 flex flex-col gap-1">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{item.date}</span>
                                <h4 className="font-bold text-gray-900 leading-tight">{item.title}</h4>
                                <p className="text-sm text-gray-600 line-clamp-2">{item.summary}</p>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}
                    </div>
                  )}

                </div>

                {/* Sidebar Column */}
                <div className="space-y-8">
                  <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                    <h3 className="text-sm uppercase font-black text-green-800 tracking-wider mb-2 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      Warranty Information
                    </h3>
                    <p className="text-green-900 font-medium text-sm leading-relaxed">{selectedBrandProfile.warrantyInfo}</p>
                  </div>

                  {selectedBrandProfile.downloads && selectedBrandProfile.downloads.length > 0 && (
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-150">
                      <h3 className="text-sm uppercase font-black text-gray-800 tracking-wider mb-4 flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Downloads & Catalogues
                      </h3>
                      <div className="space-y-3">
                        {selectedBrandProfile.downloads.map((doc, dIdx) => (
                          <a key={dIdx} href={doc.url} className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl hover:border-[#004C97] hover:shadow-sm transition group">
                            <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-[#004C97] transition-colors">
                              <FileText className="w-4 h-4 text-[#004C97] group-hover:text-white" />
                            </div>
                            <span className="text-sm font-semibold text-gray-700 group-hover:text-[#004C97] transition-colors">{doc.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setSelectedBrand(selectedBrandProfile.name);
                        setSelectedBrandProfile(null);
                        setActiveTab("catalogue");
                      }}
                      className="w-full bg-[#004C97] hover:bg-blue-800 text-white py-4 px-6 rounded-2xl font-black uppercase text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 transition-all hover:scale-[1.02]"
                    >
                      <Search className="w-4 h-4" />
                      Browse {selectedBrandProfile.name} Products
                    </button>
                    <p className="text-xs text-center text-gray-400 mt-3 font-medium">View our full stock inventory directly from {selectedBrandProfile.name}.</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}

// Compact Close Icon element
const X = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
