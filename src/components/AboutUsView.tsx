import React, { useState } from "react";
import { 
  Building2, Landmark, Target, Eye, Compass, Trophy, Handshake, Users, HeartHandshake, ShieldCheck, 
  MapPin, Clock, Calendar, Bookmark, Hammer, Star, Award, ChevronRight, Zap
} from "lucide-react";

interface AboutUsViewProps {
  onExploreProducts?: () => void;
  onExploreCareers?: () => void;
}

const VALUES = [
  {
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
    title: "Uncompromising Integrity",
    desc: "We sell genuine products that strictly adhere to SANS (South African National Standards) and international building benchmarks. We believe physical safety begins with honest raw materials."
  },
  {
    icon: <Users className="w-5 h-5 text-blue-600" />,
    title: "Contractor Alignment",
    desc: "We stand alongside Eswatini's construction professionals, offering specialized trade discounts, dedicated delivery coordination, and rapid invoice drafting."
  },
  {
    icon: <HeartHandshake className="w-5 h-5 text-[#F7941D]" />,
    title: "Community Underwriting",
    desc: "Matsapha Mega Mica is deeply woven into the local social fabric. We actively direct corporate profits toward schools, sanitation, and technical training bursaries."
  },
  {
    icon: <Zap className="w-5 h-5 text-purple-600" />,
    title: "Operational Agility",
    desc: "We run fully computerized paint formulation mixers, precise mechanical pipe splices, and a responsive heavy logistics fleet to keep your sites running without interruption."
  }
];

const HISTORY_TIMELINE = [
  {
    year: "2018",
    title: "Foundational Footprint",
    desc: "Matsapha Mega Mica opened its preliminary trade desk inside Matsapha with an initial team of 12 specialists, serving small-scale residential contractors with standard timber and bags."
  },
  {
    year: "2020",
    title: "SADC Supply Chain Integration",
    desc: "Established direct wholesale supply agreements with major regional manufacturing hubs in South Africa, lowering import costs on reinforcing steel and bulk Afrisam cement."
  },
  {
    year: "2022",
    title: "Matsapha Lifestyle Centre Expansion",
    desc: "Relocated to our current flagship premises at Shop B1. Launched Eswatini's first fully digitized computerized paint mixing laboratory and a heavy aggregate sand yard loading bay."
  },
  {
    year: "2024",
    title: "Priority Contractor Network Launch",
    desc: "Introduced the verified digital trade license registry, allowing hundreds of local independent builders to synchronize material bills and logistics delivery schedules."
  },
  {
    year: "2026",
    title: "Net-Zero Water & Community Project",
    desc: "Underwrote the SADC clean water pipeline program, certifying Matsapha as the country's primary retail coordinator for corporate JoJo water storage deployments."
  }
];

const ACHIEVEMENTS = [
  {
    title: "Eswatini Retailer Safe Yard Gold Award",
    issuer: "Construction Safety Council",
    year: "2025",
    desc: "Recognized for maintaining over 500 consecutive operational days without a physical workplace or aggregate loading incident."
  },
  {
    title: "SANS Quality Assurance Seal",
    issuer: "SADC Building Materials Group",
    year: "Ongoing",
    desc: "Certified representative for premium high-stress structural reinforcement and concrete compounds."
  },
  {
    title: "Best Regional Trade Partner Desk",
    issuer: "Eswatini Enterprise Development Forum",
    year: "2024",
    desc: "Awarded for pioneering collaborative digital tools and on-site estimation support for independent builders."
  }
];

const COMMUNITY_PROJECTS = [
  {
    title: "JoJo Safe Water High School Deployment",
    location: "Mhlambanyatsi District",
    metric: "40,000L Reservoirs Installed",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=350",
    desc: "Equipped three public high schools with critical JoJo water harvesting tanks and high-pressure pumps to secure hygiene standards during dry winter spells."
  },
  {
    title: "Vocational Trades Evening Bursary",
    location: "SCOT Campus Coordinating",
    metric: "15 SADC Builder Scholarships",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=350",
    desc: "Fully funded evening certification courses for promising apprentice masons and electricians, equipping them with professional tool kits and project management mentorship."
  },
  {
    title: "Primary Clinic Roof Refurbishment",
    location: "Kwaluseni Community Care",
    metric: "680sqm SANS Timber & Galvanized Sheeting",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=350",
    desc: "Sourced, transported, and safety-verified high-durability roofing timber and fasteners to fully seal the local outpatient ward before the intense summer rains."
  }
];

const MANAGEMENT_TEAM = [
  {
    name: "Sifiso Dlamini",
    role: "Managing Director & Founder",
    experience: "22 Years in Heavy Industrial Logistics & Retail Operations",
    quote: "Building Eswatini isn't about selling concrete. It's about securing structural legacies that withstand generations.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Nolwazi Simelane",
    role: "Head of Paint Lab & Custom Coatings",
    experience: "Senior Chemist & Visual Designer (14 Years)",
    quote: "Color formulation is modern science. Every layer we mix at Shop B1 protects against intense UV rays and structural weathering.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Thabo Shongwe",
    role: "Director of SADC Wholesale Fulfillment",
    experience: "Heavy Freight Transit & Supply Chain Executive",
    quote: "Our tracking monitors reduce transit cycles, keeping Matsapha's shelves packed with elite brands like Makita and Afrisam.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];

const GALLERY_PHOTOS = [
  {
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=350",
    title: "Flagship Floor",
    desc: "Clean aisles, high-luminance spotlights, and categorized layout guides for professional browsing."
  },
  {
    url: "https://images.unsplash.com/photo-1581781870027-04212e231e96?auto=format&fit=crop&q=80&w=350",
    title: "Computerized Paint Lab",
    desc: "Spectrometers with high-precision nozzles formulating premium customized coat mixes."
  },
  {
    url: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=350",
    title: "Bulk Cement & Timber Depot",
    desc: "Weather-safe logistics platform utilizing forklift fleets for high-speed aggregate pack dispatches."
  },
  {
    url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=350",
    title: "Contractor Service Deck",
    desc: "Dedicated consultants drafting custom bills of quantities and scheduling freight deliveries."
  }
];

const PARTNERS = [
  { name: "Makita", role: "Elite Power Tool Partner", logo: "Makita Professional Tools" },
  { name: "Bosch", role: "German Engineering Power Tools", logo: "Bosch Blue Professional" },
  { name: "Plascon", role: "Premium Colour Coatings", logo: "Plascon Premium Coatings" },
  { name: "Afrisam", role: "SANS Quality Cement", logo: "Afrisam SupaSet" },
  { name: "JoJo Tanks", role: "Liquid Storage Reservoirs", logo: "JoJo Safe-store" }
];

export default function AboutUsView({
  onExploreProducts,
  onExploreCareers
}: AboutUsViewProps) {
  // Store dynamic visual interactive selection (e.g. active timeline step)
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(4); // default latest 2026

  return (
    <div className="space-y-16 animate-fadeIn" id="about-us-viewport">
      
      {/* 1. WHY CHOOSE US & MISSION / VISION GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Aspect: Why Customers Choose Us */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div>
            <span className="bg-[#004C97]/10 text-[#004C97] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded font-mono">
              MATSAPHA ROOTED EXCELLENCE
            </span>
            <h3 className="text-xl md:text-2xl font-black text-gray-950 uppercase tracking-tight mt-1.5">
              Why Builders Rely on Matsapha Mega Mica
            </h3>
            <p className="text-xs text-gray-550 leading-relaxed font-sans mt-2">
              For over eight years, our warehouse at Shop B1 has served as Eswatini's primary core-building hardware node. Local development relies on materials that fit precise national safety parameters. By keeping our inventories aligned with certified SANS quality bounds, we give master tradespeople, municipal project boards, and homeowners absolute peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-gray-150 p-4 rounded-xl space-y-1.5">
              <span className="text-[17px]">🚛</span>
              <h5 className="font-extrabold text-gray-900 text-xs uppercase text-[#004C97]">Direct Site Delivery</h5>
              <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                Our regional heavy fleet bypasses terminal logjams, transporting aggregates and reinforcing steel straight to your yard coordinates.
              </p>
            </div>

            <div className="bg-slate-50 border border-gray-150 p-4 rounded-xl space-y-1.5">
              <span className="text-[17px]">🔬</span>
              <h5 className="font-extrabold text-gray-900 text-xs uppercase text-[#004C97]">Precise Pigment Formulas</h5>
              <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                Utilize computerized spectrometry matching to underwrite structural and color consistency across massive estate builds.
              </p>
            </div>

            <div className="bg-slate-50 border border-gray-150 p-4 rounded-xl space-y-1.5">
              <span className="text-[17px]">💼</span>
              <h5 className="font-extrabold text-gray-900 text-xs uppercase text-[#004C97]">10% Permanent Trade Tier</h5>
              <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                Unlock instant billing exemptions with any valid trade or SADC building registration, ensuring competitive bids on major public tenders.
              </p>
            </div>

            <div className="bg-slate-50 border border-gray-150 p-4 rounded-xl space-y-1.5">
              <span className="text-[17px]">🧱</span>
              <h5 className="font-extrabold text-gray-900 text-xs uppercase text-[#004C97]">Massive In-Stock Reserves</h5>
              <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                Avoid costly material lag cycles. We maintain thousands of bags of Afrisam and bricks permanently under covered, moisture-controlled decks.
              </p>
            </div>
          </div>
        </div>

        {/* Right Aspect: Mission, Vision & Interactive Core Details */}
        <div className="lg:col-span-5 space-y-4 text-left">
          <div className="bg-white border border-[#004C97]/30 rounded-2xl p-6 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full translate-x-12 -translate-y-12 shrink-0 pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <div className="space-y-2">
                <span className="bg-[#004C97] text-white p-2 rounded-lg w-fit block">
                  <Target className="w-5 h-5 text-white" />
                </span>
                <h4 className="font-black text-gray-950 uppercase text-xs tracking-wider">Our SADC Mission</h4>
                <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">
                  To supply SANS-certified building blocks, custom coatings, and modern water storage systems across Eswatini, empowering independent builders with competitive trade margins and exceptional delivery speeds.
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <span className="bg-[#F7941D] text-white p-2 rounded-lg w-fit block">
                  <Eye className="w-5 h-5 text-white" />
                </span>
                <h4 className="font-black text-gray-950 uppercase text-xs tracking-wider">Our Vision</h4>
                <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">
                  To become Eswatini's most trusted engineering and home enrichment supplier, linking state-of-the-art software estimators with localized distribution pipelines and vocational educational underwrites.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex items-center justify-between gap-4">
            <div className="text-left">
              <h5 className="font-bold text-[11.5px] text-gray-900">Are you an active builder?</h5>
              <p className="text-[10.5px] text-gray-505 font-sans leading-normal">Unlock secure margins and track custom material boards in our portals.</p>
            </div>
            {onExploreCareers && (
              <button 
                onClick={onExploreCareers}
                className="bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 font-extrabold text-[10px] px-3 py-2 rounded-lg whitespace-nowrap uppercase tracking-wider cursor-pointer"
              >
                Join our Crew
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. CORE VALUES */}
      <div className="space-y-6" id="about-values">
        <div className="text-center md:text-left">
          <span className="text-[10px] text-[#F7941D] font-extrabold uppercase tracking-widest font-mono">Foundations</span>
          <h3 className="text-md md:text-lg font-black text-gray-905 uppercase tracking-tight mt-0.5">Our Unshakeable Core Values</h3>
          <p className="text-xs text-gray-500 font-sans mt-0.5">The four pillars that guide our customer interaction blocks and store operations.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUES.map((val, idx) => (
            <div key={idx} className="bg-white border border-gray-150 p-5 rounded-2xl space-y-3 transition-all hover:border-[#004C97]/30 text-left shadow-xs">
              <div className="bg-slate-50 border border-gray-100 p-2.5 rounded-xl w-fit">
                {val.icon}
              </div>
              <h4 className="font-extrabold text-gray-950 text-[11.5px] uppercase tracking-wide">{val.title}</h4>
              <p className="text-[11px] text-gray-550 leading-relaxed font-sans">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. HISTORIC TIMELINE */}
      <div className="bg-slate-50 border border-gray-150 rounded-3xl p-6 md:p-8 space-y-8" id="about-timeline">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-left">
            <span className="text-[10px] text-[#004C97] font-extrabold uppercase tracking-widest font-mono">Milestones</span>
            <h3 className="text-md md:text-lg font-black text-gray-950 uppercase tracking-tight mt-0.5">Matsapha Enterprise Evolution</h3>
            <p className="text-xs text-gray-600 font-sans mt-0.5">Trace our developmental growth trajectory inside Eswatini's commercial circles.</p>
          </div>

          <div className="flex gap-1 bg-white p-1 rounded-xl border border-gray-150" id="timeline-years-switch">
            {HISTORY_TIMELINE.map((step, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveTimelineStep(idx)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[10.5px] font-black uppercase transition-all ${activeTimelineStep === idx ? "bg-[#004C97] text-white" : "text-gray-405 hover:bg-gray-50"}`}
              >
                {step.year}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Interactive Timeline Step Details */}
        <div className="bg-white border border-gray-150 p-6 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-left">
          <div className="md:col-span-3 text-[#004C97] flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-150 pb-4 md:pb-0 md:pr-4">
            <span className="text-[44px] font-black font-mono leading-none tracking-tight">
              {HISTORY_TIMELINE[activeTimelineStep].year}
            </span>
            <span className="text-[9.5px] uppercase font-bold text-gray-400 font-mono tracking-widest mt-1">Matsapha Milestone</span>
          </div>

          <div className="md:col-span-9 space-y-2">
            <h4 className="font-extrabold text-sm text-gray-950 uppercase tracking-tight flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#F7941D]" />
              <span>{HISTORY_TIMELINE[activeTimelineStep].title}</span>
            </h4>
            <p className="text-xs text-gray-650 leading-relaxed font-sans">
              {HISTORY_TIMELINE[activeTimelineStep].desc}
            </p>
          </div>
        </div>
      </div>

      {/* 4. ACHIEVEMENTS & ACCREDITATIONS */}
      <div className="space-y-6" id="about-achievements">
        <div className="text-left">
          <span className="text-[10px] text-emerald-600 font-extrabold uppercase tracking-widest font-mono">Verified Credibility</span>
          <h3 className="text-md md:text-lg font-black text-gray-905 uppercase tracking-tight mt-0.5">Awards & SADC Certificates</h3>
          <p className="text-xs text-gray-500 font-sans mt-0.5">Validating our dedication to retail safety compliance, technical quality, and builder trust.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {ACHIEVEMENTS.map((ach, idx) => (
            <div key={idx} className="bg-white border border-gray-205 p-5 rounded-2xl space-y-2 relative shadow-xs">
              <span className="absolute top-4 right-4 bg-amber-50 text-amber-700 text-[10px] font-extrabold px-2 py-0.5 rounded font-mono">
                {ach.year}
              </span>
              <Award className="w-5 h-5 text-amber-500" />
              <h4 className="font-extrabold text-gray-950 text-xs uppercase leading-tight pt-1">{ach.title}</h4>
              <span className="text-[10px] text-emerald-700 font-mono block">Issuer: {ach.issuer}</span>
              <p className="text-[11.5px] text-gray-500 leading-relaxed font-sans pt-1.5">{ach.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. COMMUNITY PROJECTS & SOCIAL VALUE */}
      <div className="space-y-6 text-left" id="about-citizenship">
        <div>
          <span className="text-[10px] text-[#F7941D] font-extrabold uppercase tracking-widest font-mono">Community Upliftment</span>
          <h3 className="text-md md:text-lg font-black text-gray-950 uppercase tracking-tight mt-0.5">Matsapha Community Development Projects</h3>
          <p className="text-xs text-gray-500 font-sans mt-0.5">Underwriting critical public safety, educational expansion, and clean water access across Eswatini.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMUNITY_PROJECTS.map((proj, idx) => (
            <div key={idx} className="bg-white border border-gray-205 rounded-2xl overflow-hidden hover:border-[#004C97]/30 transition-all flex flex-col shadow-xs">
              <div className="h-44 relative overflow-hidden bg-slate-100 border-b border-gray-150 shrink-0">
                <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                <span className="absolute bottom-3 left-3 bg-[#004C97] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded font-mono">
                  {proj.location}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h4 className="font-extrabold text-gray-900 leading-snug text-xs uppercase">{proj.title}</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-sans">{proj.desc}</p>
                </div>
                <div className="pt-2 border-t border-gray-100 flex justify-between items-center text-[10px] font-mono">
                  <span className="text-gray-400 font-bold uppercase">Impact Metric:</span>
                  <span className="text-green-700 font-black uppercase">{proj.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. MANAGEMENT TEAM */}
      <div className="space-y-6" id="about-leadership">
        <div className="text-center md:text-left">
          <span className="text-[10px] text-[#004C97] font-extrabold uppercase tracking-widest font-mono">Leadership Desk</span>
          <h3 className="text-md md:text-lg font-black text-gray-950 uppercase tracking-tight mt-0.5">Our Store Operations Executive Team</h3>
          <p className="text-xs text-gray-500 font-sans mt-0.5">Dedicated builders, chemical mixers, and freight planners steering our local Matsapha operations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {MANAGEMENT_TEAM.map((member, idx) => (
            <div key={idx} className="bg-white border border-gray-205 p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs hover:shadow-sm transition-all">
              <div className="space-y-3">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-150 bg-slate-100 shrink-0">
                    <img referrerPolicy="no-referrer" src={member.img} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 text-xs">{member.name}</h4>
                    <span className="text-[10px] text-[#004C97] uppercase tracking-wide font-bold">{member.role}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9.5px] uppercase font-bold text-gray-400 block font-mono">Operations Track:</span>
                  <p className="text-[10.5px] text-gray-650 font-sans">{member.experience}</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-gray-100 rounded-xl">
                <p className="text-[10.5px] text-gray-500 italic leading-relaxed font-sans">
                  "{member.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. STORE GALLERY GRID */}
      <div className="space-y-6 text-left" id="about-gallery">
        <div>
          <span className="text-[10px] text-[#F7941D] font-extrabold uppercase tracking-widest font-mono">Visual Tour</span>
          <h3 className="text-md md:text-lg font-black text-gray-955 uppercase tracking-tight mt-0.5">Explore Our Store & Loading Yards</h3>
          <p className="text-xs text-gray-500 font-sans mt-0.5">Take a short visual tour around Shop B1, our spectrometer chemical lab, and covered bulk warehouse docks.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <div key={idx} className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:border-[#004C97]/30 transition-all flex flex-col">
              <div className="h-40 overflow-hidden relative bg-slate-100 shrink-0">
                <img src={photo.url} alt={photo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute bottom-2 left-2 bg-gray-950/60 backdrop-blur-xs text-white text-[9.5px] uppercase font-semibold px-2 py-0.5 rounded font-mono">
                  {photo.title}
                </span>
              </div>
              <div className="p-3 pb-3.5 flex-1 flex flex-col justify-between">
                <p className="text-[10.5px] text-gray-500 leading-relaxed font-sans">{photo.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 8. ELITE BRAND PARTNERS & SADC AFFILIATIONS */}
      <div className="bg-slate-50 border border-gray-150 rounded-2xl p-6" id="about-partners">
        <span className="text-[9.5px] uppercase font-bold text-gray-400 font-mono tracking-wider block text-center mb-4">
          Official Accredited Materials Representative Brands
        </span>
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12" id="partners-logos-container">
          {PARTNERS.map((p, idx) => (
            <div key={idx} className="text-center group">
              <span className="text-xs font-black text-gray-400 group-hover:text-gray-800 transition-colors uppercase tracking-widest block block">
                {p.name}
              </span>
              <span className="text-[8.5px] text-gray-400 block font-mono font-sans group-hover:text-[#004C97]/70 transition-colors">
                {p.role}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
