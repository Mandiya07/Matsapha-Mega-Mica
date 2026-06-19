import React, { useState } from "react";
import { 
  Building2, Map, LayoutGrid, Award, Clock, Compass, Accessibility, ShieldCheck, 
  Car, Info, ArrowUpRight, HelpCircle, Phone, Calendar, Coffee, MapPin, 
  Check, CheckCircle2, AlertTriangle, Eye, ChevronRight, Zap, RefreshCw
} from "lucide-react";

interface Department {
  id: string;
  name: string;
  code: string;
  manager: string;
  aisles: string;
  desc: string;
  popularItems: string[];
}

const DEPARTMENTS: Department[] = [
  {
    id: "structural-bulk",
    name: "Structural Timber & Bulk Aggregates",
    code: "YARD-A",
    manager: "Sanele Shongwe",
    aisles: "Aisles A1 - A8 & Aggregate Covered Yard",
    desc: "SANS-certified structural framing pine, concrete reinforcing steel rerods, lintels, and open gravel sands.",
    popularItems: ["Afrisam SupaSet High-Stress Cement", "114x38 Treated Structural Timber SANS", "Y12 Ribbed Grade 250 Steel Rebars", "Bulk River Sand Quad-Axle Loads"]
  },
  {
    id: "paint-lab",
    name: "Computerized Paint Lab & Chemical Coatings",
    code: "COAT-B",
    manager: "Nolwazi Simelane",
    aisles: "Aisles B1 - B4 & Swatch Match Station",
    desc: "State-of-the-art spectrophotometer matching underpainting seals, weather protection coats, and custom acrylic mixes.",
    popularItems: ["Plascon Wall & All Weatherproof White", "Dulux Woodgard Timber Preserver Coat", "Mica Premium High-Gloss Acrylic Formulas", "Sika Water-Block Foundation Sealer"]
  },
  {
    id: "plumbing-drainage",
    name: "Hydraulics, Plumbing & Fluid Systems",
    code: "PIPE-C",
    manager: "Mfanukhona Gamedze",
    aisles: "Aisles C1 - C6 & Outer Fitting Rack",
    desc: "High-pressure class-16 PVC conductors, HDPE irrigation spigots, municipal booster pumps, and valve setups.",
    popularItems: ["JoJo 5000L Vertical Water Storage Tank", "Lebo Class-16 High-Pressure PVC Pipes", "Pedrollo 1HP Deep Borehole Submersible", "Kwikot SANS 150L Electric Geyser Core"]
  },
  {
    id: "electrical-lighting",
    name: "Heavy Electrical, Switchgear & Solar Node",
    code: "ELEC-D",
    manager: "Zama Dlamini",
    aisles: "Aisles D1 - D5 & Battery Security Case",
    desc: "SANS-certified SADC municipal distribution boards, armored copper conduits, off-grid storage lithium stacks, and inverters.",
    popularItems: ["Gentech 6.5kVA Silent Diesel Generator", "MEC 400W Monocrystalline PV Panels", "SANS Armored 3-Core Underground Cable 16mm", "Crabtree Classic Single-Pole Switch Hubs"]
  },
  {
    id: "hand-power-tools",
    name: "Professional Power Tools & Fasteners",
    code: "TOOL-E",
    manager: "Bheki Mamba",
    aisles: "Aisles E1 - E10 & Precision Locker",
    desc: "Industrial-grade rotary masonry hammers, torque angles grinders, pneumatic nailers, and SANS zinc-plated hardware fasteners.",
    popularItems: ["Makita LXT Brushless Cordless Drill Combos", "Bosch Professional Angle Grinder 2200W", "Fischer Nylon Frame Anchor Sockets", "Stanley Heavy FatMax Tape Measuring Blocks"]
  }
];

const STATIONS = [
  { id: "yard", name: "Aggregate & Timber Yard", x: "85%", y: "45%", desc: "Forklift priority aggregate docks and structural columns." },
  { id: "showroom", name: "Main Hardware Showroom", x: "42%", y: "38%", desc: "Tool aisles, electrical consoles, and checkout desks." },
  { id: "paint", name: "Spectrometer Paint Laboratory", x: "28%", y: "78%", desc: "Custom computer mixing terminals and bases." },
  { id: "plumbing", name: "Hydraulics & Water Tank Yard", x: "72%", y: "15%", desc: "Bulk JoJo storage reserves and high-pressure hose racks." },
  { id: "trade-estimating", name: "Contractor Estimation Desk", x: "15%", y: "20%", desc: "BOQ blueprint analysis computers and trade invoicing." }
];

const BRANDS = [
  { name: "Makita", focus: "Cordless Rotary Hammers & Grinders", guarantee: "12-Month SADC Commercial Warranty" },
  { name: "Bosch", focus: "Industrial Angle Grinders & SDS Bits", guarantee: "Registered SADC Service Backup" },
  { name: "Plascon", focus: "Premium UV-Resistant Exterior Coatings", guarantee: "7-Year Anti-Weather Guarantee" },
  { name: "Afrisam", focus: "Rapid-Hardening Infrastructure Cement", guarantee: "SANS 50197-1 Building Compliant" },
  { name: "JoJo Tanks", focus: "Liquid Storage & UV-Stabilized Reservoirs", guarantee: "10-Year Anti-Cracking Underwrite" },
  { name: "Sika", focus: "Masonry Waterproofing & Epoxy Seals", guarantee: "Certified Heavy Engineering Seal" }
];

const HOLIDAY_HOURS = [
  { date: "April 19", holiday: "King's Birthday", hours: "09:00 - 14:00", status: "Open (Holiday Hours)" },
  { date: "April 25", holiday: "National Flag Day", hours: "09:00 - 14:00", status: "Open (Holiday Hours)" },
  { date: "July 22", holiday: "Father's Birthday / Anniversary", hours: "09:00 - 14:00", status: "Open (Holiday Hours)" },
  { date: "August / Sept", holiday: "Umhlanga Reed Dance (Varies)", hours: "09:00 - 13:00", status: "Open (Reduced Staff)" },
  { date: "September 6", holiday: "Somhlolo Independence Day", hours: "09:00 - 14:00", status: "Open (Holiday Hours)" },
  { date: "Dec / Jan", holiday: "Incwala Sacred Ceremony (Varies)", hours: "CLOSED", status: "Fully Closed" },
  { date: "December 25", holiday: "Christmas Day", hours: "CLOSED", status: "Fully Closed" },
  { date: "December 26", holiday: "Boxing Day", hours: "09:00 - 13:00", status: "Open (Reduced Staff)" },
  { date: "January 1", holiday: "New Year's Day", hours: "CLOSED", status: "Fully Closed" }
];

export default function StoreInfoView() {
  // Interactive Floor Plan Selection
  const [activeLayoutZone, setActiveLayoutZone] = useState<string>("showroom");
  const [hoveredAisle, setHoveredAisle] = useState<string | null>(null);

  // Search filter for departments or products
  const [deptSearch, setDeptSearch] = useState("");

  const filteredDepts = DEPARTMENTS.filter(d => 
    d.name.toLowerCase().includes(deptSearch.toLowerCase()) ||
    d.desc.toLowerCase().includes(deptSearch.toLowerCase()) ||
    d.popularItems.some(item => item.toLowerCase().includes(deptSearch.toLowerCase()))
  );

  return (
    <div className="space-y-12 animate-fadeIn text-xs lg:text-sm text-left" id="store-info-viewport">
      
      {/* HEADER SECTION */}
      <div className="bg-[#004C97] text-white p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-xs">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400 opacity-20 rounded-full translate-x-12 -translate-y-12 pointer-events-none" />
        <div className="space-y-2 relative z-10 text-left">
          <span className="bg-[#F7941D] text-white text-[9.5px] font-black uppercase tracking-widest px-2 py-0.5 rounded font-mono">
            OPERATED INSIDE ESWATINI
          </span>
          <h2 className="text-xl md:text-3xl font-black text-white leading-none">
            Store Profile & SADC Yard Logistics
          </h2>
          <p className="text-xs text-blue-100 max-w-2xl font-sans mt-2">
            Matsapha Mega Mica at Shop B1 houses fully computerized paint formulating systems, custom aggregate loaders, bulk timber reserves, and specialized constructor estimation terminals. Tour our layout spaces before checking in.
          </p>
        </div>
      </div>

      {/* CORE TIMING & ADJACENT NAVIGATION GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="timing-landmarks-grid">
        
        {/* Left Column: Hours of Operation & Nearby Landmarks */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* TRADING HOURS */}
          <div className="bg-white border border-gray-150 p-6 rounded-2xl space-y-4 shadow-xs" id="store-hours-card">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3 text-left">
              <Clock className="w-5 h-5 text-[#004C97]" />
              <div>
                <h4 className="font-extrabold text-gray-950 text-xs uppercase font-mono leading-none">Trading & Logistics Schedule</h4>
                <p className="text-[10px] text-gray-400 font-sans mt-0.5">Reliable dispatch cycles operating 7 days a week.</p>
              </div>
            </div>

            <div className="space-y-2 font-sans text-xs text-gray-750">
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="font-semibold">Monday to Friday:</span>
                <span className="font-mono font-bold text-gray-900 bg-slate-50 px-2.5 py-0.5 rounded border border-gray-100">08:00 - 17:00</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="font-semibold">Saturdays (Peak Yard Loading):</span>
                <span className="font-mono font-bold text-gray-900 bg-slate-50 px-2.5 py-0.5 rounded border border-gray-100">08:00 - 17:00</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="font-semibold">Sundays & Logistics Recess:</span>
                <span className="font-mono font-bold text-gray-900 bg-slate-50 px-2.5 py-0.5 rounded border border-gray-100">09:00 - 13:00</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-start gap-2.5 text-left">
              <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-[10.5px] text-emerald-900 leading-tight">Instant Yard Operations Update</h5>
                <p className="text-[10px] text-gray-650 leading-normal font-sans">
                  Forklift bulk aggregation loaders start warming up at 07:45 daily, allowing pre-ordered trade vehicles to hitch timber or cements before high-passenger hours.
                </p>
              </div>
            </div>
          </div>

          {/* ESWATINI HOLIDAY HOURS EXPANSION */}
          <div className="bg-slate-50 border border-gray-150 p-6 rounded-2xl space-y-4 text-left" id="holiday-hours-card">
            <div>
              <span className="text-[9.5px] text-[#F7941D] font-extrabold uppercase font-mono tracking-wider">SADC Compliance Calendar</span>
              <h4 className="font-extrabold text-gray-950 text-xs uppercase mt-0.5">National & Sacred Holiday Hours (2026)</h4>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5">We remain selectively available for general site plumbing emergency stocks during public calendars.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1" id="holidays-grid">
              {HOLIDAY_HOURS.map((h, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 flex flex-col justify-between text-left space-y-1">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-[11px] text-gray-900 uppercase truncate max-w-[130px]">{h.holiday}</span>
                    <span className="font-mono text-[9px] text-gray-400 font-bold">{h.date}</span>
                  </div>
                  <div className="flex justify-between items-center pt-1 border-t border-gray-50 text-[10px]">
                    <span className="font-mono font-bold text-[#004C97]">{h.hours}</span>
                    <span className={`font-semibold shrink-0 uppercase text-[8.5px] font-mono px-1.5 py-0.5 rounded ${h.status === "Closed" || h.status === "Fully Closed" ? "bg-red-50 text-red-600 border border-red-100" : "bg-green-50 text-green-700 border border-green-100"}`}>
                      {h.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NEARBY LANDMARKS & GEOGRAPHY */}
          <div className="bg-white border border-gray-150 p-6 rounded-2xl space-y-4 shadow-xs text-left" id="nearby-landmarks-card">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <MapPin className="w-5 h-5 text-[#004C97]" />
              <div>
                <h4 className="font-extrabold text-gray-950 text-xs uppercase font-mono leading-none">Adjacent SADC Node Landmarks</h4>
                <p className="text-[10px] text-gray-450 font-sans mt-0.5">Ensure your freight coordinates sync with these key points.</p>
              </div>
            </div>

            <div className="space-y-3 font-sans text-xs">
              
              <div className="flex gap-3 leading-relaxed items-start">
                <span className="bg-gray-100 p-1.5 rounded-lg text-gray-600 font-mono font-bold shrink-0">01</span>
                <div>
                  <h5 className="font-bold text-gray-900 text-[11px] uppercase">Matsapha Lifestyle Centre Anchor Plot</h5>
                  <p className="text-[10.5px] text-gray-500 font-sans leading-normal">
                    We occupy **Shop B1** directly adjacent to the main shopping corridors. Our building features massive, eye-safe navy-blue visual signage block towers.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 leading-relaxed items-start border-t border-gray-100 pt-3">
                <span className="bg-gray-100 p-1.5 rounded-lg text-gray-600 font-mono font-bold shrink-0">02</span>
                <div>
                  <h5 className="font-bold text-gray-900 text-[11px] uppercase">Eswatini Water Services Corporation (EWSC)</h5>
                  <p className="text-[10.5px] text-gray-500 font-sans leading-normal">
                    We sit directly behind their customer payments complex, providing a perfect cross-reference for heavy transit vehicles turning off Ludvonga Street.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 leading-relaxed items-start border-t border-gray-100 pt-3">
                <span className="bg-gray-100 p-1.5 rounded-lg text-gray-600 font-mono font-bold shrink-0">03</span>
                <div>
                  <h5 className="font-bold text-gray-900 text-[11px] uppercase">Mahhala Complex Across Highway</h5>
                  <p className="text-[10.5px] text-gray-500 font-sans leading-normal">
                    The primary regional shopping coordinates are located less than 200m away across the MR3 Highway, connected securely via the main roundabout interchange.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Interactive Floor Plan Inspector */}
        <div className="lg:col-span-6 bg-white border border-gray-250 rounded-2xl p-6 space-y-6 flex flex-col justify-between" id="interactive-layout-inspector">
          
          <div className="text-left space-y-1">
            <span className="text-[9.5px] text-[#004C97] font-extrabold uppercase font-mono tracking-widest">GIS LAYOUT BLUEPRINT</span>
            <h4 className="font-black text-gray-950 text-xs uppercase tracking-tight">Interactive Store Layout & Floor Plan</h4>
            <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
              Click or hover over any designated functional quadrant inside Shop B1 to inspect available aggregates, plumbing racks, paint mixers, or service departments before visiting.
            </p>
          </div>

          {/* SIMULATED MAP CANVAS DESIGN representing a blueprints schematic */}
          <div className="relative h-64 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between overflow-hidden" id="blueprint-display">
            
            {/* GRID GRAPHIC MASK */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.2)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(18,24,38,0.2)_1px,_transparent_1px)] bg-[size:16px_16px] opacity-30 pointer-events-none" />
            
            {/* STORE SECTIONS RENDERED SCHEMATIC */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-80" xmlns="http://www.w3.org/2000/svg">
              {/* Warehouse outline */}
              <rect x="20" y="20" width="360" height="190" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="3 3By" />
              
              {/* Showroom boundaries */}
              <rect x="30" y="30" width="160" height="110" fill="#020617" stroke="#1E293B" strokeWidth="1" />
              {/* Outer Yards */}
              <rect x="200" y="30" width="160" height="110" fill="#020617" stroke="#F7941D" strokeWidth="1" strokeOpacity="0.4" />
              <line x1="200" y1="30" x2="200" y2="140" stroke="#334155" strokeWidth="2" />
            </svg>

            {/* INTERACTIVE FLOATING BUTTON MARKERS representing active locations */}
            {STATIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveLayoutZone(st.id)}
                className={`absolute z-10 p-1 rounded-lg transition-all ${activeLayoutZone === st.id ? "scale-110 shadow-lg border-2 border-white ring-2 ring-[#004C97]/30" : "hover:scale-105 opacity-80"}`}
                style={{ left: st.x, top: st.y }}
              >
                <div className={`p-1.5 rounded-lg text-[9px] font-mono leading-none font-black flex items-center gap-1 uppercase ${activeLayoutZone === st.id ? "bg-[#004C97] text-white" : "bg-slate-950/90 text-gray-400 border border-slate-800"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${activeLayoutZone === st.id ? "bg-amber-400 animate-pulse" : "bg-slate-500"}`} />
                  <span>{st.name.split(' ')[0]}</span>
                </div>
              </button>
            ))}

            {/* Blueprints HUD overlay detail */}
            <div className="mt-auto flex justify-between items-end z-10 w-full bg-slate-900/90 backdrop-blur-xs p-3 rounded-xl border border-slate-800">
              <div className="text-left space-y-1">
                <span className="text-[8px] uppercase font-bold text-[#F7941D] font-mono tracking-widest block leading-none">Layout Zone Selector Data</span>
                <strong className="text-[11.5px] font-black text-white font-mono uppercase block">
                  {STATIONS.find(s => s.id === activeLayoutZone)?.name}
                </strong>
                <p className="text-[10px] text-gray-400 font-sans leading-normal">
                  {STATIONS.find(s => s.id === activeLayoutZone)?.desc}
                </p>
              </div>
            </div>

          </div>

          {/* FACILITY CAPABILITY CHECKLIST */}
          <div className="bg-orange-50/50 border border-orange-100 p-4.5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-left" id="store-facilities-list">
            
            <div className="space-y-2">
              <h5 className="font-bold text-[10.5px] text-gray-900 uppercase">🛠 In-Store Facilities</h5>
              <div className="space-y-1 text-[10.5px] text-gray-600 font-sans leading-relaxed">
                <div className="flex items-center gap-1.5">
                  <Coffee className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Planners Coffee & Tea Beverage Bar</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-green-600 shrink-0" />
                  <span>Digitized BOQ Estimators Area</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-green-600 shrink-0" />
                  <span>CCTV Safe Aggregate Transit Zones</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-[10.5px] text-[#004C97] uppercase">♿ Accessibility Features</h5>
              <div className="space-y-1 text-[10.5px] text-gray-650 font-sans leading-relaxed">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Wheelchair Ramps at Shop B1 Lobby</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Broad Aisles designed for Trolleys</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Accessible Handicap Transit Parking</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 5. DEPARTMENTS SECTION WITH SEARCH FILTER & ACCREDITED BRANDS */}
      <div className="space-y-6 pt-6 border-t border-gray-150 text-left" id="departments-accordion-segment">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-[10px] text-emerald-700 font-extrabold uppercase font-mono tracking-widest">STORE SECTIONS</span>
            <h3 className="text-md md:text-lg font-black text-gray-950 uppercase tracking-tight mt-0.5">Explore Our Core Departments</h3>
            <p className="text-xs text-gray-500 font-sans">Look up manager coordinates, dedicated aisles, and popular in-stock items.</p>
          </div>

          <div className="w-full md:w-72 relative" id="dept-search-box">
            <input
              type="text"
              placeholder="Search departments or items..."
              value={deptSearch}
              onChange={(e) => setDeptSearch(e.target.value)}
              className="w-full bg-white border border-gray-200 p-2 pl-3 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none text-gray-800"
            />
            {deptSearch && (
              <button 
                onClick={() => setDeptSearch("")}
                className="absolute right-2.5 top-2.5 text-[10px] text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {filteredDepts.length === 0 ? (
          <div className="p-8 bg-gray-50 border border-gray-150 rounded-2xl text-center">
            <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto" />
            <h5 className="font-bold text-gray-900 mt-2">No matching departments found</h5>
            <p className="text-[11px] text-gray-550 font-sans mt-0.5">Adjust your keywords to matching terms like cement, paint, or tools.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="departments-grid">
            {filteredDepts.map((dept, idx) => (
              <div key={dept.id} className="bg-white border border-gray-200 p-5 rounded-2xl shadow-xs hover:border-[#004C97]/30 transition-all text-left flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="bg-blue-50 text-blue-800 text-[9px] font-black uppercase px-2 py-0.5 rounded font-mono">
                      {dept.code}
                    </span>
                    <span className="text-[10px] text-gray-450 uppercase font-mono font-medium">{dept.aisles}</span>
                  </div>
                  <h4 className="font-extrabold text-gray-900 text-xs uppercase leading-tight pt-1">{dept.name}</h4>
                  <p className="text-[11.5px] text-gray-550 leading-relaxed font-sans">{dept.desc}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <div className="space-y-1">
                    <span className="text-[9.5px] uppercase font-bold text-gray-450 block font-mono">Manager on Duty</span>
                    <strong className="text-[11px] text-[#004C97] font-semibold">{dept.manager}</strong>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9.5px] uppercase font-bold text-gray-450 block font-mono">Specialized Assets In Stock</span>
                    <div className="flex flex-wrap gap-1">
                      {dept.popularItems.map((pi, pidx) => (
                        <span key={pidx} className="bg-slate-50 text-gray-650 text-[9.5px] px-2 py-0.5 rounded border border-gray-150 max-w-full truncate font-sans">
                          {pi}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* 6. AVAILABLE SANS-COMPLIANT BRANDS */}
      <div className="bg-slate-50 rounded-3xl p-6 md:p-8 space-y-6 text-left" id="brands-guarantees-segment">
        <div>
          <span className="text-[10px] text-[#004C97] font-black uppercase tracking-widest font-mono">AUTHORIZED RESELLERS</span>
          <h3 className="text-md md:text-lg font-black text-gray-950 uppercase tracking-tight mt-0.5">SADC Materials & Verified Reseller Brands</h3>
          <p className="text-xs text-gray-600 font-sans mt-0.5">
            Every material shipped out of Shop B1 carries official regional guarantees, protecting your structural legacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="brands-guarantees-grid">
          {BRANDS.map((b, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-200 flex flex-col justify-between space-y-3 hover:shadow-sm transition-all text-left">
              <div className="space-y-1">
                <span className="bg-amber-50 text-amber-800 text-[10px] font-black uppercase px-2 py-0.5 rounded-lg font-mono">
                  Guaranteed
                </span>
                <h4 className="font-black text-gray-950 text-sm uppercase leading-tight pt-1">{b.name}</h4>
                <p className="text-[11px] text-gray-500 font-sans">{b.focus}</p>
              </div>
              <div className="pt-2 border-t border-gray-50 flex items-center justify-between text-[10px] font-mono text-emerald-800 font-extrabold uppercase">
                <span>Coverage Underwrite:</span>
                <span>{b.guarantee}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
