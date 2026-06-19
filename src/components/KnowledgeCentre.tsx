import React, { useState } from "react";
import { 
  BookOpen, HelpCircle, FileText, Video, Award, ChevronRight, 
  Search, CheckCircle2, ShieldAlert, Wrench, FileDown, Play, 
  ExternalLink, Hammer, Lightbulb, RefreshCw, Bookmark
} from "lucide-react";
import { DIYProject } from "../types";

interface KnowledgeCentreProps {
  diyProjects: DIYProject[];
}

export default function KnowledgeCentre({ diyProjects }: KnowledgeCentreProps) {
  const [activeTab, setActiveTab] = useState<"diy" | "buying" | "maintenance" | "articles" | "videos" | "faqs" | "downloads">("diy");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<{ title: string; url: string; duration: string } | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [downloadSuccessMsg, setDownloadSuccessMsg] = useState<string | null>(null);

  // Download simulation
  const handleDownload = (title: string) => {
    setDownloadSuccessMsg(`Starting download for: ${title} (PDF)...`);
    setTimeout(() => {
      setDownloadSuccessMsg(null);
    }, 3000);
  };

  // Video data
  const videos = [
    { id: "v1", title: "How to Lay Bricks Like a Pro: Single & Double Skin Walls", duration: "12:15", thumbnail: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=400", desc: "Step-by-step masterclass on mortar consistency, spirit level alignments, and clean SADC brickwork joints.", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: "v2", title: "Standard Concrete Mixing Ratio and Casting Walkthrough", duration: "8:40", thumbnail: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400", desc: "Understanding the 1:2:3 cement-sand-stone ratio. Mixing technique for high-compressive-strength slabs.", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: "v3", title: "EcoTank Installation & Gutter Rainwater Harvesting Hookup", duration: "15:20", thumbnail: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400", desc: "Setting up a sturdy concrete level base, pipe manifold configurations, and leaf-catcher filtration bypasses.", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: "v4", title: "Safely Wiring Outdoor Floodlights & Distribution Boards", duration: "10:05", thumbnail: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=400", desc: "IP65 weather protection, testing earth leakage breakers, and standard cable conduit alignments.", embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
  ];

  // Buying Guides
  const buyingGuides = [
    {
      title: "Choosing the Right Cement Grade",
      icon: Award,
      items: [
        { label: "Grade 32.5N (All-Purpose)", use: "Best for bricklaying mortar, floor screeds, plastering and simple low-load concrete slabs." },
        { label: "Grade 42.5R (High-Strength / Rapid Hardening)", use: "Required for main house foundations, lintels, columns, precast concrete, and heavy vehicle driveways." },
        { label: "Grade 52.5N (Premium Industrial)", use: "Specialist bridge beams, large commercial high-rise footings, and marine conditions." }
      ],
      tip: "For standard residential walkways or home garden walls in Matsapha, Afrisam All-Purpose 32.5N offers maximum workability and cost balance."
    },
    {
      title: "Selecting PVC Pipes & Fittings",
      icon: Wrench,
      items: [
        { label: "Class 9 Blue PVC", use: "Standard domestic cold-water pressure pipes. Ideal for kitchen counters and standard plumbing networks." },
        { label: "Class 12 PVC", use: "High-pressure municipal mains hookup and borehole submersible pump delivery lines." },
        { label: "UG PVC (Underground / Terracotta)", use: "Thick-walled sewers and soil wastewater channels. SADC compliant for deep underground burial." }
      ],
      tip: "Always buy matching thread tape (PTFE) and cement solvent. High friction fittings without glue will leak under Matsapha pressure lines."
    },
    {
      title: "Tile Selection Guide: Ceramic vs Porcelin",
      icon: BookOpen,
      items: [
        { label: "Ceramic Floor Tiles", use: "Cost-effective, highly workable, easy to cut. Perfect for bedrooms and dining spaces with low-medium traffic." },
        { label: "Glazed Porcelain", use: "Extremely hard, low water absorption rate (<0.5%). Recommended for busy kitchens, bathrooms, and outdoor patios." },
        { label: "Polished Porcelain", use: "High gloss luxury design. Best for reception environments but can be slippery when wet." }
      ],
      tip: "Over-order tiles by at least 10% to cover breaks during angled cuts around toilet bases, pillars, or doorway corners."
    }
  ];

  // Maintenance & Safety Guides
  const maintenanceGuides = [
    {
      title: "Roof & Gutter Maintenance Checklists",
      category: "Preventative Care",
      points: [
        "Inspect corrugated iron sheets twice a year for early rust signs, loose roofing screws, and weathering S-flashing joints.",
        "Clear pine needles, dry leaves, and sand buildup from rain gutters before Eswatini wet autumn downpours commence.",
        "Ensure all downpipes lead water at least 1.5 meters away from concrete foundations to prevent ground water heave-loading."
      ]
    },
    {
      title: "Water Tank Preservation Procedures",
      category: "Water Security",
      points: [
        "Inlet Filtration: Clean the fine leaf catcher mesh once a month to prevent sludge sediment accumulating at the tank floor.",
        "Algae Control: Use food-grade sanitizing drops if the tank has long-standing stagnant greywater backups.",
        "Anchor Inspection: Double tap your concrete stand structure for shifting soil cracks or heavy compression lean."
      ]
    },
    {
      title: "SADC Electrical Tool & Mixing Safety Code",
      category: "Site Safety Advice",
      points: [
        "Always wear thick industrial leather gloves and safety goggles when manually mixing dry Portland cement powder (high alkaline pH).",
        "Use safety ground-fault surge protector plugs (RCD/ELCB) on all power grinders, tile cutters, and cement mixers.",
        "Do not leave newly poured structural columns unattended. Spray concrete twice daily with fine mist (curing) for 7 days."
      ]
    }
  ];

  // Home Improvement / Construction Articles
  const articles = [
    {
      title: "Thermal Efficiency: Cool Building Methods for Eswatini Heatwaves",
      subtitle: "Insulation, airflow designs, and heavy-thermal-mass building brick strategies.",
      content: "Matsapha experiences severe temperature shifts between summer peaks and crisp highveld winters. To achieve thermal balance, builders are adopting thick multi-skin clay brick walls. Dual-layer brick cavities insulated with polystyrene inserts or reflective foil prevent solar heat infiltration during midday peaks, radiating retained warmth inside at night. Furthermore, painting standard corrugated roofs with light-colored reflective roof protective coats reduces indoor radiative heat loads by up to 25%. Ensure adequate soffit vents and ventilation ports are built aligned with prevailing morning breezes to flush warm humid air.",
      readTime: "5 min read",
      author: "Muzi Dlamini (Senior Architect)"
    },
    {
      title: "Essential Foundations: Preventing Clay Heave Damage on SADC Soil",
      subtitle: "Soil profiles, excavation techniques, and concrete reinforcing steel bar schedules.",
      content: "Broad regions of central Eswatini feature highly active black turf or clay soils that swell aggressively when rainy, contracts extremely when dry. Conventional shallow strip footings can easily crack under this stress. Our engineering design team strongly recommends excavating down to stable bedrock, or creating a reinforced concrete raft foundation. By incorporating Y12 structural steel grids (Y-bar rebar) and dense standard 25MPa concrete mixes, the entire house foundation floats uniformly. This resists directional tensile strains and eliminates drywall door frame fracturing completely.",
      readTime: "7 min read",
      author: "Nathi Mamba (SADC Civil Engineer)"
    }
  ];

  // PDF Downloads list
  const pdfDownloads = [
    { title: "SADC SANS 10400 Standard Building Code Checklist", size: "2.4 MB", desc: "Official guidelines for staircase dimensions, window lighting ratios, and domestic sewer conduit gradient parameters." },
    { title: "Matsapha Mica Cement & Concrete Mix Ratio Blueprint", size: "1.1 MB", desc: "Easy-to-use printout cheat sheet detailing bag volumes, water ratios, and sand cubic measurements for slabs, walls, and plaster." },
    { title: "Homeowner Rainwater Harvesting Installation Manual", size: "3.8 MB", desc: "Comprehensive plumbing layouts, pipe sizing tables, first-flush diverter builds, and water tank selection metrics." },
    { title: "Plascon Professional Paint Coverage & Safety Datasheet", size: "1.5 MB", desc: "Accurate specification guidelines for dry film thicknesses, drying times, toxic volatile organic compounds (VOC) controls, and tools selection." }
  ];

  // FAQ Lists
  const faqs = [
    { q: "How long should I let newly poured concrete dry before removing timber formwork?", a: "For general walkways or patios, wait at least 24 to 48 hours before peeling away edge boards. For heavy load-bearing structural slabs, columns, or foundations, keep the timber bracing and support props locked for 14 to 21 days while keeping the concrete damp." },
    { q: "What is the difference between plaster sand, river sand, and building sand?", a: "River Sand has larger, coarse washed grit grains ideal for thick, sturdy concrete mixes. Building Sand has medium-graded round grains optimal for flexible mortar joints strictly for bricklaying. Plaster Sand features very fine, sifted particles that yield aggregate-free, ultra-smooth wall finishes without cracking." },
    { q: "Can I use steel mesh wire directly in standard driveway concrete mixes?", a: "Yes. Laying high-tensile Ref 100 or Ref 193 steel wire reinforcement mesh in the middle third of your slab thickness reinforces concrete structurally under heavy truck torque. Never lay it flat on the bare ground; raise it on concrete spacer blocks before starting the pour." },
    { q: "How many bricks are required to complete a 10-meter long wall of 2-meter height?", a: "For a simple Single Skin wall (110mm thick), you require approximately 1,100 bricks (55 bricks per square meter including mortar wastage). For a double-skin structural hollow block wall (220mm thick), you require double that quantity, approximately 2,200 bricks." }
  ];

  // Filtering DIY guides and other resources
  const filteredDiy = diyProjects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.materialsNeeded.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-fadeIn text-xs" id="knowledge-centre-workspace">
      
      {/* HEADER HERO AREA */}
      <div className="bg-gradient-to-r from-[#004C97]/15 to-[#F7941D]/10 p-6 md:p-8 rounded-3xl border border-gray-150 relative overflow-hidden">
        <div className="max-w-xl space-y-2">
          <span className="bg-[#004C97] text-white text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full font-mono">
            SADC Builder Academy
          </span>
          <h2 className="text-xl md:text-3xl font-black text-gray-900 leading-tight">MATSAPHA MICA KNOWLEDGE CENTRE</h2>
          <p className="text-xs text-gray-650 leading-relaxed">
            Acquire expert builder guidelines, standard material schedules, training videos, and certified SADC building spec documents to plan, build, and maintain safely.
          </p>
        </div>
        
        {/* Dynamic Global Search */}
        <div className="mt-6 flex max-w-md bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <div className="pl-3.5 flex items-center text-gray-400">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text"
            placeholder="Search DIY guides, materials, safety tips, cement grades..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white p-3 text-xs outline-none text-gray-705 placeholder-gray-430"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="px-3.5 text-gray-400 hover:text-gray-600 text-[10px]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {downloadSuccessMsg && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold leading-relaxed flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{downloadSuccessMsg}</span>
        </div>
      )}

      {/* SUB TABS LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SIDE BAR NAVIGATION */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-2 lg:pb-0 scrollbar-none border-b lg:border-b-0 border-gray-100">
          {[
            { id: "diy", label: "🛠️ DIY & Build Guides" },
            { id: "buying", label: "🛒 Interactive Buying Guides" },
            { id: "maintenance", label: "🔧 Maintenance & Safety" },
            { id: "articles", label: "📝 Architecture & Soil Articles" },
            { id: "videos", label: "🎥 Video Manual Playdeck" },
            { id: "faqs", label: "🧠 Expert Tips & FAQs" },
            { id: "downloads", label: "📂 Downloadable PDFs (SADC)" }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => {
                setActiveTab(btn.id as any);
                setSelectedVideo(null);
              }}
              className={`whitespace-nowrap text-left px-4 py-3 rounded-xl text-xs font-bold transition-all border shrink-0 ${
                activeTab === btn.id 
                  ? "bg-[#004C97] text-white border-[#004C97] shadow-sm transform translate-x-1" 
                  : "bg-white text-gray-600 border-gray-150 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* CONTENT OUTPUT AREA */}
        <div className="lg:col-span-9 space-y-6">

          {/* 1. DIY & BUILD GUIDES (DYNAMIC ACCORDION FROM CURRENT DATABASE) */}
          {activeTab === "diy" && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <div>
                  <h3 className="text-sm font-black text-gray-900">Weekly SADC Home DIY Projects</h3>
                  <p className="text-[11px] text-gray-500">Step-by-step instructions to execute residential building and tiling tasks.</p>
                </div>
                <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                  {filteredDiy.length} Guides Loaded
                </span>
              </div>

              {filteredDiy.length === 0 ? (
                <div className="p-12 text-center bg-gray-50 rounded-2xl border border-gray-100 text-gray-500 space-y-2">
                  <BookOpen className="w-8 h-8 mx-auto text-gray-300" />
                  <p className="font-bold">No guides match your query "{searchQuery}"</p>
                  <p className="text-[11px]">Type simpler keywords like 'walkway', 'cement', or 'roof'.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredDiy.map((guide) => (
                    <div key={guide.id} className="bg-white border border-gray-200 hover:border-blue-200 rounded-2xl p-5 space-y-4 shadow-sm hover:shadow-md transition-all relative flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase ${
                            guide.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                            guide.difficulty === 'Medium' ? 'bg-blue-100 text-blue-800' :
                            'bg-red-100 text-red-00'
                          }`}>
                            {guide.difficulty} • {guide.duration}
                          </span>
                          <span className="font-mono text-[10px] text-gray-400 font-bold">{guide.id}</span>
                        </div>

                        <div>
                          <h4 className="font-black text-gray-900 text-xs leading-snug">{guide.title}</h4>
                          <span className="text-gray-400 text-[10px]">{guide.category}</span>
                        </div>

                        <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                          <p className="text-gray-550 text-[10px] font-semibold flex items-center gap-1">
                            💰 Estimated Cost: <span className="text-[#004C97] font-bold font-mono text-[11px]">{guide.materialEstimatedCost}</span>
                          </p>
                          <div className="text-[10px] text-gray-500 font-sans line-clamp-2">
                            <strong>Requires:</strong> {guide.materialsNeeded.join(", ")}
                          </div>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-gray-100">
                          <p className="font-bold text-[10.5px] text-gray-800 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Core Steps Preview:
                          </p>
                          <ol className="space-y-1 font-sans text-[11px] text-gray-600 pl-1.5 list-decimal list-inside">
                            {guide.steps.slice(0, 3).map((st, sIdx) => (
                              <li key={sIdx} className="line-clamp-1">{st}</li>
                            ))}
                            {guide.steps.length > 3 && (
                              <li className="text-blue-600 font-bold text-[9.5px] list-none pt-0.5">
                                + {guide.steps.length - 3} more exhaustive steps detailed inside.
                              </li>
                            )}
                          </ol>
                        </div>
                      </div>

                      <div className="pt-4 mt-2">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              // Auto scroll down to calculator section when applicable, or trigger alert
                              const calcTab = document.getElementById("calc-workspace");
                              if(calcTab) {
                                calcTab.scrollIntoView({ behavior: 'smooth' });
                              } else {
                                alert("Estimator Calculators loaded. Use the top menu to access Calculators.");
                              }
                            }}
                            className="flex-grow bg-blue-50 text-[#004C97] hover:bg-blue-100 py-2 rounded-lg text-center font-bold tracking-wide transition-colors"
                          >
                            Calculate Materials
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. INTERACTIVE BUYING GUIDES */}
          {activeTab === "buying" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-gray-900">Interactive SADC Building Spec & Buying Guides</h3>
                <p className="text-[11px] text-gray-500 font-sans">Compare parameters, grades, and application standards to minimize material waste.</p>
              </div>

              <div className="space-y-5">
                {buyingGuides.map((guide, idx) => {
                  const Icon = guide.icon;
                  return (
                    <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                      <div className="flex items-center gap-2 border-b border-gray-50 pb-2.5">
                        <div className="p-2 bg-blue-50 text-[#004C97] rounded-lg">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="font-black text-gray-900 text-xs">{guide.title}</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {guide.items.map((it, iIdx) => (
                          <div key={iIdx} className="bg-gray-50/50 p-3.5 rounded-xl border border-gray-100 space-y-1">
                            <span className="font-extrabold text-gray-800 text-[10.5px] leading-tight block">{it.label}</span>
                            <p className="text-gray-500 font-sans text-[10px] leading-relaxed">{it.use}</p>
                          </div>
                        ))}
                      </div>

                      <div className="bg-orange-50/70 border border-orange-100/60 p-3.5 rounded-xl flex items-start gap-2.5">
                        <span className="text-base text-orange-500 leading-none">💡</span>
                        <div className="space-y-0.5">
                          <span className="font-bold text-orange-850 text-[10.5px]">Matsapha Expert Tip:</span>
                          <p className="text-orange-900 font-sans text-[10px] leading-relaxed">{guide.tip}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. MAINTENANCE & SAFETY GUIDES */}
          {activeTab === "maintenance" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-gray-900">Asset Maintenance & Safety Advice</h3>
                <p className="text-[11px] text-gray-500 font-sans">Simple checklists to preserve assets, prevent structural degradation, and safeguard workers.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {maintenanceGuides.map((guide, idx) => (
                  <div key={idx} className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm space-y-4">
                    <div>
                      <span className="bg-[#004C97]/10 text-[#004C97] font-bold text-[8.5px] uppercase tracking-wider px-2 py-0.5 rounded">
                        {guide.category}
                      </span>
                      <h4 className="font-black text-gray-900 text-xs mt-2 leading-tight">{guide.title}</h4>
                    </div>

                    <ul className="space-y-2">
                      {guide.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex gap-2 items-start font-sans">
                          {idx === 2 ? (
                            <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#004C97] shrink-0 mt-0.5" />
                          )}
                          <p className="text-gray-600 text-[10px] leading-relaxed">{pt}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Safety billboard */}
              <div className="bg-red-50 border border-red-100 p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-center">
                <ShieldAlert className="w-10 h-10 text-red-600 shrink-0" />
                <div className="space-y-1 text-center md:text-left">
                  <span className="font-extrabold text-red-800 text-xs block">CRITICAL SITE WORK SAFETY NOTICE</span>
                  <p className="text-red-700 font-sans text-[10px] leading-relaxed">
                    Always consult structural engineers before demolishing structural loading columns or modifying existing brick beams. Ensure standard timber bracing is securely nailed, and test municipal electric lines for current prior to tapping wall wiring.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 4. HOME IMPROVEMENT & CONSTRUCTION ARTICLES */}
          {activeTab === "articles" && (
            <div className="space-y-6 animate-fadeIn font-sans">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-gray-900 font-sans">SADC Construction & Home Improvement Articles</h3>
                <p className="text-[11px] text-gray-500">Expert architectural publications targeted specifically for Sub-Saharan African climates and builders.</p>
              </div>

              <div className="space-y-6">
                {articles.map((art, idx) => (
                  <article key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4 text-xs font-normal">
                    <div className="space-y-2 border-b border-gray-100 pb-3">
                      <div className="flex justify-between items-center text-[10px] text-[#004C97] font-bold">
                        <span className="uppercase tracking-wider">Expert Insights Volume 18</span>
                        <span>{art.readTime}</span>
                      </div>
                      <h4 className="font-black text-gray-900 text-sm tracking-tight leading-snug font-sans">{art.title}</h4>
                      <p className="text-gray-500 text-[11px] font-medium italic">{art.subtitle}</p>
                    </div>

                    <p className="text-gray-650 text-[11px] leading-relaxed font-sans font-normal first-letter:text-3xl first-letter:font-black first-letter:text-[#004C97] first-letter:mr-1.5 first-letter:float-left">
                      {art.content}
                    </p>

                    <div className="pt-2 flex justify-between items-center text-[10px] text-gray-400">
                      <span>Matsapha Local Author Bulletin</span>
                      <strong className="text-gray-700">{art.author}</strong>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 5. VIDEO MANUAL PLAYDECK */}
          {activeTab === "videos" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-gray-900">Weekly Video Tutorials manual</h3>
                <p className="text-[11px] text-gray-500 font-sans">Learn standard methods visually through step-by-step videos.</p>
              </div>

              {/* Simulated Video Player */}
              <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-lg border border-gray-800 text-white relative">
                {selectedVideo ? (
                  <div className="space-y-4">
                    {/* Simulated screen, or iframe if the user clicks */}
                    <div className="aspect-video w-full bg-black relative flex items-center justify-center">
                      <iframe 
                        title="Video Player"
                        className="absolute inset-0 w-full h-full"
                        src={selectedVideo.url}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                    <div className="p-5 flex justify-between items-center bg-gray-950 border-t border-gray-850">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#F7941D] font-mono">NOW PLAYING TUTORIAL</span>
                        <h4 className="font-bold text-xs mt-0.5">{selectedVideo.title}</h4>
                      </div>
                      <button 
                        onClick={() => setSelectedVideo(null)}
                        className="bg-gray-800 hover:bg-gray-700 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition-colors"
                      >
                        Reset Player
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center space-y-4 max-w-lg mx-auto py-12">
                    <Video className="w-12 h-12 text-[#F7941D] mx-auto animate-pulse" />
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-white text-sm">Interactive Video Playdeck</h4>
                      <p className="text-gray-400 font-sans text-[11px] leading-relaxed">
                        Select any masterclass tutor manual card below to boot the step-by-step casting or security connection tutorial. Tested across Eswatini networks.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Video Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {videos.map((vid) => (
                  <div key={vid.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div className="relative group cursor-pointer" onClick={() => setSelectedVideo({ title: vid.title, url: vid.embedUrl, duration: vid.duration })}>
                      <img src={vid.thumbnail} alt={vid.title} className="w-full h-36 object-cover" />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                        <div className="p-3 bg-[#F7941D] text-white rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                          <Play className="w-4 h-4 fill-white" />
                        </div>
                      </div>
                      <span className="absolute bottom-3 right-3 bg-black/75 shadow text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                        {vid.duration} MINS
                      </span>
                    </div>

                    <div className="p-4 space-y-1">
                      <h4 
                        onClick={() => setSelectedVideo({ title: vid.title, url: vid.embedUrl, duration: vid.duration })}
                        className="font-black text-gray-900 leading-snug cursor-pointer hover:text-[#004C97] text-[11px]"
                      >
                        {vid.title}
                      </h4>
                      <p className="text-gray-400 font-sans text-[10px] leading-relaxed line-clamp-2">{vid.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. EXPERT TIPS & FAQS */}
          {activeTab === "faqs" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-gray-900">Expert Builder Advice & FAQs</h3>
                <p className="text-[11px] text-gray-500 font-sans font-normal">Answers to critical masonry, foundations, plumbing, and structural electrical calculations.</p>
              </div>

              {/* FAQs Accordion */}
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white border border-gray-150 rounded-xl overflow-hidden shadow-sm transition-all" id={`faq-${idx}`}>
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                      className="w-full text-left p-4 flex justify-between items-center font-bold text-gray-800 hover:text-[#004C97] text-[11px] cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-orange-500 shrink-0" />
                        {faq.q}
                      </span>
                      <span className="text-gray-400 font-mono text-xs">{expandedFaq === idx ? "−" : "+"}</span>
                    </button>

                    {expandedFaq === idx && (
                      <div className="p-4 bg-gray-50/70 border-t border-gray-100 text-gray-600 font-sans font-normal leading-relaxed text-[11px] animate-fadeIn">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Expert Tips corner */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl border border-orange-100/50 p-6 space-y-4">
                <div className="flex items-center gap-2 text-[#F7941D]">
                  <Lightbulb className="w-5 h-5" />
                  <span className="font-extrabold text-sm uppercase tracking-wider">Expert Advice Hotseat</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] leading-relaxed">
                  <div className="bg-white p-4 rounded-xl border border-orange-100/30 space-y-1">
                    <strong className="text-gray-800">Mortar Re-tempering Rule</strong>
                    <p className="text-gray-600 font-sans">Never add water back to mortar that has sat on boards for more than 2 hours. Adding water reduces binding compounds, causing dried wall joints to fracture under simple hand stress.</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-orange-100/30 space-y-1">
                    <strong className="text-gray-800">Water Tank Sand-Bypass</strong>
                    <p className="text-gray-600 font-sans">When hooking harvesting pipes, ensure the first-flush pipe collects the initial 50 Litres of rain water. Early runoff washes off sand, dust, and pine silt. Bypassing this keeps tank sediment low.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. DOWNLOADABLE PDF MANUALS (SADC) */}
          {activeTab === "downloads" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-gray-900">Certified PDFs & Reference Blueprints</h3>
                <p className="text-[11px] text-gray-500 font-sans">Printable references, guidelines, safety datasheets, and code checklists for offline site usage.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pdfDownloads.map((doc, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 hover:border-blue-150 rounded-2xl p-5 shadow-sm hover:shadow transition-all space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                          <FileText className="w-4 h-4" />
                        </div>
                        <span className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-widest">{doc.size}</span>
                      </div>
                      <h4 className="font-black text-gray-800 text-[11px] leading-snug">{doc.title}</h4>
                      <p className="text-gray-400 font-sans text-[10px] leading-relaxed line-clamp-2">{doc.desc}</p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleDownload(doc.title)}
                        className="w-full bg-gray-50 hover:bg-gray-100 text-[#004C97] py-2 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors border border-gray-150"
                      >
                        <FileDown className="w-3.5 h-3.5 text-[#004C97]" />
                        <span>Download Free PDF</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
