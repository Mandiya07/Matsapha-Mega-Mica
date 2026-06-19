import React, { useState, useEffect } from "react";
import { 
  X, Award, FileSpreadsheet, ShieldAlert, Heart, ClipboardPlus, RefreshCw, 
  Play, Pause, Volume2, ChevronLeft, ChevronRight, Info, HelpCircle, Send, 
  Star, Check, Download, ZoomIn, ZoomOut, CheckCircle, AlertTriangle 
} from "lucide-react";
import { Product } from "../types";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToQuote: (product: Product, quantity: number) => void;
  onAddToWishlist: (product: Product) => void;
  wishlisted: boolean;
  onViewProduct: (product: Product) => void;
  allProducts: Product[];
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToQuote,
  onAddToWishlist,
  wishlisted,
  onViewProduct,
  allProducts
}: ProductDetailModalProps) {
  // --- Active Media states ---
  const [activeMedia, setActiveMedia] = useState<"gallery" | "360" | "video">("gallery");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // --- Zoom Lightbox states ---
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomOffset, setZoomOffset] = useState({ x: 0, y: 0 });
  const [isDraggingZoom, setIsDraggingZoom] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // --- 360 Rotation State ---
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState(false);

  // --- Simulated Video Player states ---
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(30);
  const [isVideoMuted, setIsVideoMuted] = useState(false);

  // --- Interactive Variants and Ordering states ---
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // --- Active tab for product specifications ---
  const [activeDetailTab, setActiveDetailTab] = useState<"specs" | "features" | "install" | "safety">("specs");

  // --- Interactive Frequently Bought Together (Bundles) ---
  const [isBundleItem1Checked, setIsBundleItem1Checked] = useState(true);
  const [isBundleItem2Checked, setIsBundleItem2Checked] = useState(true);
  const [bundleSuccessMsg, setBundleSuccessMsg] = useState(false);

  // --- Interactive Reviews states ---
  const [reviewsList, setReviewsList] = useState<any[]>([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewRole, setReviewRole] = useState("Local Contractor");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewContent, setReviewContent] = useState("");
  const [isReviewSubmitting, setIsReviewSubmitting] = useState(false);

  // --- Interactive Q&A states ---
  const [questionsList, setQuestionsList] = useState<any[]>([]);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [isQuestionSubmitting, setIsQuestionSubmitting] = useState(false);

  // --- Load seed details on startup or product change ---
  const dynamicGallery = product.galleryUrls && product.galleryUrls.length > 0
    ? product.galleryUrls
    : [
        product.image,
        "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400"
      ];

  const dynamicSizes = product.sizes && product.sizes.length > 0
    ? product.sizes
    : product.category === "Cement"
      ? [
          { label: '50kg Standard Bag', priceAdjustment: 0 },
          { label: '25kg Handy Bag', priceAdjustment: -45 },
          { label: '10kg Sample Box', priceAdjustment: -75 }
        ]
      : product.category === "Water Tanks"
        ? [
            { label: '5000L Vertical Tank', priceAdjustment: 0 },
            { label: '2500L Slender Tank', priceAdjustment: -2450 },
            { label: '1000L Compact Tank', priceAdjustment: -4200 }
          ]
        : product.category === "Power Tools"
          ? [
              { label: 'Standard Pack', priceAdjustment: 0 },
              { label: 'SADC Contractor Fleet Pack (3 Units)', priceAdjustment: 2300 },
              { label: 'Eco Repair Toolset Bundle', priceAdjustment: 350 }
            ]
          : [
              { label: 'Standard Size', priceAdjustment: 0 },
              { label: 'Medium Volume', priceAdjustment: -15 },
              { label: 'Bulk Yard Box', priceAdjustment: 120 }
            ];

  const dynamicColors = product.colors && product.colors.length > 0
    ? product.colors
    : product.category === "Paint"
      ? [
          { name: "Classic White-Wash", hex: "#FDFDFD" },
          { name: "Ochre Earth Matte", hex: "#D9A05B" },
          { name: "Storm SADC Slate", hex: "#5C6B73" }
        ]
      : product.category === "Water Tanks"
        ? [
            { name: "JoJo Guard Green", hex: "#2E5B3D" },
            { name: "Sunset Sandstone", hex: "#D4A373" },
            { name: "Industrial Charcoal", hex: "#2B2D42" }
          ]
        : [
            { name: "Standard Metallic Finish", hex: "#8D99AE" },
            { name: "Premium Yard Orange Accent", hex: "#F7941D" }
          ];

  const dynamicVariants = product.variants && product.variants.length > 0
    ? product.variants
    : [
        "SADC Commercial StandardGrade",
        "Mica Heavy-Duty Professional"
      ];

  // Base price adjusted for active size and variant selections
  const finalPriceAdjusted = Math.max(10, product.price + dynamicSizes[selectedSizeIndex].priceAdjustment + (selectedVariantIndex * 150));

  // Companion products for Bundle selection based on the specific category
  const bundleCompanions = product.category === "Cement"
    ? [
        { id: "B-C1", name: "Premium Builders Grit Sand (1-Ton Load)", price: 340, brand: "Aggregates" },
        { id: "B-C2", name: "Ruwag Premium Masonry Trowel 280mm", price: 185, brand: "Ruwag" }
      ]
    : product.category === "Water Tanks"
      ? [
          { id: "B-S1", name: "Pedrollo PKm 60 Booster pump 0.5HP", price: 1890, brand: "Pedrollo" },
          { id: "B-S2", name: "High-Strength PVC Outlet Valve Fitting 110mm", price: 95, brand: "SADC Pipes" }
        ]
      : [
          { id: "B-O1", name: "High-Tensile Galvanized Steel Nails (1kg)", price: 85, brand: "Ruwag" },
          { id: "B-O2", name: "SADC Yellow Polyethylene Hard-Hat Shield", price: 135, brand: "Safety" }
        ];

  // Calculated bundle values
  const companion1Price = bundleCompanions[0].price;
  const companion2Price = bundleCompanions[1].price;
  const bundleTotalPrice = finalPriceAdjusted + (isBundleItem1Checked ? companion1Price : 0) + (isBundleItem2Checked ? companion2Price : 0);
  const bundleDiscountSavings = isBundleItem1Checked && isBundleItem2Checked ? Math.round(bundleTotalPrice * 0.08) : 0; // 8% bundle savings

  // Retrieve matching products for "Similar Products"
  const similarProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Related products
  const relatedProducts = allProducts
    .filter(p => p.brand === product.brand && p.id !== product.id)
    .slice(0, 2);

  // Initialize interactive dynamic lists on product change
  useEffect(() => {
    // Standard Reviews
    setReviewsList(product.reviews || [
      {
        id: "r-1",
        author: "Mandla Simelane",
        role: "Contractor, Simelane Builders",
        rating: 5,
        date: "2026-05-15",
        content: `Outstanding structural quality. We used this for our foundation pours in the Matsapha Commercial Hub and the result exceeded our load testing. Highly recommend standard stockpiling!`,
        helpfulCount: 14
      },
      {
        id: "r-2",
        author: "Sarah Dlamini",
        role: "Home DIYer",
        rating: 4,
        date: "2026-06-02",
        content: `Very robust outer packing and simple instructions. Kept in our storage shed over a damp week and lived up to its dry warranty description perfectly. Useful guide layout!`,
        helpfulCount: 6
      }
    ]);

    // Standard Q&As
    setQuestionsList(product.questions || [
      {
        id: "q-1",
        question: "Is this class compliant with regional Eswatini/SADC construction codes?",
        author: "Themba M.",
        date: "2026-04-10",
        answer: "Yes, this product is certified under SANS 50197 guidelines and is fully compliant to exceed Eswatini national engineering tolerances.",
        answerAuthor: "Matsapha Quality Controller"
      },
      {
        id: "q-2",
        question: "What is the recommended storage horizon to prevent moisture hardening?",
        author: "Zama G.",
        date: "2026-05-24",
        answer: "We recommend storing off direct concrete floorings, preferably on wooden storage pallets, in a dry weatherproof bay for up to 6 months.",
        answerAuthor: "Mega Mica Yard Master"
      }
    ]);

    // Reset view states
    setActiveImageIndex(0);
    setActiveMedia("gallery");
    setRotationAngle(0);
    setIsAutoSpinning(false);
    setSelectedSizeIndex(0);
    setSelectedColorIndex(0);
    setSelectedVariantIndex(0);
    setQuantity(1);
  }, [product]);

  // Automated 360 Spin system
  useEffect(() => {
    let interval: any;
    if (isAutoSpinning && activeMedia === "360") {
      interval = setInterval(() => {
        setRotationAngle(prev => (prev + 10) % 360);
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isAutoSpinning, activeMedia]);

  // Handle standard Quotation insertion
  const handleAddToQuoteAction = () => {
    const updatedProduct = {
      ...product,
      price: finalPriceAdjusted,
      name: `${product.name} (${dynamicSizes[selectedSizeIndex].label} - ${dynamicColors[selectedColorIndex].name})`
    };
    onAddToQuote(updatedProduct, quantity);
    setToastMessage(`✓ Added ${quantity}x ${updatedProduct.name} to your custom quote cart!`);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  // Handle Frequently Bought Together Bundle add
  const handleAddBundleToQuote = () => {
    // Add primary item
    const mainItem = {
      ...product,
      price: finalPriceAdjusted,
      name: `${product.name} (${dynamicSizes[selectedSizeIndex].label})`
    };
    onAddToQuote(mainItem, 1);

    // Add selected companions
    if (isBundleItem1Checked) {
      onAddToQuote({
        id: bundleCompanions[0].id,
        name: bundleCompanions[0].name,
        brand: bundleCompanions[0].brand,
        category: product.category,
        description: "Companion item in bundle option pack.",
        price: companion1Price,
        rating: 5,
        reviewsCount: 3,
        availability: "In Stock",
        image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=150"
      }, 1);
    }

    if (isBundleItem2Checked) {
      onAddToQuote({
        id: bundleCompanions[1].id,
        name: bundleCompanions[1].name,
        brand: bundleCompanions[1].brand,
        category: product.category,
        description: "Companion utility item in bundle pack.",
        price: companion2Price,
        rating: 5,
        reviewsCount: 1,
        availability: "In Stock",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=150"
      }, 1);
    }

    setBundleSuccessMsg(true);
    setTimeout(() => setBundleSuccessMsg(false), 3000);
  };

  // Add a new product review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewContent) return;
    setIsReviewSubmitting(true);

    setTimeout(() => {
      const newReview = {
        id: `r-usr-${Date.now()}`,
        author: reviewName,
        role: reviewRole,
        rating: reviewRating,
        date: new Date().toISOString().split('T')[0],
        content: reviewContent,
        helpfulCount: 0
      };

      setReviewsList([newReview, ...reviewsList]);
      setReviewName("");
      setReviewContent("");
      setIsReviewSubmitting(false);
      setToastMessage("✓ Thank you! Your review has been added to our catalog successfully.");
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 2500);
    }, 800);
  };

  // Helpful reviews vote
  const handleVoteHelpfulReview = (id: string) => {
    setReviewsList(prev => prev.map(rev => 
      rev.id === id ? { ...rev, helpfulCount: rev.helpfulCount + 1 } : rev
    ));
  };

  // Ask a new Question
  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText) return;
    setIsQuestionSubmitting(true);

    setTimeout(() => {
      const userQStr = newQuestionText;
      const newQuestion = {
        id: `q-usr-${Date.now()}`,
        question: userQStr,
        author: "Guest Builder",
        date: new Date().toISOString().split('T')[0],
        answer: undefined
      };

      setQuestionsList(prev => [newQuestion, ...prev]);
      setNewQuestionText("");
      setIsQuestionSubmitting(false);

      // Simulate a smart delay of staff answering automatically!
      setTimeout(() => {
        setQuestionsList(currentQuestions => {
          return currentQuestions.map(itm => {
            if (itm.question === userQStr) {
              return {
                ...itm,
                answer: "Thank you for asking! Our yard and logistics supervisors are reviewing your query. We will publish standard answer guidance shortly, or you can call us directly on (+268) 2518 4000.",
                answerAuthor: "Matsapha Yard Supervisor"
              };
            }
            return itm;
          });
        });
      }, 3500);

    }, 800);
  };

  // --- Zoom Lightbox Interaction Handlers ---
  const handleOpenZoom = () => {
    setZoomScale(1.8);
    setZoomOffset({ x: 0, y: 0 });
    setIsZoomOpen(true);
  };

  const handleZoomIn = () => setZoomScale(prev => Math.min(prev + 0.4, 4));
  const handleZoomOut = () => setZoomScale(prev => Math.max(prev - 0.4, 1));
  const handleZoomReset = () => {
    setZoomScale(1);
    setZoomOffset({ x: 0, y: 0 });
  };

  const handleZoomMouseDown = (e: React.MouseEvent) => {
    setIsDraggingZoom(true);
    setDragStart({ x: e.clientX - zoomOffset.x, y: e.clientY - zoomOffset.y });
  };

  const handleZoomMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingZoom) return;
    setZoomOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleZoomMouseUp = () => setIsDraggingZoom(false);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto" id="product-detail-backdrop">
      <div 
        className="bg-white rounded-2xl w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-100 relative animate-scaleIn flex flex-col"
        id="product-detail-modal-body"
      >
        
        {/* TOP COMPACT TITLE BAR */}
        <div className="flex justify-between items-center bg-gray-50 border-b border-gray-200 px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase bg-[#004C97]/10 text-[#004C97] px-2.5 py-1 rounded-md font-bold tracking-wider">
              {product.brand} Catalogue
            </span>
            <span className="text-gray-300">/</span>
            <span className="text-[10.5px] font-semibold text-gray-500 font-mono">Product ID: {product.id}</span>
          </div>

          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-200 text-gray-700 rounded-full transition-all cursor-pointer hover:rotate-90 duration-200"
            title="Return to products"
            id="modal-close-toolbar-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NOTIFICATION TOAST OVERLAY */}
        {showSuccessToast && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-55 max-w-md w-full bg-slate-900 text-white rounded-xl shadow-2xl p-4 flex items-center justify-between animate-slideUp gap-3 border border-gray-800">
            <p className="text-xs font-semibold">{toastMessage}</p>
            <button onClick={() => setShowSuccessToast(false)} className="text-[#F7941D] text-xs font-black p-1 hover:text-white">✕</button>
          </div>
        )}

        <div className="p-4 sm:p-6 lg:p-8 space-y-8 flex-1">
          
          {/* PRIMARY DETAIL CONTENT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT AREA: INTERACTIVE MEDIA COMPLEX (Spans 6) */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Main Media Viewer Frame */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden relative" style={{ height: "360px" }}>
                
                {/* 1. MEDIA VIEW: PHOTO GALLERY */}
                {activeMedia === "gallery" && (
                  <div className="w-full h-full flex flex-col justify-between p-4 relative group">
                    <img 
                      src={dynamicGallery[activeImageIndex]} 
                      alt={`${product.name} View ${activeImageIndex + 1}`}
                      className="w-full h-full object-contain cursor-zoom-in transition-transform duration-300 hover:scale-105"
                      onClick={handleOpenZoom}
                      style={{ maxHeight: "280px" }}
                    />
                    
                    {/* Hover Zoom Prompt Badge */}
                    <button 
                      onClick={handleOpenZoom}
                      className="absolute bottom-3 right-3 bg-white/95 hover:bg-white text-gray-800 text-[10px] font-bold p-2.5 rounded-lg shadow border border-gray-100 flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-[#004C97]" />
                      <span>Click to Zoom & Inspect</span>
                    </button>

                    {/* Navigation buttons inside main preview */}
                    <button 
                      onClick={() => setActiveImageIndex(prev => (prev - 1 + dynamicGallery.length) % dynamicGallery.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-gray-700 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setActiveImageIndex(prev => (prev + 1) % dynamicGallery.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-gray-700 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* 2. MEDIA VIEW: 360 INTERACTIVE ROTATE */}
                {activeMedia === "360" && (
                  <div className="w-full h-full flex flex-col justify-between p-6 items-center bg-[#EAECEF] relative">
                    <div className="flex-1 flex items-center justify-center pt-4">
                      <img 
                        src={product.image} 
                        alt="360 rotation view" 
                        style={{
                          transform: `rotateY(${rotationAngle}deg)`,
                          maxWidth: "220px",
                          maxHeight: "200px"
                        }}
                        className="object-contain transition-transform duration-100 filter drop-shadow-xl"
                      />
                    </div>
                    
                    {/* Auto playing spinning status visual circle */}
                    <div className="absolute right-4 top-4 flex items-center gap-2">
                      {isAutoSpinning && (
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                        </span>
                      )}
                      <span className="text-[9px] uppercase font-bold font-mono text-gray-500">Spin angle: {rotationAngle}°</span>
                    </div>

                    <div className="w-full space-y-3 bg-white/95 p-3 rounded-xl border border-gray-150 relative z-10 shadow-sm">
                      <div className="flex items-center justify-between text-[10px] font-bold text-gray-650 uppercase">
                        <span>Drag Slider to Spin 360°</span>
                        <button 
                          onClick={() => setIsAutoSpinning(!isAutoSpinning)}
                          className={`px-3 py-1 rounded text-[9.5px] font-sans font-extrabold flex items-center gap-1 cursor-pointer transition-colors ${
                            isAutoSpinning ? "bg-amber-100 text-amber-700 border border-amber-200" : "bg-[#004C97] text-white"
                          }`}
                        >
                          <RefreshCw className={`w-3 h-3 ${isAutoSpinning ? "animate-spin" : ""}`} />
                          {isAutoSpinning ? "Pause AutoSpin" : "Auto Spin"}
                        </button>
                      </div>
                      <input 
                        type="range" min="0" max="360" step="10"
                        value={rotationAngle}
                        onChange={(e) => {
                          setRotationAngle(Number(e.target.value));
                          setIsAutoSpinning(false); // Stop autospin if user drags manual control
                        }}
                        className="w-full accent-[#004C97]"
                      />
                      <div className="flex justify-between items-center">
                        <button 
                          onClick={() => { setRotationAngle(prev => (prev - 30 + 360) % 360); setIsAutoSpinning(false); }}
                          className="p-1 px-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] rounded font-bold cursor-pointer"
                        >
                          ◀ Left
                        </button>
                        <span className="text-gray-400 text-[8.5px] uppercase font-bold font-mono">3D Axis Rotator</span>
                        <button 
                          onClick={() => { setRotationAngle(prev => (prev + 30) % 360); setIsAutoSpinning(false); }}
                          className="p-1 px-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] rounded font-bold cursor-pointer"
                        >
                          Right ▶
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. MEDIA VIEW: SIMULATED DYNAMIC VIDEO PLAYER */}
                {activeMedia === "video" && (
                  <div className="w-full h-full flex flex-col justify-between bg-zinc-950 p-4 text-white relative">
                    
                    {/* Simulated Content Screen rendering vector overlay when paused, active visualizer when playing */}
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 relative">
                      <div className="absolute inset-0 bg-[#004C97]/5 pointer-events-none"></div>
                      
                      {isVideoPlaying ? (
                        <div className="space-y-4 animate-fadeIn">
                          <div className="w-16 h-16 rounded-full bg-[#F7941D]/25 mx-auto flex items-center justify-center animate-pulse">
                            <Play className="w-8 h-8 text-[#F7941D] fill-[#F7941D]" />
                          </div>
                          <div>
                            <h5 className="font-bold text-xs uppercase text-[#F7941D]">Streaming Product Tour Video</h5>
                            <p className="text-[10px] text-zinc-400 mt-1 max-w-[280px]">Demonstrating {product.name} physical mechanics, SADC load limits, and yard usage highlights.</p>
                          </div>
                          {/* Animated waves to simulate playback */}
                          <div className="flex justify-center items-end gap-1 h-6">
                            {[2, 4, 3, 5, 2, 6, 4, 2, 4].map((v, idx) => (
                              <div 
                                key={idx} 
                                className="bg-[#004C97] w-1 rounded-sm animate-pulse" 
                                style={{ height: `${v * 4}px`, animationDelay: `${idx * 150}ms` }}
                              ></div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3 animate-fadeIn">
                          <button 
                            onClick={() => setIsVideoPlaying(true)}
                            className="w-14 h-14 bg-[#F7941D] hover:bg-[#e08412] text-white rounded-full flex items-center justify-center cursor-pointer shadow-lg mx-auto transition-transform hover:scale-110 active:scale-95"
                          >
                            <Play className="w-6 h-6 fill-white ml-1" />
                          </button>
                          <div>
                            <h4 className="font-bold text-xs text-white">Watch {product.brand} Official Tour</h4>
                            <span className="text-[9.5px] text-zinc-400 uppercase tracking-widest font-mono">Length: 01:45 • Custom Playback</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Video Player Control Deck */}
                    <div className="bg-zinc-900 border border-zinc-800 p-2.5 rounded-xl space-y-2 relative z-10">
                      <div className="flex items-center justify-between text-[10px]">
                        
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => setIsVideoPlaying(!isVideoPlaying)} 
                            className="p-1 text-[#F7941D] hover:text-white transition-colors"
                          >
                            {isVideoPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                          </button>
                          
                          <button 
                            onClick={() => setIsVideoMuted(!isVideoMuted)}
                            className="p-1 text-zinc-400 hover:text-white"
                          >
                            <Volume2 className={`w-4 h-4 ${isVideoMuted ? "opacity-30" : ""}`} />
                          </button>
                        </div>

                        <span className="font-mono text-[9px] text-zinc-400">
                          {Math.floor((105 * (videoProgress / 100)) / 60)}:
                          {String(Math.floor((105 * (videoProgress / 100)) % 60)).padStart(2, "0")} / 01:45
                        </span>
                      </div>

                      {/* Seek slider */}
                      <input 
                        type="range" min="0" max="100" 
                        value={videoProgress}
                        onChange={(e) => setVideoProgress(Number(e.target.value))}
                        className="w-full accent-[#F7941D]"
                      />
                    </div>

                  </div>
                )}

              </div>

              {/* Media Switcher Buttons Container */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "gallery", label: "🖼️ High-Res Photo Gallery" },
                  { id: "360", label: "🔄 360° Spin Model" },
                  { id: "video", label: "🎥 HD video Tour" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveMedia(tab.id as any)}
                    className={`p-2.5 rounded-xl text-[10.5px] font-bold text-center border cursor-pointer uppercase transition-colors font-mono ${
                      activeMedia === tab.id
                        ? "bg-[#004C97] text-white border-[#004C97]"
                        : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Photo Thumbnails selector (Only triggers/shows when activeMedia === "gallery") */}
              {activeMedia === "gallery" && (
                <div className="flex gap-2 items-center justify-center p-2.5 bg-gray-50 rounded-xl border border-gray-150">
                  {dynamicGallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-14 h-14 rounded-lg border overflow-hidden p-1 bg-white cursor-pointer transition-all ${
                        activeImageIndex === idx 
                          ? "border-[#F7941D] ring-2 ring-[#F7941D]/20 shadow-sm" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <img src={imgUrl} alt="Thumbnail view" className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              )}

            </div>

            {/* RIGHT AREA: PRODUCT TITLE, DYNAMIC MATRICES SELECTOR & ATB ACTIONS (Spans 6) */}
            <div className="lg:col-span-6 space-y-5">
              
              <div>
                <span className="bg-[#F7941D]/10 text-[#F7941D] text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider font-mono">
                  {product.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-2 leading-none">{product.name}</h3>
                
                <div className="flex items-center gap-4 mt-2.5">
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                    {"★".repeat(Math.round(product.rating))}
                    {"☆".repeat(5 - Math.round(product.rating))}
                    <span className="ml-1.5 text-gray-500 text-[11px] font-semibold">({reviewsList.length} user reviews)</span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <div className="flex items-center gap-1 text-emerald-600 font-bold text-[10.5px] uppercase font-mono">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                    <span>{product.stockCount || 450} Units available (Aisle 4, Bay B)</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block font-mono">Dynamic Store Rate:</span>
                  <p className="text-2xl font-black text-[#004C97] font-mono">
                    E{finalPriceAdjusted.toLocaleString()} <span className="text-xs font-normal text-gray-500">incl. VAT</span>
                  </p>
                </div>
                
                {/* Wishlist toggle block */}
                <button
                  type="button"
                  onClick={() => onAddToWishlist(product)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                    wishlisted 
                      ? "bg-red-50 text-red-600 border-red-200" 
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-red-500 text-red-500" : ""}`} />
                  <span>{wishlisted ? "Added to Wishlist" : "Wishlist Bookmark"}</span>
                </button>
              </div>

              {/* SELECTABLE SIZE CHIPS (Updates prices!) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="text-gray-400 font-bold uppercase tracking-wider">Configure Available Size Option:</span>
                  <span className="text-[#004C97] font-bold font-mono text-[10px]">{dynamicSizes[selectedSizeIndex].label}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {dynamicSizes.map((sz, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        selectedSizeIndex === idx
                          ? "bg-[#004C97]/5 text-[#004C97] border-[#004C97] ring-2 ring-[#004C97]/10 font-bold"
                          : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span>{sz.label}</span>
                      {sz.priceAdjustment !== 0 && (
                        <span className="text-[9.5px] ml-1 font-mono text-amber-600">
                          ({sz.priceAdjustment > 0 ? `+E${sz.priceAdjustment}` : `-E${Math.abs(sz.priceAdjustment)}`})
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* SELECTABLE COLOR PATHS */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="text-gray-400 font-bold uppercase tracking-wider">Select Available Color Palette:</span>
                  <span className="text-[#004C97] font-bold text-[10px] uppercase font-mono">{dynamicColors[selectedColorIndex].name}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {dynamicColors.map((color, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`flex items-center gap-2 p-1.5 pr-3 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
                        selectedColorIndex === idx
                          ? "border-gray-800 bg-gray-50 ring-2 ring-gray-200 font-bold"
                          : "border-gray-200 bg-white hover:border-gray-300"
                      }`}
                    >
                      <span 
                        className="w-4 h-4 rounded-full border border-gray-350 block" 
                        style={{ backgroundColor: color.hex }}
                      ></span>
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* SELECTABLE VARIANTS DROPDOWN */}
              <div className="space-y-2">
                <label className="text-[10.5px] text-gray-400 font-bold uppercase tracking-wider block">Choose Heavy-Duty Variant Version:</label>
                <select
                  value={selectedVariantIndex}
                  onChange={(e) => setSelectedVariantIndex(Number(e.target.value))}
                  className="w-full bg-white border border-gray-200 p-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#004C97]"
                >
                  {dynamicVariants.map((variant, idx) => (
                    <option key={idx} value={idx}>
                      {variant} {idx > 0 ? "(+E150 Ultimate Structural Grade)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* ADD TO QUOTE ACTION BOX */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                
                {/* Quantity adjustments */}
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shrink-0">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-black cursor-pointer transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-mono text-xs font-bold text-gray-850 min-w-[36px] text-center">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-black cursor-pointer transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToQuoteAction}
                  className="flex-1 bg-[#004C97] hover:bg-[#003c78] text-white p-3 rounded-xl text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer shadow-md"
                >
                  <ClipboardPlus className="w-4 h-4 text-[#F7941D]" />
                  <span>Request Quote for item setup</span>
                </button>
              </div>

            </div>

          </div>

          {/* TABBED SPECIFICATIONS & SAFETY DOCUMENTS DATA */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            
            {/* Headers selectors */}
            <div className="bg-gray-55 border-b border-gray-200 flex overflow-x-auto divide-x divide-gray-200">
              {[
                { id: "specs", label: "📋 Specifications", icon: FileSpreadsheet },
                { id: "features", label: "✨ Features & Applications", icon: Award },
                { id: "install", label: "🛠️ Installation Guides", icon: Info },
                { id: "safety", label: "⚠️ SDS & Safety Sheet", icon: ShieldAlert }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveDetailTab(tab.id as any)}
                    className={`flex items-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider transition-all min-w-[170px] shrink-0 cursor-pointer ${
                      activeDetailTab === tab.id
                        ? "bg-white text-[#004C97] border-t-2 border-[#F7941D]"
                        : "text-gray-500 hover:text-gray-850 bg-gray-50/50"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#F7941D]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Switchable Bodies viewport */}
            <div className="p-6 text-xs text-gray-700 leading-relaxed">
              
              {activeDetailTab === "specs" && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="font-extrabold text-gray-900 border-b border-gray-150 pb-2 flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
                    <CheckCircle className="w-4 h-4 text-emerald-600" /> Key Technical Parameters
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.specifications?.map((spec, i) => (
                      <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 bg-gray-50/20 px-3 rounded">
                        <span className="text-gray-500 font-semibold">{spec.key}</span>
                        <strong className="text-gray-900 font-mono text-right">{spec.value}</strong>
                      </div>
                    )) || (
                      <div className="py-2 text-gray-400 italic">No exact parameter specs provided by brand. Refer to customer support.</div>
                    )}
                  </div>

                  {/* Standard technical datasheet download trigger */}
                  <div className="pt-2">
                    <p className="text-gray-500 text-[11px] mb-2 font-mono">SADC Standard: SANS 50197 concrete mix limits approved.</p>
                    <button className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold p-2 rounded-lg cursor-pointer">
                      <Download className="w-3.5 h-3.5 text-blue-600" />
                      <span>Download Technical Datasheet (PDF, 1.4 MB)</span>
                    </button>
                  </div>
                </div>
              )}

              {activeDetailTab === "features" && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-extrabold text-gray-900 border-b border-[#F7941D]/20 pb-2 flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
                        ★ Premium Product Features
                      </h4>
                      <ul className="space-y-2 mt-3 pl-1">
                        {(product.features && product.features.length > 0) ? (
                          product.features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#F7941D] font-bold">✓</span>
                              <span>{feat}</span>
                            </li>
                          ))
                        ) : (
                          [
                            "Engineered for heavy contractor or residential builder usage profile",
                            "Weatherproof exterior insulation coatings",
                            "SADC region long operational life-span standard guarantee",
                            "Rigid impact-resistant material build"
                          ].map((feat, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#F7941D] font-bold">✓</span>
                              <span>{feat}</span>
                            </li>
                          ))
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-gray-900 border-b border-[#F7941D]/20 pb-2 flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
                        📍 Recommended Applications
                      </h4>
                      <p className="mt-3">
                        {product.applications || `This product is ideal for residential renovation drops, building aggregates, DIY home restoration, warehouse installations, and local industrial trades.`}
                      </p>
                      
                      <div className="p-3 bg-blue-50/50 rounded-xl mt-3 border border-blue-100 flex gap-2 items-start text-blue-800">
                        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span className="text-[10.5px]">Matches perfectly with companion bulk aggregates or SADC fasteners for comprehensive work.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeDetailTab === "install" && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="font-extrabold text-gray-900 border-b border-gray-150 pb-2 flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
                    👷 Site Installation & Usage Guide
                  </h4>
                  <div className="p-4 bg-[#F2F6FA] border-l-4 border-[#004C97] text-gray-800 rounded-r-lg">
                    <p className="font-bold mb-1 text-gray-950">Expert Supervisor Advice:</p>
                    <p>{product.installationGuide || "Ensure the substrate foundation is fully scraped, leveled, and free of dirt aggregates. Dampen surfaces slightly for concrete aggregate mixes. For power tools, wear security goggles and anchor fasteners cleanly."}</p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold p-2 rounded-lg cursor-pointer">
                      <Download className="w-3.5 h-3.5 text-blue-600" />
                      <span>Download Brand Installation Manual (PDF, 940 KB)</span>
                    </button>
                    <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold p-2 rounded-lg cursor-pointer">
                      <Download className="w-3.5 h-3.5 text-blue-600" />
                      <span>Download Warranty Registration Guide (PDF, 320 KB)</span>
                    </button>
                  </div>
                </div>
              )}

              {activeDetailTab === "safety" && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex gap-2 items-start p-3 bg-red-50/50 border border-red-200 rounded-lg text-red-900">
                    <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5 animate-bounce" />
                    <div>
                      <strong className="block text-red-950 text-[11px] uppercase tracking-wider">Safety Data sheet & Handling Instructions (Active SDS)</strong>
                      <p className="mt-1 text-xs">Always keep this product isolated out of reach from young children. Utilize SADC dustmasks and gloves when unloading cement composite aggregate packages or operating rotation cutting power grinding machinery.</p>
                    </div>
                  </div>

                  <div className="space-y-2 mt-2 pl-1">
                    <span className="font-bold text-gray-900 block">Required Protective Wear during handling:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[10.5px]">
                      {["😷 SADC Safety Mask", "🧤 Heavy Grit Gloves", "🥽 Splatter Goggles", "🥾 Steel-Cap Boots"].map((itm, i) => (
                        <div key={i} className="p-2 bg-gray-50 rounded-lg border border-gray-150 font-semibold">{itm}</div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold p-2 rounded-lg cursor-pointer">
                      <Download className="w-3.5 h-3.5 text-blue-600" />
                      <span>Download Safety Datasheet (.sds)</span>
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Warranty Footnote details banner */}
            <div className="bg-amber-500/10 p-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs leading-relaxed">
              <div className="flex gap-2 items-start text-amber-850">
                <Award className="w-5 h-5 text-[#F7941D] shrink-0 mt-0.5" />
                <div>
                  <strong>Official Yard Warranty:</strong>
                  <p className="text-gray-650">{product.warranty || "Standard 12 Months supplier quality assurance applies to all mechanical hardware components."}</p>
                </div>
              </div>
              <a href="#quote-cart" onClick={(e) => { e.preventDefault(); alert("Official warranty is statefully claimable via invoice validation code."); }} className="text-[#004C97] font-bold underline shrink-0 hover:text-blue-800">
                Warranty Claims & Help Desk →
              </a>
            </div>

          </div>

          {/* DYNAMIC FREQUENTLY BOUGHT TOGETHER SECTION */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
            <h4 className="text-xs uppercase font-extrabold text-[#004C97] tracking-widest flex items-center gap-1.5 font-mono">
              📦 Frequently Bought Together (Save 8% Bundle Discount!)
            </h4>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1">
                
                {/* Product 1: Core Product */}
                <div className="bg-white p-3.5 rounded-xl border border-gray-200 flex items-center gap-3 w-full sm:w-auto flex-1 min-w-[200px]">
                  <img src={product.image} alt={product.name} className="w-12 h-12 object-contain shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[8.5px] uppercase font-bold text-[#F7941D]">Active Product</span>
                    <h5 className="font-bold text-[11px] text-gray-800 truncate">{product.name}</h5>
                    <span className="font-mono text-[11px] font-extrabold text-[#004C97]">E{finalPriceAdjusted.toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-gray-400 font-extrabold text-lg text-center font-mono">+</div>

                {/* Product 2: Companion 1 */}
                <div className={`p-3.5 rounded-xl border flex items-center gap-3 w-full sm:w-auto flex-1 min-w-[200px] transition-all ${
                  isBundleItem1Checked ? "bg-white border-[#004C97]" : "bg-white/60 border-dashed border-gray-200 opacity-60"
                }`}>
                  <input 
                    type="checkbox" 
                    checked={isBundleItem1Checked} 
                    onChange={(e) => setIsBundleItem1Checked(e.target.checked)}
                    className="accent-[#004C97]"
                  />
                  <img src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=60" alt="Sand pack" className="w-12 h-12 object-contain shrink-0 rounded-lg" />
                  <div className="min-w-0">
                    <span className="text-[8.5px] uppercase font-bold text-gray-400">{bundleCompanions[0].brand}</span>
                    <h5 className="font-bold text-[11px] text-gray-800 truncate">{bundleCompanions[0].name}</h5>
                    <span className="font-mono text-[11px] font-extrabold text-[#004C97]">E{companion1Price}</span>
                  </div>
                </div>

                <div className="text-gray-400 font-extrabold text-lg text-center font-mono">+</div>

                {/* Product 3: Companion 2 */}
                <div className={`p-3.5 rounded-xl border flex items-center gap-3 w-full sm:w-auto flex-1 min-w-[200px] transition-all ${
                  isBundleItem2Checked ? "bg-white border-[#004C97]" : "bg-white/60 border-dashed border-gray-200 opacity-60"
                }`}>
                  <input 
                    type="checkbox" 
                    checked={isBundleItem2Checked} 
                    onChange={(e) => setIsBundleItem2Checked(e.target.checked)}
                    className="accent-[#004C97]"
                  />
                  <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=60" alt="Trowel" className="w-12 h-12 object-contain shrink-0 rounded-lg" />
                  <div className="min-w-0">
                    <span className="text-[8.5px] uppercase font-bold text-gray-400">{bundleCompanions[1].brand}</span>
                    <h5 className="font-bold text-[11px] text-gray-800 truncate">{bundleCompanions[1].name}</h5>
                    <span className="font-mono text-[11px] font-extrabold text-[#004C97]">E{companion2Price}</span>
                  </div>
                </div>

              </div>
              
              {/* Checkout pricing sum */}
              <div className="w-full md:w-auto bg-white border border-slate-200 p-4 rounded-xl text-center md:text-left space-y-2 shrink-0 md:min-w-[190px]">
                <div>
                  <span className="text-[9px] uppercase font-bold text-gray-400">Bundle Price Total:</span>
                  <div className="flex items-center justify-center md:justify-start gap-1.5 mt-0.5">
                    {bundleDiscountSavings > 0 && <span className="text-[10px] text-gray-400 line-through">E{(bundleTotalPrice).toLocaleString()}</span>}
                    <span className="font-mono text-base font-black text-emerald-600">
                      E{(bundleTotalPrice - bundleDiscountSavings).toLocaleString()}
                    </span>
                  </div>
                  {bundleDiscountSavings > 0 && (
                    <span className="text-[9.5px] text-emerald-700 font-extrabold bg-emerald-50 px-1.5 py-0.5 rounded font-mono mt-1 inline-block">
                      ✓ Saved E{bundleDiscountSavings}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAddBundleToQuote}
                  className="w-full bg-[#004C97] hover:bg-[#003c78] text-white py-2 rounded-lg text-[10px] font-extrabold uppercase tracking-widest cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-1"
                >
                  <ClipboardPlus className="w-3.5 h-3.5" />
                  <span>Add bundle to quote</span>
                </button>

                {bundleSuccessMsg && (
                  <div className="p-1 text-center font-bold text-[9.5px] bg-green-500/10 text-green-700 rounded animate-fade">
                    ✓ Bundle items added!
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* Granular Questions & Answers (FAQ) Area */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="border-b border-gray-150 pb-3 flex justify-between items-center flex-wrap gap-2">
              <div>
                <span className="text-[9.5px] uppercase font-extrabold text-[#004C97] tracking-widest block font-mono">Matsapha Builder Helpdesk</span>
                <h4 className="text-sm font-bold text-gray-900 mt-0.5">Questions & Answers ({questionsList.length})</h4>
              </div>
              <span className="text-gray-400 text-[10px] italic">Speak directly to our trade master yard supervisors.</span>
            </div>

            {/* Q&A List */}
            <div className="space-y-4 max-h-[280px] overflow-y-auto pr-2 divide-y divide-gray-100">
              {questionsList.map((q) => (
                <div key={q.id} className="pt-3 first:pt-0 space-y-2 text-xs" id={`item-q-${q.id}`}>
                  <div className="flex gap-2 items-start">
                    <span className="bg-orange-50 text-[#F7941D] font-mono font-black rounded-lg w-5 h-5 flex items-center justify-center shrink-0">Q</span>
                    <div>
                      <h5 className="font-bold text-gray-800 leading-relaxed">{q.question}</h5>
                      <span className="text-[10px] text-gray-400 block mt-0.5">Asked by {q.author} • {q.date}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 items-start pl-6">
                    <span className="bg-blue-50 text-[#004C97] font-mono font-black rounded-lg w-5 h-5 flex items-center justify-center shrink-0">A</span>
                    <div className="flex-1 bg-gray-50/50 p-2.5 rounded-lg border border-gray-100">
                      {q.answer ? (
                        <>
                          <p className="text-gray-650 leading-relaxed">{q.answer}</p>
                          <span className="text-[9.5px] font-bold text-[#004C97] block mt-1">✓ Answered by {q.answerAuthor || "Staff Master"}</span>
                        </>
                      ) : (
                        <div className="flex items-center gap-2 text-amber-600 font-bold font-mono text-[10px] animate-pulse">
                          <span>⚙ Awaiting supervisor validation answer...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ask a Question dynamic form */}
            <form onSubmit={handleAddQuestion} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
              <label className="text-[10.5px] uppercase font-bold text-gray-500 tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#004C97]" />
                <span>Ask regional staff a specific physical property question:</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Does the 5000L tank include the peripheral piping connectors?"
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="flex-1 bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-850 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#004C97]"
                />
                <button
                  type="submit"
                  disabled={isQuestionSubmitting}
                  className="bg-[#004C97] hover:bg-[#003c78] disabled:opacity-40 text-white font-extrabold px-4 rounded-lg text-xs flex items-center gap-1 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Question</span>
                </button>
              </div>
            </form>

          </div>

          {/* Live Customer Reviews with dynamic writer */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Averages */}
              <div className="md:col-span-4 text-center border-b md:border-b-0 md:border-r border-gray-150 pb-6 md:pb-0 md:pr-6">
                <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-widest font-mono">User Ratings Summary</span>
                <p className="text-4xl font-mono font-black text-gray-900 mt-2">
                  {product.rating} <span className="text-xs text-gray-400 font-normal">/ 5.0</span>
                </p>
                <div className="text-amber-500 text-sm flex justify-center items-center gap-1.5 mt-1.5">
                  {"★".repeat(Math.round(product.rating))}
                  {"☆".repeat(5 - Math.round(product.rating))}
                </div>
                <span className="text-gray-500 text-[10.5px] mt-1.5 block">Based on verified contractor submissions.</span>
              </div>

              {/* Dist ratios */}
              <div className="md:col-span-8 space-y-2">
                {[
                  { star: 5, pct: 85, count: reviewsList.filter(r=>r.rating >= 5).length + 2 },
                  { star: 4, pct: 10, count: reviewsList.filter(r=>r.rating === 4).length },
                  { star: 3, pct: 3, count: reviewsList.filter(r=>r.rating === 3).length },
                  { star: 2, pct: 2, count: reviewsList.filter(r=>r.rating === 2).length },
                  { star: 1, pct: 0, count: reviewsList.filter(r=>r.rating === 1).length }
                ].map((row) => (
                  <div key={row.star} className="flex items-center gap-2 text-[10.5px]">
                    <span className="w-10 font-bold text-gray-600 font-mono text-right">{row.star} Star</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="bg-[#F7941D] h-full" style={{ width: `${row.pct}%` }}></div>
                    </div>
                    <span className="w-12 text-gray-400 text-left font-mono">({row.count})</span>
                  </div>
                ))}
              </div>

            </div>

            {/* List of customer reviews */}
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 divide-y divide-gray-100 border-t border-gray-100">
              {reviewsList.map((rev) => (
                <div key={rev.id} className="pt-4 first:pt-2 space-y-2 text-xs" id={`item-review-${rev.id}`}>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-[#004C97]/5 text-[#004C97] font-bold rounded-full flex items-center justify-center font-mono uppercase text-xs">
                        {rev.author.substring(0, 2)}
                      </div>
                      <div>
                        <strong className="text-gray-900 font-extrabold">{rev.author}</strong>
                        <span className="text-gray-400 font-mono text-[10px] pl-2">{rev.role || "Trade Client"}</span>
                      </div>
                    </div>
                    
                    <span className="text-gray-400 font-mono text-[10px]">{rev.date}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-amber-500 font-bold">{"★".repeat(rev.rating)}</span>
                    <span className="text-gray-300">{"★".repeat(5-rev.rating)}</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[8.5px] uppercase font-mono font-bold px-1.5 py-0.5 rounded ml-2">✓ Verified Buyer</span>
                  </div>

                  <p className="text-gray-650 leading-relaxed italic">"{rev.content}"</p>

                  <div className="flex items-center gap-3 pt-1">
                    <button 
                      onClick={() => handleVoteHelpfulReview(rev.id)}
                      className="text-gray-400 hover:text-[#004C97] font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                    >
                      👍 Helpful? <span className="font-mono text-gray-700">({rev.helpfulCount})</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* WRITE REVIEW FORM */}
            <form onSubmit={handleAddReview} className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-4">
              <h5 className="text-xs uppercase font-extrabold text-gray-700 tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#F7941D]" />
                <span>Leave a Verified Product Grade Review:</span>
              </h5>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">Your Name:</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sipho Simelane"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-850 focus:outline-none focus:ring-1 focus:ring-[#004C97]"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">Your Role/Affiliation:</span>
                  <select
                    value={reviewRole}
                    onChange={(e) => setReviewRole(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-850 focus:outline-none focus:ring-1 focus:ring-[#004C97]"
                  >
                    <option value="Contractor Tradesperson">Contractor Tradesperson</option>
                    <option value="Home Owner DIYer">Home Owner DIYer</option>
                    <option value="Commercial developer">Commercial developer</option>
                    <option value="Regional SADC Architect">Regional SADC Architect</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">Star Rating:</span>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs text-amber-600 font-bold focus:outline-none focus:ring-1 focus:ring-[#004C97]"
                  >
                    <option value="5">★★★★★ Outstanding (5/5)</option>
                    <option value="4">★★★★☆ Excellent (4/5)</option>
                    <option value="3">★★★☆☆ Moderate (3/5)</option>
                    <option value="2">★★☆☆☆ Fair (2/5)</option>
                    <option value="1">★☆☆☆☆ Poor (1/5)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 font-bold block uppercase">Review content:</span>
                <textarea
                  required
                  rows={3}
                  placeholder="Share your practical experience with this hardware/composite product. Be thorough about strength limits, workability, and physical tolerances."
                  value={reviewContent}
                  onChange={(e) => setReviewContent(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-850 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#004C97]"
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isReviewSubmitting}
                  className="bg-[#004C97] hover:bg-[#003c78] disabled:opacity-40 text-white font-extrabold px-6 py-2 rounded-lg text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {isReviewSubmitting ? <span>Submitting...</span> : <span>Publish Verified Review</span>}
                </button>
              </div>
            </form>

          </div>

          {/* SIMILAR PRODUCTS CAROUSEL / HORIZONTAL GALLERY */}
          {similarProducts.length > 0 && (
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-xs uppercase font-extrabold text-[#004C97] tracking-widest font-mono">
                  ✨ Matchings: Similar Products to Consider
                </h4>
                <span className="text-[10px] text-gray-400 font-bold">Same category: {product.category}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="similar-products-grid">
                {similarProducts.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => onViewProduct(p)}
                    className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs cursor-pointer hover:border-[#F7941D] hover:shadow-md transition-all flex gap-3 items-center group"
                  >
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-12 h-12 object-contain shrink-0 group-hover:scale-105 transition-transform" 
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] uppercase font-bold text-gray-400 block">{p.brand}</span>
                      <h5 className="font-bold text-gray-800 text-[11px] truncate group-hover:text-[#004C97]">{p.name}</h5>
                      <span className="text-xs font-black text-[#004C97] mt-1 block font-mono">E{p.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* --- ZOOM MODAL LIGHTBOX OVERLAY --- */}
      {isZoomOpen && (
        <div className="fixed inset-0 bg-black/92 z-60 flex flex-col items-center justify-center p-4">
          
          {/* Zoom Lightbox Header Toolbar */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white text-xs z-10">
            <div>
              <p className="font-bold">{product.name}</p>
              <span className="text-[10.5px] text-zinc-400 font-mono">Lens zoom scale: {zoomScale.toFixed(1)}x</span>
            </div>
            
            <button 
              onClick={() => setIsZoomOpen(false)}
              className="p-2 bg-zinc-805 hover:bg-zinc-700 text-white rounded-full cursor-pointer"
              title="Exit zoom display"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Zoom Stage Frame */}
          <div 
            className="flex-1 w-full flex items-center justify-center overflow-hidden cursor-move select-none touch-none relative"
            onMouseDown={handleZoomMouseDown}
            onMouseMove={handleZoomMouseMove}
            onMouseUp={handleZoomMouseUp}
            onMouseLeave={handleZoomMouseUp}
          >
            <img 
              src={dynamicGallery[activeImageIndex]} 
              alt={product.name}
              draggable="false"
              className="object-contain transition-transform duration-100 pointer-events-none"
              style={{
                transform: `translate(${zoomOffset.x}px, ${zoomOffset.y}px) scale(${zoomScale})`,
                maxWidth: "85vw",
                maxHeight: "75vh"
              }}
            />
          </div>

          {/* Zoom Control Buttons Row */}
          <div className="relative bottom-4 bg-zinc-900 border border-zinc-800 p-2 px-4 rounded-xl flex items-center gap-4 text-white z-10">
            <button 
              onClick={handleZoomOut} 
              disabled={zoomScale <= 1}
              className="p-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 rounded text-xs font-bold font-mono flex items-center gap-1 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
              <span>Out</span>
            </button>
            
            <button 
              onClick={handleZoomReset} 
              className="p-1 px-4 bg-zinc-800 hover:bg-zinc-750 text-xs font-bold rounded cursor-pointer uppercase font-mono text-amber-500"
            >
              Reset Lens
            </button>

            <button 
              onClick={handleZoomIn} 
              disabled={zoomScale >= 4}
              className="p-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 rounded text-xs font-bold font-mono flex items-center gap-1 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>In</span>
            </button>
          </div>

          <div className="absolute bottom-16 text-[10px] text-zinc-500 font-mono text-center">
            💡 Pro-tip: Drag cursor around the screen to inspect high-resolution sub-aggregate coordinates.
          </div>

        </div>
      )}

    </div>
  );
}
