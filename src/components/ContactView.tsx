import React, { useState } from "react";
import { 
  MapPin, Phone, Mail, Clock, Compass, Truck, MessageSquare, Send, AlertTriangle, 
  Map, ShieldAlert, CheckCircle, Info, Zap, ZoomIn, ZoomOut, Navigation, ExternalLink, HelpCircle
} from "lucide-react";

interface ContactViewProps {
  onSubmitInquiry: (inquiry: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }) => Promise<void>;
  isSubmitting: boolean;
  successMessage: string;
}

// Starting coordinates for our direction sizer
const REGIONAL_STATIONS = [
  {
    id: "manzini",
    name: "Manzini Central Hub",
    distance: "12 km",
    time: "15 Mins",
    route: "Take MR3 Highway Westbound. Take the Matsapha Exit at Mahhala, proceed to Ludvonga Lomawa Street.",
    details: "Turn left after the Eswatini Water Services Corporation (EWSC) branch, into Matsapha Lifestyle Centre."
  },
  {
    id: "mbabane",
    name: "Mbabane Hill Capital",
    distance: "32 km",
    time: "28 Mins",
    route: "Follow highway MR3 Southbound. Pass Ezulwini Valley and the Lobamba interchange.",
    details: "Take the primary Matsapha Industrial bypass, turn right at the main roundabout into Ludvonga Street."
  },
  {
    id: "ezulwini",
    name: "Ezulwini Tourism Valley",
    distance: "22 km",
    time: "20 Mins",
    route: "Follow MR103 past Gables Shopping Centre. Merge onto MR3 highway heading Eastbound toward Manzini.",
    details: "Take the Mahhala Interchange, turn right into Matsapha Lifestyle Centre."
  },
  {
    id: "km3-airport",
    name: "King Mswati III Airport",
    distance: "58 km",
    time: "48 Mins",
    route: "Drive MR7 Westbound past Mpaka. Merge onto MR3 Highway East toward Hhelehhele / Manzini.",
    details: "Continue past Manzini bypass. Exit at Matsapha Lifestyle Centre."
  },
  {
    id: "nhlangano",
    name: "Nhlangano South District",
    distance: "118 km",
    time: "1 Hour 45 Mins",
    route: "Follow MR9 Northbound past Hlatikulu. Continue North towards Grand Valley Scenic Road.",
    details: "Proceed through Helehele intersection, head west on MR3 directly into Matsapha exit."
  }
];

const EMERGENCY_CONTACTS = [
  {
    role: "On-Call Plumber Burst Support",
    hotline: "+268 7609 1102",
    availability: "24/7 Rapid Emergency",
    desc: "For rapid site fluid leaks, bursting high-pressure HDPE mains, or active commercial pipeline splits."
  },
  {
    role: "Site Structural & Rebar Hazard",
    hotline: "+268 7644 0981",
    availability: "Active Construction Hours",
    desc: "Urgent engineering queries regarding SANS steel framing defects, concrete aggregate fractures, or load drops."
  },
  {
    role: "Bulk Out-of-Hours Cement Dispatch",
    hotline: "+268 7681 5562",
    availability: "Weekends & After-Hours",
    desc: "Coordination hotlines for ongoing public infrastructure pours needing urgent Afrisam/SupaSet dispatching."
  }
];

export default function ContactView({
  onSubmitInquiry,
  isSubmitting,
  successMessage
}: ContactViewProps) {
  // Local active Map state for interactive simulation
  const [mapZoom, setMapZoom] = useState<number>(14);
  const [mapType, setMapType] = useState<"vector" | "satellite">("vector");
  const [selectedMarker, setSelectedMarker] = useState<string>("main-store");

  // Turn-by-Turn Routes Simulator state
  const [startingLocation, setStartingLocation] = useState<string>("manzini");

  // Form input states
  const [nameVal, setNameVal] = useState("");
  const [emailVal, setEmailVal] = useState("");
  const [phoneVal, setPhoneVal] = useState("");
  const [subjectVal, setSubjectVal] = useState("General Hardware Request");
  const [msgVal, setMsgVal] = useState("");

  const [localSuccess, setLocalSuccess] = useState("");
  const [localErr, setLocalErr] = useState("");

  const selectedRoute = REGIONAL_STATIONS.find(st => st.id === startingLocation);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalSuccess("");
    setLocalErr("");

    if (!nameVal.trim() || !emailVal.trim() || !msgVal.trim()) {
      setLocalErr("Kindly populate all mandated fields adorned with an asterisk (*).");
      return;
    }

    try {
      await onSubmitInquiry({
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        subject: subjectVal,
        message: msgVal
      });

      setLocalSuccess("Your support ticket was generated! We will follow up immediately.");
      setNameVal("");
      setEmailVal("");
      setPhoneVal("");
      setMsgVal("");
    } catch (err) {
      setLocalErr("Transmission error. Please try sending your request again.");
    }
  };

  const handleWhatsAppClick = () => {
    const textMsg = encodeURIComponent("Greetings Matsapha Mega Mica Support Team! I have an inquiry mengenai products or bulk quotes...");
    const url = `https://wa.me/26876112233?text=${textMsg}`;
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-12 animate-fadeIn text-xs lg:text-sm text-left" id="contact-viewport">
      
      {/* 1. HERO HEADER SUMMARY */}
      <div className="bg-[#004C97] text-white p-6 md:p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-100/5 opacity-40 pointer-events-none" />
        <div className="space-y-3 max-w-2xl text-left z-10">
          <span className="bg-[#F7941D] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded font-mono">
            Direct Core Support
          </span>
          <h2 className="text-xl md:text-3xl font-black text-white leading-none">
            Get in Touch with Matsapha Mega Mica
          </h2>
          <p className="text-xs text-blue-100 leading-relaxed font-sans max-w-xl">
            Have structural rebar specifications, custom chemical coatings requests, volume cement schedules, or active site emergencies? Access our physical, telephone, and online support networks today.
          </p>
        </div>
        <div className="shrink-0 z-10">
          <button
            onClick={handleWhatsAppClick}
            type="button"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-5 py-3 rounded-xl transition-all uppercase tracking-wider text-xs shadow-md cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 shrink-0 text-white" />
            <span>Support Chat on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* 2. CORE CHANNELS INFORMATION GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="essential-contact-links">
        
        {/* Address */}
        <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-3 shadow-xs">
          <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100 w-fit">
            <MapPin className="w-5 h-5 text-[#004C97]" />
          </div>
          <div>
            <h4 className="font-extrabold text-gray-900 text-xs uppercase font-mono">Store Physical Address</h4>
            <p className="text-[11px] text-gray-500 font-sans leading-relaxed mt-1">
              Shop B1, Matsapha Lifestyle Centre, Corner Ludvonga Lomawa Street, Matsapha Industrial Area, Kingdom of Eswatini.
            </p>
          </div>
        </div>

        {/* Support Lines */}
        <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-3 shadow-xs">
          <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-100 w-fit">
            <Phone className="w-5 h-5 text-[#F7941D]" />
          </div>
          <div>
            <h4 className="font-extrabold text-gray-900 text-xs uppercase font-mono">Support Hotlines</h4>
            <div className="text-[11px] text-[#004C97] font-bold mt-1 space-y-0.5">
              <a href="tel:+26825187851" className="block hover:underline">+268 2518 7851 (Office Desk)</a>
              <a href="tel:+26825184890" className="block hover:underline">+268 2518 4890 (Yard Transit)</a>
              <a href="tel:+26876112233" className="block hover:underline text-emerald-600">+268 7611 2233 (WhatsApp Support)</a>
            </div>
          </div>
        </div>

        {/* Email support */}
        <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-3 shadow-xs">
          <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100 w-fit">
            <Mail className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h4 className="font-extrabold text-gray-900 text-xs uppercase font-mono">Email Correspondences</h4>
            <div className="text-[11px] text-gray-600 font-sans mt-1 space-y-0.5 font-semibold">
              <a href="mailto:support@megamica.co.sz" className="block text-[#004C97] hover:underline">support@megamica.co.sz</a>
              <a href="mailto:wholesale-quotes@megamica.co.sz" className="block text-[#004C97] hover:underline">wholesale-quotes@megamica.co.sz</a>
              <a href="mailto:careers@megamica.co.sz" className="block text-[#004C97] hover:underline">careers@megamica.co.sz</a>
            </div>
          </div>
        </div>

        {/* Operational hours */}
        <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-3 shadow-xs">
          <div className="bg-purple-50 p-2.5 rounded-xl border border-purple-100 w-fit">
            <Clock className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h4 className="font-extrabold text-gray-900 text-xs uppercase font-mono">Business Trading Hours</h4>
            <div className="text-[11px] text-gray-500 font-sans mt-1 space-y-1">
              <div className="flex justify-between border-b border-gray-50 pb-0.5">
                <span>Mon - Sat:</span>
                <span className="font-mono font-bold text-gray-700">08:00 - 17:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sundays:</span>
                <span className="font-mono font-bold text-gray-700">09:00 - 13:00</span>
              </div>
              <div className="flex justify-between text-[10px] text-emerald-700 font-bold font-sans">
                <span>Public Holidays:</span>
                <span>09:00 - 14:00</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 3. INTERACTIVE GOOGLE MAP ACCREDITED VISUAL & CONTROLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-t border-gray-150 pt-8" id="interactive-map-segment">
        
        {/* Interactive Simulated Map Widget */}
        <div className="lg:col-span-8 flex flex-col space-y-3 text-left">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider font-mono">Geographic GIS Map Tracker</span>
              <h4 className="font-extrabold text-gray-950 text-xs uppercase tracking-tight mt-0.5">Dynamic Matsapha Lifestyle Site Map</h4>
            </div>
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-150" id="map-mode-control">
              <button
                onClick={() => setMapType("vector")}
                className={`px-2 py-1 text-[9.5px] uppercase font-semibold rounded ${mapType === "vector" ? "bg-[#004C97] text-white" : "text-gray-500 hover:text-gray-900"}`}
              >
                Vector Map
              </button>
              <button
                onClick={() => setMapType("satellite")}
                className={`px-2 py-1 text-[9.5px] uppercase font-semibold rounded ${mapType === "satellite" ? "bg-[#004C97] text-white" : "text-gray-500 hover:text-gray-900"}`}
              >
                Satellite View
              </button>
            </div>
          </div>

          {/* Map canvas simulation containing multiple click markers representing different depots in Matsapha */}
          <div className={`relative h-80 rounded-2xl border border-gray-250 overflow-hidden flex flex-col justify-between p-4 ${mapType === "satellite" ? "bg-slate-900" : "bg-blue-50/50"}`} id="maps-canvas-box">
            
            {/* GRID LINES representing the local SADC GIS Grid */}
            <div className={`absolute inset-0 grid grid-cols-6 grid-rows-4 pointer-events-none opacity-40 ${mapType === "satellite" ? "divide-slate-800" : "divide-blue-100"}`} />
            
            {/* VECTOR MAP GRAPHICS - Drawn with clean structural shapes representing Matsapha Highway MR3, roundabouts, Mahhala, and Lifestyle centre */}
            {mapType === "vector" ? (
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-90" xmlns="http://www.w3.org/2000/svg">
                {/* Highway MR3 Bypass */}
                <path d="M 0 60 L 600 60 L 900 120" stroke="#CBD5E1" strokeWidth="24" fill="none" opacity="0.8" />
                <path d="M 0 60 L 600 60 L 900 120" stroke="#F1F5F9" strokeWidth="20" fill="none" opacity="0.9" />
                <text x="320" y="52" fill="#94A3B8" className="font-mono text-[9px] font-bold">MR3 HIGHWAY (TO MANZINI / MBABANE)</text>

                {/* Ludvonga Lomawa Street */}
                <path d="M 500 60 L 500 320" stroke="#E2E8F0" strokeWidth="16" fill="none" />
                <text x="515" y="180" fill="#94A3B8" className="font-mono text-[9px] font-bold transform rotate-90">LUDVONGA STREET</text>

                {/* Lifestyle Centre plot boundary outline */}
                <rect x="180" y="100" width="280" height="180" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" opacity="0.9" />
                <rect x="200" y="120" width="100" height="90" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
                <text x="210" y="145" fill="#64748B" className="font-bold text-[9px]">Lifestyle Retail Shops</text>

                {/* Mahhala Retail Complex across */}
                <rect x="560" y="100" width="200" height="150" rx="12" fill="#EDF2F7" stroke="#E2E8F0" strokeWidth="2" opacity="0.75" />
                <text x="580" y="130" fill="#718096" className="font-bold text-[9px]">MAHHALA RETAIL HUB</text>
              </svg>
            ) : (
              // Satellite view graphic mask
              <div className="absolute inset-0 pointer-events-none opacity-85">
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-slate-900" />
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 60 L 600 60 L 900 120" stroke="#475569" strokeWidth="24" fill="none" opacity="0.4" />
                  <rect x="180" y="100" width="280" height="180" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="2" opacity="0.9" />
                  <text x="240" y="200" fill="#94A3B8" className="text-[10px] font-mono font-bold tracking-widest opacity-35">MATSAPHA SATELLITE CORE</text>
                </svg>
              </div>
            )}

            {/* INTERACTIVE MARKERS ON THE MAP */}
            {/* Marker 1: Main Shop B1 */}
            <button
              type="button"
              onClick={() => setSelectedMarker("main-store")}
              className={`absolute z-10 transition-all ${selectedMarker === "main-store" ? "scale-125" : "hover:scale-110 opacity-80"}`}
              style={{ left: "260px", top: "160px" }}
            >
              <div className="flex flex-col items-center">
                <span className="bg-[#004C97] text-white font-extrabold text-[8.5px] font-sans px-2 py-0.5 rounded-lg shadow-md border border-white flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
                  <span>Main Showroom B1</span>
                </span>
                <span className="text-xl leading-none filter drop-shadow-md">📍</span>
              </div>
            </button>

            {/* Marker 2: Bulk Timber & Cement Yard Loading */}
            <button
              type="button"
              onClick={() => setSelectedMarker("timber-yard")}
              className={`absolute z-10 transition-all ${selectedMarker === "timber-yard" ? "scale-125" : "hover:scale-110 opacity-80"}`}
              style={{ left: "340px", top: "220px" }}
            >
              <div className="flex flex-col items-center">
                <span className="bg-[#F7941D] text-white font-extrabold text-[8.5px] font-sans px-2 py-0.5 rounded-lg shadow-md border border-white flex items-center gap-1">
                  <span>Bulk Aggregates Yard</span>
                </span>
                <span className="text-xl leading-none filter drop-shadow-md">📍</span>
              </div>
            </button>

            {/* Marker 3: Hydraulics & Drainage Depot */}
            <button
              type="button"
              onClick={() => setSelectedMarker("plumbing-yard")}
              className={`absolute z-10 transition-all ${selectedMarker === "plumbing-yard" ? "scale-125" : "hover:scale-110 opacity-80"}`}
              style={{ left: "420px", top: "120px" }}
            >
              <div className="flex flex-col items-center">
                <span className="bg-emerald-600 text-white font-extrabold text-[8.5px] font-sans px-2 py-0.5 rounded-lg shadow-md border border-white flex items-center gap-1">
                  <span>Plumbing Depot</span>
                </span>
                <span className="text-xl leading-none filter drop-shadow-md">📍</span>
              </div>
            </button>

            {/* MAP ZOOM CONTROLS SIMULATION */}
            <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-1 bg-white p-1 rounded-xl border border-gray-250 shadow-md">
              <button
                type="button"
                onClick={() => setMapZoom(prev => Math.min(prev + 1, 18))}
                className="p-1.5 hover:bg-gray-100 text-gray-700 transition-all rounded-lg cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4 text-gray-500" />
              </button>
              <button
                type="button"
                onClick={() => setMapZoom(prev => Math.max(prev - 1, 10))}
                className="p-1.5 hover:bg-gray-100 text-gray-700 transition-all rounded-lg cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* LAT / LNG HUD AND ACCREDITATION BANNER */}
            <div className="mt-auto flex justify-between items-end z-10 bg-white/95 backdrop-blur-xs p-3 rounded-xl border border-gray-205 shadow-xs w-full sm:w-auto sm:max-w-md">
              <div className="text-left space-y-1">
                <div className="text-[9px] uppercase font-bold text-gray-400 font-mono tracking-wider">Matsapha SADC Coordinates</div>
                <div className="font-mono text-[10.5px] text-gray-800 font-black">
                  S 26° 30' 44.5&quot; | E 31° 18' 14.8&quot;
                </div>
                <div className="text-[10px] text-gray-505 font-sans leading-normal">
                  {selectedMarker === "main-store" && (
                    <span className="text-blue-800 font-medium">📍 Currently displaying **Shop B1**. This holds the custom paint spectrometers and hardware aisles.</span>
                  )}
                  {selectedMarker === "timber-yard" && (
                    <span className="text-[#F7941D] font-medium">📍 Displaying **Heavy Loading Yard**. Undercovered cement stacks, timber, and framing sections.</span>
                  )}
                  {selectedMarker === "plumbing-yard" && (
                    <span className="text-emerald-700 font-medium">📍 Displaying **Hydraulics & Drainage Bay**. High-pressure pipes splits and irrigation setup tools.</span>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* PARKING & SITE POLICIES ACCESS GUIDE */}
          <div className="bg-slate-50 border border-gray-150 p-4.5 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-4" id="parking-guidance">
            <div className="text-left">
              <h5 className="font-bold text-[11px] text-gray-900 uppercase">🚘 Regular Visitor Parking</h5>
              <p className="text-[10.5px] text-gray-500 font-sans leading-relaxed mt-1">
                There are over 120 dedicated public spaces directly outside Shop B1, with broad accessible parking bays and continuous CCTV monitoring.
              </p>
            </div>
            <div className="text-left border-l border-gray-200 pl-4">
              <h5 className="font-bold text-[11px] text-[#004C97] uppercase">🚛 Heavy Flatbed Loading</h5>
              <p className="text-[10.5px] text-gray-500 font-sans leading-relaxed mt-1">
                Access the rear entry via Ludvonga Street. Tractor loaders and flatbed logistics trailers have priority lanes to avoid passenger traffic.
              </p>
            </div>
            <div className="text-left border-l border-gray-200 pl-4">
              <h5 className="font-bold text-[11px] text-[#F7941D] uppercase">⏱ Aggregate Load Wait-time</h5>
              <p className="text-[10.5px] text-gray-500 font-sans leading-relaxed mt-1">
                Average loader queue is less than 12 minutes. Check in at the Yard Dispatch desk prior to aligning containers or bulk loading locks.
              </p>
            </div>
          </div>

        </div>

        {/* Directions & Turn-by-Turn Route Simulator Column */}
        <div className="lg:col-span-4 bg-gray-50 p-5 rounded-2xl border border-gray-150 flex flex-col justify-between" id="directions-navigator">
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-3 text-left">
              <span className="text-[10px] uppercase font-bold text-[#004C97] font-mono block">Eswatini Transit Tool</span>
              <h4 className="font-extrabold text-gray-950 text-xs uppercase tracking-tight">Turn-by-Turn Site Directions</h4>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5 leading-relaxed">
                Select your starting terminal within the district to visualize driving, trucking, or aggregate routing instructions directly to Shop B1.
              </p>
            </div>

            {/* Destination Point Selector dropdown */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] uppercase font-bold text-gray-520 font-mono">Select Starting Station</label>
              <select
                className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                value={startingLocation}
                onChange={(e) => setStartingLocation(e.target.value)}
              >
                {REGIONAL_STATIONS.map((station) => (
                  <option key={station.id} value={station.id}>
                    {station.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Simulated Active Route Panel details */}
            {selectedRoute && (
              <div className="bg-white p-4 rounded-xl border border-gray-205 space-y-3 shadow-xs text-left animate-fadeIn">
                <div className="flex justify-between items-center text-[10.5px] font-bold font-mono">
                  <span className="text-[#004C97] font-sans font-bold flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5 text-[#004C97]" />
                    <span>Active Route</span>
                  </span>
                  <span className="text-gray-400 font-bold font-mono text-[9px] uppercase">Route Verified SADC</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-xs py-1 bg-slate-50 rounded-lg">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-sans">Distance Range</span>
                    <strong className="text-sm font-extrabold text-gray-900 font-mono">{selectedRoute.distance}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-sans">Est. Driving Duration</span>
                    <strong className="text-sm font-extrabold text-emerald-700 font-mono">{selectedRoute.time}</strong>
                  </div>
                </div>

                <div className="space-y-1.5 text-[11px] leading-relaxed">
                  <p className="text-gray-700 font-sans">
                    <strong>Primary Highway instructions:</strong> {selectedRoute.route}
                  </p>
                  <p className="text-[#003c78] font-bold font-sans">
                    <strong>Lifestyle Entrance layout:</strong> {selectedRoute.details}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-105 p-3 rounded-xl space-y-1 text-left mt-4 sm:mt-0">
            <h5 className="font-bold text-[10.5px] text-blue-900 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#F7941D]" />
              <span>Heavy Logistics Coordinates</span>
            </h5>
            <p className="text-[10.5px] text-gray-550 leading-relaxed font-sans">
              Moving bulk concrete aggregate dumpers? Ensure structural heights don't exceed 4.8m. Clearance warning lights monitor incoming loaders automatically.
            </p>
          </div>

        </div>

      </div>

      {/* 4. ONLINE CONTACT INQUIRY FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-gray-150 pt-8" id="online-contact-form-portal">
        
        {/* Left Column: Form Details & FAQs prompt */}
        <div className="lg:col-span-6 space-y-6 text-left">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider">Digital Support Ticketing</span>
            <h3 className="text-lg md:text-xl font-black text-gray-900 mt-0.5">Submit a Digital Support Request</h3>
            <p className="text-xs text-gray-500 font-sans mt-0.5 leading-relaxed">
              Skip queue wait-times. Fill out your details and specifications below. Our automated messaging system will log your inquiry directly with the target department for same-day resolution.
            </p>
          </div>

          {/* Core FAQs about store assistance */}
          <div className="space-y-4" id="faq-accordions">
            <h4 className="font-extrabold text-[#004C97] text-xs uppercase tracking-wider font-mono">Frequently Asked Questions</h4>
            
            <div className="bg-white border border-gray-150 p-4 rounded-xl space-y-1">
              <h5 className="font-extrabold text-gray-900 text-xs uppercase">How long do bulk quote formulations take?</h5>
              <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                Our estimation desk averages 45 minutes for standard reinforcing bar, timber structural schedules, or plastering setups compiled in our catalogs.
              </p>
            </div>

            <div className="bg-white border border-gray-150 p-4 rounded-xl space-y-1">
              <h5 className="font-extrabold text-gray-900 text-xs uppercase">Do you support site unloading across regional Districts?</h5>
              <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                Yes, our logistics fleet supports deliveries across Eswatini, including Manzini, Hhohho, Shiselweni, and Lubombo. Out-of-hours coordination can be calibrated via emergency desk channels.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Digitalized Interactive Form */}
        <div className="lg:col-span-6 bg-gray-50 p-6 rounded-3xl border border-gray-150 space-y-5" id="ticket-submission-box">
          <div className="border-b border-gray-200 pb-3 text-left">
            <span className="text-[10px] uppercase font-bold text-gray-400 font-mono block">Direct Support dispatch channel</span>
            <h4 className="font-extrabold text-gray-950 text-xs uppercase tracking-wider mt-0.5">Contact Inquiry Registration</h4>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Your Full Name *</label>
              <input 
                type="text" required
                placeholder="e.g. Musa Zwane"
                value={nameVal}
                onChange={(e) => setNameVal(e.target.value)}
                className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none text-gray-800"
              />
            </div>

            {/* Email + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Email Address *</label>
                <input 
                  type="email" required
                  placeholder="e.g. musa@construction.sz"
                  value={emailVal}
                  onChange={(e) => setEmailVal(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none text-gray-800"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Phone Line / WhatsApp</label>
                <input 
                  type="text"
                  placeholder="e.g. +268 7611 2233"
                  value={phoneVal}
                  onChange={(e) => setPhoneVal(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none text-gray-800"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Inquiry Subject Matter</label>
              <select
                className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl text-gray-700 focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                value={subjectVal}
                onChange={(e) => setSubjectVal(e.target.value)}
              >
                <option value="General Hardware Request">General Hardware Request</option>
                <option value="Bulk Steel Reinforcing Bar Supply">Bulk Steel Reinforcing Bar Supply</option>
                <option value="Aggregates Sand Delivery Sizer">Aggregates Sand Delivery Sizer</option>
                <option value="Complaint / Team appraisal">Complaint / Team appraisal</option>
              </select>
            </div>

            {/* Message Body */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Mandated Message Body *</label>
              <textarea required
                rows={3}
                placeholder="Detail your reinforcing bar sizes, custom plumbing pipes, aggregate volume loads or custom paint spectrometer codes..."
                value={msgVal}
                onChange={(e) => setMsgVal(e.target.value)}
                className="w-full bg-white border border-gray-200 p-3 text-xs rounded-xl h-24 leading-relaxed focus:ring-2 focus:ring-[#004C97]/20 outline-none text-[#004C97] font-normal"
              />
            </div>

            {/* Indicators */}
            {localErr && (
              <div className="p-2.5 bg-red-50 text-red-700 font-bold rounded-xl border border-red-100 flex items-center gap-2 text-[10.5px]">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>{localErr}</span>
              </div>
            )}

            {localSuccess && (
              <div className="p-2.5 bg-green-50 text-green-700 font-bold rounded-xl border border-green-150 flex items-center gap-2 text-[10.5px]">
                <CheckCircle className="w-3.5 h-3.5 shrink-0 animate-bounce" />
                <span>{localSuccess}</span>
              </div>
            )}

            {successMessage && !localSuccess && (
              <div className="p-2.5 bg-green-50 text-green-700 font-bold rounded-xl border border-green-150 flex items-center gap-2 text-[10.5px]">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#004C97] hover:bg-blue-800 text-white p-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-xs"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Transmitting inquiry to store desk...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Digital Registration</span>
                </>
              )}
            </button>

          </form>

        </div>

      </div>

      {/* 5. EMERGENCY CONTACT HOTLINES */}
      <div className="bg-red-50/50 border border-red-150 rounded-3xl p-6 md:p-8 space-y-6" id="emergency-contacts-board">
        <div className="text-left space-y-1">
          <span className="bg-red-100 text-red-800 text-[9.5px] uppercase font-extrabold px-2 py-0.5 rounded font-mono">
            SADC Safety Operations
          </span>
          <h3 className="text-md md:text-lg font-black text-gray-950 uppercase tracking-tight">Eswatini Core Safety & After-Hours Emergency Contacts</h3>
          <p className="text-xs text-gray-600 font-sans">
            Hotlines reserved exclusively for active construction site disasters, major water line bursts, rebar structural splits, or out-of-hours cement shipments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {EMERGENCY_CONTACTS.map((em, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-red-150 shadow-xs relative">
              <span className="absolute top-4 right-4 bg-red-100/60 p-1 rounded-full text-red-600">
                <ShieldAlert className="w-4 h-4" />
              </span>
              <span className="text-[9px] uppercase font-bold text-gray-400 font-mono tracking-wider block">Target Service Desk</span>
              <h4 className="font-extrabold text-gray-900 text-xs uppercase leading-tight pt-0.5">{em.role}</h4>
              
              <div className="py-2.5">
                <a href={`tel:${em.hotline.replace(/\s+/g, '')}`} className="font-mono text-sm sm:text-md text-red-600 font-black tracking-tight hover:underline">
                  {em.hotline}
                </a>
                <span className="text-[10px] text-gray-500 block font-mono">Availability: {em.availability}</span>
              </div>

              <p className="text-[11px] text-gray-500 leading-relaxed font-sans border-t border-gray-100 pt-2 font-light">
                {em.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
