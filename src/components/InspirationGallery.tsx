import React, { useState } from "react";
import { 
  Home, Grid, Compass, Heart, ArrowRight, Eye, Check, Bookmark, 
  MapPin, HelpCircle, Hammer, ChevronRight, ShieldCheck, RefreshCw, Sparkles, Building, Briefcase, Award, GraduationCap, Factory, UserCheck
} from "lucide-react";
import { Product } from "../types";

interface InspirationGalleryProps {
  onAddSpecialItems: (name: string, quantity: number, price: number, brand: string) => void;
  availableProducts: Product[];
}

interface GalleryItem {
  id: string;
  category: "homes" | "bathrooms" | "kitchens" | "gardens" | "outdoor" | "commercial" | "offices" | "schools" | "industrial" | "before_after";
  categoryLabel: string;
  title: string;
  location: string;
  description: string;
  architectSpec: string;
  clientReview: string;
  materialsNeeded: { name: string; qty: number; price: number; brand: string }[];
  mainImg: string;
  additionalImg?: string; // Used for "Before" in before_after
  stats: { label: string; value: string }[];
  likes: number;
}

export default function InspirationGallery({ onAddSpecialItems, availableProducts }: InspirationGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [cartSuccessMsg, setCartSuccessMsg] = useState<string | null>(null);
  
  // Before & After visual comparison active states
  const [showAfterImg, setShowAfterImg] = useState<Record<string, boolean>>({
    "proj-10": true,
    "proj-02": true,
  });

  // Lightbox Modal state
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: "all", label: "All Projects", icon: Grid },
    { id: "homes", label: "Homes", icon: Home },
    { id: "bathrooms", label: "Bathrooms", icon: Award },
    { id: "kitchens", label: "Kitchens", icon: Sparkles },
    { id: "gardens", label: "Gardens", icon: Compass },
    { id: "outdoor", label: "Outdoor Spaces", icon: Hammer },
    { id: "commercial", label: "Commercial", icon: Building },
    { id: "offices", label: "Offices", icon: Briefcase },
    { id: "schools", label: "Schools", icon: GraduationCap },
    { id: "industrial", label: "Industrial", icon: Factory },
    { id: "before_after", label: "Before & After", icon: RefreshCw },
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: "proj-01",
      category: "homes",
      categoryLabel: "Precision Homes",
      title: "The Eco-Modern Homestead",
      location: "Ezulwini Valley Heights",
      description: "A gorgeous, energy-conscious family residence combining deep thermal mass clay brickwork walls with reflecting, insulated roof systems designed to withstand summer humidity.",
      architectSpec: "Requires sturdy 32.5N bricklaying cement, continuous 3-layer vapor damp proofing courses down in the foundations, and active timber soffit panels to enhance airflow.",
      clientReview: "The insulation is incredibly efficient! We haven't needed heavy AC units even during mid-January temperature peaks.",
      materialsNeeded: [
        { name: "Solid Clay Bricks Premium", qty: 2500, price: 3.50, brand: "Mica Quarry" },
        { name: "Afrisam SupaSet All-Purpose Cement (50kg)", qty: 20, price: 115, brand: "Afrisam" }
      ],
      mainImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Build Area", value: "240 m²" },
        { label: "Duration", value: "3 Months" }
      ],
      likes: 124
    },
    {
      id: "proj-02",
      category: "before_after",
      categoryLabel: "Before & After Remodel",
      title: "Suburban Living Room Overhaul",
      location: "Manzini Suburbs",
      description: "A complete reconstruction of an outdated 1980s lounge area into an elegant, high-contrast open floor plan with polished tiling and customized downlight placements.",
      architectSpec: "Features Glazed Porcelain floor tiles laid on custom tile adhesive spread with a 10mm notched trowel. Base joint gaps sealed with silver-grey sanitary grout.",
      clientReview: "The transition is night and day. The room looks four times larger and remains immensely easy to clean.",
      materialsNeeded: [
        { name: "Ceramic Floor Tiles (Box of 8)", qty: 15, price: 220, brand: "Mica Import" },
        { name: "LED Downlight 9W", qty: 12, price: 120, brand: "Philips" }
      ],
      mainImg: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600", // After
      additionalImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600&blur=3", // Before
      stats: [
        { label: "Transformation", value: "Living Area" },
        { label: "Tile Area", value: "48 m²" }
      ],
      likes: 98
    },
    {
      id: "proj-03",
      category: "bathrooms",
      categoryLabel: "Luxury Bathrooms",
      title: "Minimalist Wet-Room Sanctuary",
      location: "Mbabane Pine Valley",
      description: "A modern wet-room bathroom layout utilizing wall-to-ceiling slate-grey ceramic tiles, water-conserving mixers, and an integrated drain channel under toughened glass.",
      architectSpec: "Ensure 100% waterproofing membrane is pre-brushed over plastered double-skin walls. Use class-9 domestic blue PVC pipe networks to resist back pressures.",
      clientReview: "The modern flush-mount drains prevent pool build-ups effortlessly. Extremely happy with the quality of plumbing items.",
      materialsNeeded: [
        { name: "Slate Grey Waterproofing Coat 5L", qty: 2, price: 340, brand: "Sisal" },
        { name: "PVC Pipe 110mm 6m", qty: 3, price: 220, brand: "Pipeco" }
      ],
      mainImg: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Wet Area", value: "12 m²" },
        { label: "Drain Slope", value: "2%" }
      ],
      likes: 145
    },
    {
      id: "proj-04",
      category: "kitchens",
      categoryLabel: "Designer Kitchens",
      title: "The Culinary Workshop Island",
      location: "Malkerns Farm Estate",
      description: "A spacious farm-style kitchen integrating modern flat-pack cabinetry, high-contrast granite worktops, and durable dual spotlight illumination zones.",
      architectSpec: "Requires flush mounting alignments for island sinks. Power feeds wired through heavy duty flame-retardant conduit channels beneath floor screeds.",
      clientReview: "Our central counter is now the absolute family focal hub. The counter timber resists knife marks perfectly.",
      materialsNeeded: [
        { name: "LED Downlight 9W", qty: 8, price: 120, brand: "Philips" },
        { name: "Sintered Masonry Drill Bits Pack", qty: 1, price: 185, brand: "Ruwag" }
      ],
      mainImg: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Counter Load", value: "250 kg" },
        { label: "Illumination", value: "3200 lm" }
      ],
      likes: 110
    },
    {
      id: "proj-05",
      category: "gardens",
      categoryLabel: "Landscaped Gardens",
      title: "Sub-Tropical Terraced Oasis",
      location: "Lobamba Estate",
      description: "An elegant tiered botanical garden utilizing organic soil additives, durable timber retainers, and integrated drip-watering lines utilizing EcoTank reserve reserves.",
      architectSpec: "Utilizes organic compost beds combined with sand blends to guarantee swift root moisture drainage, paired with high-tensile retaining timber spikes.",
      clientReview: "Our garden thrives incredibly even through dry spells by feeding exclusively from our roof rain tank setup.",
      materialsNeeded: [
        { name: "Organic Compost Bag 30dm", qty: 15, price: 65, brand: "GreenLife" },
        { name: "EcoTank 2500L Reserve Tank", qty: 1, price: 3750, brand: "EcoTank" }
      ],
      mainImg: "https://images.unsplash.com/photo-1558904541-efa8c1a68aa7?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Soil Depth", value: "300 mm" },
        { label: "Tank Capacity", value: "2500 L" }
      ],
      likes: 87
    },
    {
      id: "proj-06",
      category: "outdoor",
      categoryLabel: "Relaxed Outdoor Spaces",
      title: "Sisal Overhang & Timber Sundeck",
      location: "Ezulwini Country Villas",
      description: "A premium cantilevered outdoor patio sundeck manufactured from oil-treated timber boards to withstand strong ultraviolet rays without splitting.",
      architectSpec: "Decking boards screwed with treated anti-rust composite self-drilling fasteners. Frame supported on high-strength 25MPa concrete pillars with steel bar cores.",
      clientReview: "Relaxing here in the evenings is amazing. The timber remains cool and doesn't bend when we host crowds.",
      materialsNeeded: [
        { name: "Treated Decking Timber 3m", qty: 45, price: 140, brand: "Mica Timber" },
        { name: "Decking Screws Pack (100)", qty: 5, price: 85, brand: "Fixings" }
      ],
      mainImg: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Deck Area", value: "36 m²" },
        { label: "Support Pillars", value: "6 Concrete" }
      ],
      likes: 133
    },
    {
      id: "proj-07",
      category: "commercial",
      categoryLabel: "SADC Commercial Builds",
      title: "Matsapha Retail Plaza Walkway",
      location: "Matsapha Industrial Hub",
      description: "High-traffic commercial external pathways utilizing charcoal-interlocking concrete pavers and heavy steel-mesh reinforced sub-bases to accommodate delivery trolleys.",
      architectSpec: "Pavers laid over a 30mm thick cushion of coarse washed river sand, bounded by high-impact concrete roadside kerbs to prevent lateral displacement.",
      clientReview: "The heavy customer footfall hasn't caused any single spot of soil sinking. The interlocking pattern keeps all pavers securely tight.",
      materialsNeeded: [
        { name: "Solid Clay Bricks Premium", qty: 4000, price: 3.50, brand: "Mica Quarry" },
        { name: "Afrisam SupaSet All-Purpose Cement (50kg)", qty: 35, price: 115, brand: "Afrisam" }
      ],
      mainImg: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Foot Traffic", value: "10k+/Day" },
        { label: "Sub-Base Depth", value: "150 mm" }
      ],
      likes: 76
    },
    {
      id: "proj-08",
      category: "offices",
      categoryLabel: "High-Contrast Offices",
      title: "Creative Tech Workspace Parlor",
      location: "Ezulwini Office Park",
      description: "An open workspace lounge featuring high acoustic insulation drywall dividers, custom modular lighting fixtures, and satin-finish anti-flicker surface coatings.",
      architectSpec: "Walls utilize lightweight aluminum dynamic frames fitted with 12mm soundproofing boards, sealed with multi-purpose jointing compounds and sanding grids.",
      clientReview: "The acoustic barrier is wonderful. Teams can conduct board calls concurrently with minimal sound crossover.",
      materialsNeeded: [
        { name: "LED Downlight 9W", qty: 20, price: 120, brand: "Philips" },
        { name: "Sintered Masonry Drill Bits Pack", qty: 2, price: 185, brand: "Ruwag" }
      ],
      mainImg: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Acoustic Attenuation", value: "-45 dB" },
        { label: "Power Sockets", value: "24 Outlets" }
      ],
      likes: 92
    },
    {
      id: "proj-09",
      category: "schools",
      categoryLabel: "Educational Facilities",
      title: "Matsapha Primary Science Lab",
      location: "Kwaluseni Education Link",
      description: "A complete safety-oriented school chemistry and biology classroom renovation utilizing acid-resistant melamine workbenches and simple structural electrical load boards.",
      architectSpec: "Equipped with specialized 3-phase CBI distribution boards, safety earth-leakage triggers, and local gas emergency shutoff valves.",
      clientReview: "Excellent safety provisions. The children can explore laboratory work safely while teachers retain main load controls.",
      materialsNeeded: [
        { name: "PVC Pipe 110mm 6m", qty: 8, price: 220, brand: "Pipeco" },
        { name: "Distribution Board Standard", qty: 1, price: 1500, brand: "CBI" }
      ],
      mainImg: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Student Stations", value: "32 Desks" },
        { label: "Safety Rating", value: "SANS Cat-A" }
      ],
      likes: 114
    },
    {
      id: "proj-10",
      category: "before_after",
      categoryLabel: "Before & After Remodel",
      title: "Rundown Patio to Luxury Braai Deck",
      location: "Ezulwini Country Greenways",
      description: "Complete transformational upgrade of an old weed-infested concrete slab into a premium treated pine deck including safety guardrails and multi-level stairways.",
      architectSpec: "Old concrete slab cleaned and leveled before timber base beams were laid with dynamic spacing. Top deck screwed with industrial structural fasteners.",
      clientReview: "This completely rebuilt how we use our back patio. We now spend every weekend roasting outdoors.",
      materialsNeeded: [
        { name: "Treated Decking Timber 3m", qty: 60, price: 140, brand: "Mica Timber" },
        { name: "Decking Screws Pack (100)", qty: 8, price: 85, brand: "Fixings" },
        { name: "Organic Compost Bag 30dm", qty: 4, price: 65, brand: "GreenLife" }
      ],
      mainImg: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=600", // After
      additionalImg: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600&blur=2", // Before
      stats: [
        { label: "Deck Area", value: "45 m²" },
        { label: "Project Period", value: "2 Weekends" }
      ],
      likes: 156
    },
    {
      id: "proj-11",
      category: "industrial",
      categoryLabel: "Heavy Industrial Projects",
      title: "Matsapha Brewery Logistics Base",
      location: "Matsapha Heavy Industrial Zone",
      description: "A wide high-compressive warehouse floor slab designed to sustain heavy loaded forklifts and large logistics flatbed truck vibration loads without micro-fissure damage.",
      architectSpec: "Constructed utilizing high strength 42.5R rapid-hardening cement, continuous Y12 rebar grid support, and thick structural poly-membrane underlying wraps.",
      clientReview: "Despite massive axle loads of our trucks, the logistics concrete floor slabs show zero cracking. Impeccable specs.",
      materialsNeeded: [
        { name: "Afrisam SupaSet All-Purpose Cement (50kg)", qty: 120, price: 115, brand: "Afrisam" },
        { name: "Sintered Masonry Drill Bits Pack", qty: 5, price: 185, brand: "Ruwag" }
      ],
      mainImg: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
      stats: [
        { label: "Slab Thickness", value: "200 mm" },
        { label: "Concrete Grade", value: "35 MPa" }
      ],
      likes: 64
    }
  ];

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleLike = (id: string) => {
    setLikedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const addProjectMaterialsToCart = (item: GalleryItem) => {
    item.materialsNeeded.forEach(mat => {
      onAddSpecialItems(mat.name, mat.qty, mat.price, mat.brand);
    });
    setCartSuccessMsg(`Added all materials for "${item.title}" to your Quote Cart!`);
    setTimeout(() => {
      setCartSuccessMsg(null);
    }, 4000);
  };

  const filteredItems = selectedCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-8 animate-fadeIn text-xs" id="inspiration-gallery-view">
      
      {/* HEADER SECTION */}
      <div className="bg-gradient-to-br from-slate-900 to-[#004C97] text-white p-7 md:p-10 rounded-3xl relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Compass className="w-48 h-48 rotate-45" />
        </div>
        
        <div className="max-w-2xl space-y-3 relative z-10">
          <span className="bg-[#F7941D] text-white text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5 w-fit">
            <Sparkles className="w-3.5 h-3.5 animate-spin" /> Eswatini Builder Showcase
          </span>
          <h2 className="text-xl md:text-3.5xl font-black tracking-tight leading-none text-white font-sans uppercase">
            Project Inspiration Gallery
          </h2>
          <p className="text-slate-200 text-xs leading-relaxed max-w-xl">
            Explore beautifully executed residential and commercial projects across Ezulwini, Mbabane, and Matsapha. Review raw material recipes, structural blueprints, and append necessary products directly to your quotation cart in a single click.
          </p>
        </div>

        {/* Global Moodboard Counts */}
        <div className="flex gap-4 mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-350">
          <div>
            My Moodboard: <strong className="text-white text-xs">{bookmarkedIds.length} Projects Saved</strong>
          </div>
          <div>
            Liked Inspiration: <strong className="text-[#F7941D] text-xs">{likedIds.length} Upvoted</strong>
          </div>
        </div>
      </div>

      {cartSuccessMsg && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold leading-relaxed flex items-center justify-between animate-bounce">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{cartSuccessMsg}</span>
          </div>
          <button 
            onClick={() => setCartSuccessMsg(null)}
            className="text-emerald-700 hover:text-emerald-900 font-mono text-xs px-2"
          >
            ×
          </button>
        </div>
      )}

      {/* FILTER CHIPS ROW */}
      <section className="space-y-3">
        <h4 className="font-extrabold uppercase text-gray-400 text-[10px] tracking-widest">
          Filter Project Visuals
        </h4>
        <div className="flex flex-wrap gap-2 pb-1 bg-gray-50 p-2 rounded-2xl border border-gray-150">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all border ${
                  isActive 
                    ? "bg-[#004C97] text-white border-[#004C97] shadow" 
                    : "bg-white text-gray-600 border-gray-200 hover:text-[#004C97] hover:border-[#004C97]"
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const isLiked = likedIds.includes(item.id);
          const isBookmarked = bookmarkedIds.includes(item.id);
          const hasBeforeAfter = item.category === "before_after" && item.additionalImg;
          const showAfter = showAfterImg[item.id] !== false; // defaults to true (After)

          return (
            <div 
              key={item.id} 
              className="bg-white border border-gray-200 hover:border-blue-150 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-all group"
              id={`gallery-item-${item.id}`}
            >
              {/* IMAGE HEADER WITH CONTROLS */}
              <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
                <img 
                  src={hasBeforeAfter ? (showAfter ? item.mainImg : item.additionalImg) : item.mainImg} 
                  alt={item.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/35 p-4 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-between items-center w-full pointer-events-auto">
                    <span className="bg-[#004C97] text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                      {item.categoryLabel}
                    </span>
                    
                    {/* Save / Like tools */}
                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => toggleLike(item.id)}
                        className={`p-1.5 rounded-full shadow transition-colors cursor-pointer ${isLiked ? 'bg-red-500 text-white' : 'bg-white/80 hover:bg-white text-gray-700'}`}
                        title="Like Project"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                      </button>
                      <button 
                        onClick={() => toggleBookmark(item.id)}
                        className={`p-1.5 rounded-full shadow transition-colors cursor-pointer ${isBookmarked ? 'bg-[#F7941D] text-white' : 'bg-white/80 hover:bg-white text-gray-700'}`}
                        title="Save to Moodboard"
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>

                  <div className="pointer-events-auto flex justify-between items-end">
                    <span className="text-white font-mono text-[9.5px] font-bold flex items-center gap-1 drop-shadow-md">
                      <MapPin className="w-3 h-3 text-[#F7941D]" /> {item.location}
                    </span>

                    {/* Lightbox Trigger */}
                    <button 
                      onClick={() => setLightboxItem(item)}
                      className="bg-white/95 text-gray-900 border border-gray-200 px-2.5 py-1 rounded-md text-[9px] font-bold shadow-sm flex items-center gap-1 hover:bg-white active:scale-95 transition-transform"
                    >
                      <Eye className="w-3 h-3" /> Full Specs
                    </button>
                  </div>
                </div>

                {/* Dynamic Before & After Slider Toggle */}
                {hasBeforeAfter && (
                  <div className="absolute top-12 left-3 bg-gray-900/90 text-white p-1 rounded-lg flex items-center gap-1 text-[9px] font-bold border border-gray-750">
                    <button 
                      onClick={() => setShowAfterImg(prev => ({...prev, [item.id]: false}))}
                      className={`px-1.5 py-0.5 rounded transition-colors ${!showAfter ? 'bg-[#F7941D] text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                      Before
                    </button>
                    <button 
                      onClick={() => setShowAfterImg(prev => ({...prev, [item.id]: true}))}
                      className={`px-1.5 py-0.5 rounded transition-colors ${showAfter ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                      After
                    </button>
                  </div>
                )}
              </div>

              {/* CARD DETAILS */}
              <div className="p-5 space-y-4 flex flex-col justify-between flex-grow">
                <div className="space-y-2">
                  <h3 className="font-black text-gray-900 text-sm leading-snug tracking-tight font-sans">
                    {item.title}
                  </h3>
                  <p className="text-gray-550 text-[11px] leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                  
                  {/* Stats chips */}
                  <div className="flex gap-2.5 pt-1.5 border-t border-gray-100 font-sans">
                    {item.stats.map((stat, sIdx) => (
                      <div key={sIdx} className="text-[10px]">
                        <span className="text-gray-400 block font-mono uppercase">{stat.label}</span>
                        <strong className="text-gray-800 text-[11px]">{stat.value}</strong>
                      </div>
                    ))}
                    <div className="text-[10px] ml-auto text-right">
                      <span className="text-gray-400 block font-mono uppercase">Votes</span>
                      <strong className="text-[#004C97]">{item.likes + (isLiked ? 1 : 0)} Likes</strong>
                    </div>
                  </div>
                </div>

                {/* Architect Spec callout */}
                <div className="bg-blue-50/50 border border-blue-100 p-3.5 rounded-xl space-y-1">
                  <span className="font-extrabold text-[10px] text-gray-800 uppercase flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#004C97]" /> SADC Architect Spec Choice:
                  </span>
                  <p className="text-gray-600 text-[10px] leading-relaxed font-sans line-clamp-2">
                    {item.architectSpec}
                  </p>
                </div>

                {/* Materials List and Callback Direct Addition */}
                <div className="pt-2 border-t border-gray-100 space-y-3.5">
                  <div className="space-y-1.5">
                    <span className="font-bold text-[10px] text-gray-400 uppercase tracking-widest block">Original Materials Recipe</span>
                    <div className="grid grid-cols-1 gap-1">
                      {item.materialsNeeded.map((mat, mIdx) => (
                        <div key={mIdx} className="flex justify-between items-center text-[10.5px] text-gray-750 font-sans">
                          <span className="truncate max-w-[180px]">• {mat.name}</span>
                          <span className="text-gray-500 font-medium">x{mat.qty} (E{(mat.qty * mat.price).toFixed(2)})</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => addProjectMaterialsToCart(item)}
                    className="w-full bg-gray-50 hover:bg-[#004C97]/5 border border-gray-200 text-[#004C97] py-2.5 rounded-xl text-center font-bold tracking-wide transition-all active:scale-98 flex justify-center items-center gap-1.5 cursor-pointer"
                  >
                    <span>Add Materials to Quote Cart</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </section>

      {/* BEFORE & AFTER PHOTO WORKBENCH COLLAGE NOTICE */}
      <section className="bg-amber-50/50 border border-amber-100 p-6 rounded-2xl flex flex-col md:flex-row gap-5 items-center">
        <RefreshCw className="w-10 h-10 text-[#F7941D] shrink-0 animate-spin" style={{ animationDuration: '8s' }} />
        <div className="space-y-1 text-center md:text-left">
          <h4 className="font-black text-gray-900 text-xs uppercase tracking-wider">Before & After Slider Guidelines</h4>
          <p className="text-gray-700 font-sans leading-relaxed text-[11px]">
            Have an outdated bathroom or uneven garden concrete patio? Select the <strong>Before & After</strong> filter tag above to view exact material calculations and structural changes done on residential properties across Central Matsapha. Use the dynamic buttons over the images to swipe between transformation states.
          </p>
        </div>
      </section>

      {/* FULL SPECTACULAR DETAIL LIGHTBOX MODAL */}
      {lightboxItem && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-gray-150 relative">
            
            {/* Close Button */}
            <button 
              onClick={() => setLightboxItem(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-800 font-mono text-lg font-black bg-gray-100 hover:bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
            >
              ×
            </button>

            <div className="text-xs space-y-4">
              <div>
                <span className="text-[#004C97] font-bold text-[9px] uppercase tracking-wider block font-mono">{lightboxItem.categoryLabel} Specifications</span>
                <h3 className="text-lg md:text-xl font-black text-gray-900 mt-1">{lightboxItem.title}</h3>
                <span className="text-gray-500 font-bold flex items-center gap-1 mt-0.5"><MapPin className="w-3.5 h-3.5 text-[#F7941D]" /> {lightboxItem.location}</span>
              </div>

              {/* Spectacular Large Image */}
              <div className="rounded-2xl overflow-hidden aspect-video bg-gray-100 relative">
                <img 
                  src={lightboxItem.mainImg} 
                  alt={lightboxItem.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-gray-900">Project Overview</h4>
                <p className="text-gray-650 font-sans leading-relaxed text-[11.5px]">{lightboxItem.description}</p>
              </div>

              {/* Review block */}
              <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-1 relative">
                <span className="text-orange-500 text-lg absolute -top-1 left-2">“</span>
                <p className="text-gray-700 italic font-sans text-[11px] pl-3 leading-relaxed">
                  {lightboxItem.clientReview}
                </p>
                <div className="text-right text-[10px] text-gray-400 font-bold block">
                  — Verified Homeowner, {lightboxItem.location}
                </div>
              </div>

              {/* Architect Deep Specifications */}
              <div className="bg-blue-50/60 border border-blue-150 p-4 rounded-2xl space-y-2">
                <h4 className="font-extrabold text-blue-900 text-[11px] flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#004C97]" /> SANS/SADC Structural Architect Directives
                </h4>
                <p className="text-gray-700 font-sans text-[11px] leading-relaxed">
                  {lightboxItem.architectSpec}
                </p>
              </div>

              {/* CTA direct integration button */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    addProjectMaterialsToCart(lightboxItem);
                    setLightboxItem(null);
                  }}
                  className="flex-1 bg-[#004C97] hover:bg-[#003c78] text-white py-3.5 rounded-xl font-bold tracking-wide text-center uppercase shadow active:scale-98 transition-all cursor-pointer"
                >
                  Confirm & Add Total Recipe to Cart
                </button>
                <button
                  onClick={() => setLightboxItem(null)}
                  className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold transition-all text-center cursor-pointer"
                >
                  Close Specification
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
