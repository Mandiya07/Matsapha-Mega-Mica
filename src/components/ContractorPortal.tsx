import React, { useState, useEffect } from "react";
import { 
  Building2, HardHat, FileText, Briefcase, Calculator, PhoneCall, CheckCircle2, 
  AlertCircle, ChevronRight, Plus, Eye, ShoppingCart, Percent, Trash2, ShieldCheck, 
  Layers, Warehouse, Landmark, ArrowRight, UserCheck, ClipboardCheck
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description?: string;
  stock?: number;
}

interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  notes: string;
  items: any[];
  totalPrice: number;
  status: string;
  createdAt?: string;

  // Potential fields
  quoteNotes?: string;
}

interface Project {
  id: string;
  name: string;
  client: string;
  siteAddress: string;
  budgetCeiling: number;
  targetDate: string;
  materials: {
    productId: string;
    name: string;
    quantity: number;
    price: number; // Discounted trade price
  }[];
  notes: string;
  associatedQuoteId?: string;
}

interface ContractorPortalProps {
  onAddSpecialItems: (name: string, quantity: number, price: number, brand: string) => void;
  availableProducts: Product[];
  currentUser: any;
  onSetCurrentUser: (user: any) => void;
  allQuotes: QuoteRequest[];
  onRefreshQuotes: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ContractorPortal({
  onAddSpecialItems,
  availableProducts,
  currentUser,
  onSetCurrentUser,
  allQuotes,
  onRefreshQuotes,
  onAddToCart
}: ContractorPortalProps) {
  // Navigation tabs
  const [activeSubTab, setActiveSubTab] = useState<"dashboard" | "pricing" | "bulk" | "estimators" | "quotes" | "support">("dashboard");

  // License activation state
  const [tradeLicenseInput, setTradeLicenseInput] = useState("");
  const [isActivating, setIsActivating] = useState(false);
  const [activationError, setActivationError] = useState("");
  const [activationSuccess, setActivationSuccess] = useState("");

  // Projects State - persisted in localStorage per contractor
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("matsapha_contractor_projects");
      if (saved) return JSON.parse(saved);
    } catch {}
    // Pre-seeded project
    return [
      {
        id: "PRJ-901",
        name: "Mbabane School Extension",
        client: "Eswatini Dept of Education",
        siteAddress: "Plot 104, Hospital Hill Section, Mbabane",
        budgetCeiling: 150000,
        targetDate: "2026-11-15",
        materials: [
          { productId: "P-001", name: "SupaSet Cement 32.5N (50kg)", quantity: 150, price: 103.5 }, // 10% trade count applied
          { productId: "P-004", name: "JoJo Vertical Water Tank (5000L)", quantity: 2, price: 5625 }
        ],
        notes: "Foundation phase scheduled for late July. Concrete setting mix relies on standard 32.5N rapid compound.",
        associatedQuoteId: "Q-1002"
      }
    ];
  });

  // Project creator form
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProjName, setNewProjName] = useState("");
  const [newProjClient, setNewProjClient] = useState("");
  const [newProjAddress, setNewProjAddress] = useState("");
  const [newProjBudget, setNewProjBudget] = useState("");
  const [newProjDate, setNewProjDate] = useState("");
  const [newProjNotes, setNewProjNotes] = useState("");

  // Selected project for granular view/updating
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>("PRJ-901");

  // Estimators dynamic states
  const [calcConcreteVolume, setCalcConcreteVolume] = useState("50"); // bulk square footage
  const [calcConcreteThickness, setCalcConcreteThickness] = useState("4"); // inches
  const [concreteResult, setConcreteResult] = useState<{ bags: number; cost: number } | null>(null);

  const [calcBrickArea, setCalcBrickArea] = useState("20"); // sqm
  const [calcBrickType, setCalcBrickType] = useState("stock"); // stock vs maxi vs hollow
  const [brickResult, setBrickResult] = useState<{ bricks: number; cost: number } | null>(null);

  const [calcTileArea, setCalcTileArea] = useState("35"); // sqm
  const [calcTileWaste, setCalcTileWaste] = useState("10"); // percent
  const [calcTileBoxSize, setCalcTileBoxSize] = useState("1.44"); // sqm per box
  const [tileResult, setTileResult] = useState<{ boxes: number; cost: number } | null>(null);

  // Dedicated Support Form
  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSuccess, setSupportSuccess] = useState("");
  const [supportTickets, setSupportTickets] = useState<any[]>(() => {
    return [
      {
        id: "TCK-402",
        subject: "BOQ Price Reserve for 1000m Steel Mesh reinforcement",
        message: "We require quotes for custom SADC grade steel mesh reinforcing mesh grids. Project approved pending Matsapha pricing schedule.",
        status: "Accepted & Reserved",
        date: "2026-06-18",
        replies: ["Matsapha Estimator: SADC Tier discount applied code #MICA-RES-912. Total Price set at E 24,500.00."]
      }
    ];
  });

  // Bulk Discount tiers helper view
  const [selectedBulkItem, setSelectedBulkItem] = useState<string>("cement");
  const [bulkQtyInput, setBulkQtyInput] = useState<number>(100);

  useEffect(() => {
    localStorage.setItem("matsapha_contractor_projects", JSON.stringify(projects));
  }, [projects]);

  // Determine active trade discount
  // If currentUser has contractor trade status or contractorApproved, or if there is VIP bypass
  const isVerifiedContractor = !!(currentUser?.contractorApproved) || !!localStorage.getItem("matsapha_contractor_licence");
  const contractorLicenseNumber = currentUser?.contractorNumber || localStorage.getItem("matsapha_contractor_licence") || "MICA-CON-PENDING";

  // Quick verify handler
  const handleVerifyLicense = (e: React.FormEvent) => {
    e.preventDefault();
    setActivationError("");
    setActivationSuccess("");

    if (!tradeLicenseInput.trim()) {
      setActivationError("Please enter a valid trade certificate key.");
      return;
    }

    setIsActivating(true);
    setTimeout(() => {
      setIsActivating(false);
      localStorage.setItem("matsapha_contractor_licence", tradeLicenseInput.trim().toUpperCase());
      setActivationSuccess("Contractor License Authenticated successfully! 10% Standard Cash Account Discount unlocked.");
      setTradeLicenseInput("");

      // If user session is active, update backend or session
      if (currentUser) {
        onSetCurrentUser({
          ...currentUser,
          contractorApproved: true,
          contractorNumber: tradeLicenseInput.trim().toUpperCase()
        });
      }
    }, 1000);
  };

  // Create Project
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName || !newProjClient) {
      alert("Project Name and Client Description are required.");
      return;
    }

    const newProj: Project = {
      id: `PRJ-${Math.floor(100 + Math.random() * 900)}`,
      name: newProjName,
      client: newProjClient,
      siteAddress: newProjAddress,
      budgetCeiling: parseFloat(newProjBudget) || 100000,
      targetDate: newProjDate || new Date().toISOString().split("T")[0],
      materials: [],
      notes: newProjNotes
    };

    setProjects([...projects, newProj]);
    setSelectedProjectId(newProj.id);
    setShowAddProject(false);
    // clear form
    setNewProjName("");
    setNewProjClient("");
    setNewProjAddress("");
    setNewProjBudget("");
    setNewProjDate("");
    setNewProjNotes("");
  };

  // Delete project
  const handleDeleteProject = (projId: string) => {
    if (window.confirm("Are you sure you want to retire this construction project record? This cannot be undone.")) {
      const filtered = projects.filter(p => p.id !== projId);
      setProjects(filtered);
      if (selectedProjectId === projId) {
        setSelectedProjectId(filtered[0]?.id || null);
      }
    }
  };

  // Add Item to a specific project material list
  const handleAddItemToProject = (productId: string, qty: number) => {
    if (!selectedProjectId) {
      alert("Please select or create an active project first in the Project Dashboard.");
      return;
    }

    const prod = availableProducts.find(p => p.id === productId);
    if (!prod) return;

    // Apply 10% trade pricing (or more if bulk)
    const tradePrice = Math.round(prod.price * 0.9 * 100) / 100;

    setProjects(prev => prev.map(p => {
      if (p.id === selectedProjectId) {
        // Check if item exists in project materials
        const existingIdx = p.materials.findIndex(m => m.productId === productId);
        let updatedMaterials = [...p.materials];

        if (existingIdx !== -1) {
          updatedMaterials[existingIdx].quantity += qty;
        } else {
          updatedMaterials.push({
            productId: prod.id,
            name: prod.name,
            quantity: qty,
            price: tradePrice
          });
        }

        return { ...p, materials: updatedMaterials };
      }
      return p;
    }));

    alert(`Added ${qty}x ${prod.name} to project materials at standard Trade Price (E ${tradePrice}).`);
  };

  // Remove material from project
  const handleRemoveMaterialFromProject = (productId: string) => {
    if (!selectedProjectId) return;
    setProjects(prev => prev.map(p => {
      if (p.id === selectedProjectId) {
        return {
          ...p,
          materials: p.materials.filter(m => m.productId !== productId)
        };
      }
      return p;
    }));
  };

  // Pull active project details
  const activeProj = projects.find(p => p.id === selectedProjectId);

  // Compute stats of active project budget utilization
  const totalProjectCost = activeProj?.materials.reduce((acc, m) => acc + (m.price * m.quantity), 0) || 0;
  const projectBudgetUsagePercent = activeProj ? Math.min(100, Math.round((totalProjectCost / activeProj.budgetCeiling) * 100)) : 0;

  // Calculators triggers
  const handleRunConcreteCalc = () => {
    const area = parseFloat(calcConcreteVolume) || 0;
    const thick = parseFloat(calcConcreteThickness) || 0;
    // rule of thumb: 1 bag of 50kg cement covers approx 0.5 cubic meters at standard strength mixes with sand/aggregate
    // cubic feet = area * (thick / 12)
    // bags needed = cubic feet * 0.45 (rough estimator rule)
    const cubicFeet = area * (thick / 12);
    const bagsCount = Math.ceil(cubicFeet * 0.45);
    // cement ID is "P-001" or retail price E115. Standard trade price is ~ E103.50
    const cementPrice = 115 * 0.9;
    setConcreteResult({
      bags: bagsCount,
      cost: Math.round(bagsCount * cementPrice * 100) / 100
    });
  };

  const handleRunBrickCalc = () => {
    const area = parseFloat(calcBrickArea) || 0;
    // stock bricks: approx 52 per sqm for standard double skin, maxi bricks approx 35 per sqm
    let multiplier = 52;
    if (calcBrickType === "maxi") multiplier = 35;
    if (calcBrickType === "hollow") multiplier = 12;

    const brickCount = Math.ceil(area * multiplier);
    // let's assume stock brick cost is E 4.50 retail, E 4.05 trade
    const brickCost = 4.5 * 0.9;
    setBrickResult({
      bricks: brickCount,
      cost: Math.round(brickCount * brickCost * 100) / 100
    });
  };

  const handleRunTileCalc = () => {
    const area = parseFloat(calcTileArea) || 0;
    const waste = parseFloat(calcTileWaste) || 0;
    const boxSize = parseFloat(calcTileBoxSize) || 1.44;

    const totalAreaNeeded = area * (1 + (waste / 100));
    const boxesCount = Math.ceil(totalAreaNeeded / boxSize);
    // tile premium box assume retail E 220, E 198 trade
    const boxCost = 220 * 0.9;
    setTileResult({
      boxes: boxesCount,
      cost: Math.round(boxesCount * boxCost * 100) / 100
    });
  };

  // Direct checkout of all items listed in a project material spec sheet
  const handlePushProjectToMicaCart = () => {
    if (!activeProj || !activeProj.materials.length) return;
    
    activeProj.materials.forEach(mat => {
      // Create actual or simulated virtual product matching specification
      const dummyProd: Product = {
        id: mat.productId,
        name: mat.name,
        price: mat.price, // push with correct trade pricing
        brand: "Matsapha Trade",
        category: "Building Materials"
      };
      onAddToCart(dummyProd, mat.quantity);
    });

    alert(`Trade pricing verified! Loaded ${activeProj.materials.length} SADC materials into your main Quotation Cart.`);
  };

  // Submit Priority Ticket support inquiry
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportSubject || !supportMessage) return;

    const newTicket = {
      id: `TCK-${Math.floor(400 + Math.random() * 99)}`,
      subject: supportSubject,
      message: supportMessage,
      status: "Submitted (Awaiting Agent Review)",
      date: new Date().toISOString().split("T")[0],
      replies: []
    };

    setSupportTickets([newTicket, ...supportTickets]);
    setSupportSubject("");
    setSupportMessage("");
    setSupportSuccess("Inquiry dispatched directly to SADC Enterprise Desk! Average callback response time is under 12 minutes.");
    setTimeout(() => setSupportSuccess(""), 4000);
  };

  // Volume Bulk Discounter computations
  const getBulkDetails = () => {
    let unitName = "bags";
    let basePrice = 115;
    let desc = "Afrisam SupaSet Premium 32.5N Cement";
    let prodId = "P-001";

    if (selectedBulkItem === "bricks") {
      unitName = "bricks";
      basePrice = 4.5;
      desc = "Matsapha Red Clay Stock Bricks Grade 1";
      prodId = "P-005";
    } else if (selectedBulkItem === "tanks") {
      unitName = "tanks";
      basePrice = 6250;
      desc = "JoJo Vertical water Tank (5000L) standard poly";
      prodId = "P-004";
    }

    // Tier discounts
    let discountPercent = 0;
    if (bulkQtyInput >= 200) discountPercent = 20;
    else if (bulkQtyInput >= 100) discountPercent = 15;
    else if (bulkQtyInput >= 50) discountPercent = 10;
    else if (bulkQtyInput >= 10) discountPercent = 5;

    const originalUnitCost = basePrice;
    const finalUnitCost = Math.round(basePrice * (1 - discountPercent / 100) * 100) / 100;
    const originalTotalCost = basePrice * bulkQtyInput;
    const finalTotalCost = finalUnitCost * bulkQtyInput;
    const moneySaved = originalTotalCost - finalTotalCost;

    return {
      unitName,
      desc,
      prodId,
      discountPercent,
      originalUnitCost,
      finalUnitCost,
      originalTotalCost,
      finalTotalCost,
      moneySaved
    };
  };

  const bulkObj = getBulkDetails();

  return (
    <div className="space-y-6" id="contractor-portal-hub">
      {/* HEADER BILLBOARD */}
      <div className="bg-[#004C97] text-white p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm border border-[#004C97]/30">
        <div className="space-y-2 z-10 max-w-2xl text-left">
          <div className="flex items-center gap-2">
            <span className="bg-[#F7941D] text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded font-mono flex items-center gap-1">
              <HardHat className="w-3 h-3 text-white" />
              SADC ENTERPRISE REGISTRY
            </span>
            {isVerifiedContractor && (
              <span className="bg-green-500 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded font-mono flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-white" />
                VERIFIED VIP TRADE PARTNER
              </span>
            )}
          </div>
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">VIP Contractors & Project Builder Workspace</h2>
          <p className="text-xs text-blue-100 leading-relaxed font-sans">
            Streamlined project trackers, automated concrete block calculators, linked supplier quote files, volume pricing grids, and direct access to priority bulk logistics pipelines.
          </p>
        </div>

        {/* Trade Status Verification form if NOT authenticated */}
        {!isVerifiedContractor ? (
          <form onSubmit={handleVerifyLicense} className="bg-white text-gray-800 p-5 rounded-2xl w-full max-w-sm shrink-0 border border-gray-150 shadow-md">
            <h4 className="font-extrabold uppercase text-[#004C97] text-[10px] tracking-wider pb-1.5 border-b border-gray-100">
              Submit Trade Credentials
            </h4>
            
            <div className="space-y-3 mt-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Company Registration / SADC ID *</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. SADC-MICA-701"
                  value={tradeLicenseInput}
                  onChange={(e) => setTradeLicenseInput(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 p-2 text-xs rounded-xl uppercase font-mono tracking-wider focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isActivating}
                className="w-full bg-[#004C97] hover:bg-blue-800 text-white p-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center gap-1"
              >
                {isActivating ? "Verifying Registry..." : "Unlock Elite Trade Status"}
                <ChevronRight className="w-4 h-4" />
              </button>

              {activationError && <p className="text-[10px] text-red-500 font-bold">{activationError}</p>}
              <p className="text-[9.5px] text-gray-400 leading-snug">Any sandbox input will instantly unlock 10% base cash discount applied globally across products counters.</p>
            </div>
          </form>
        ) : (
          <div className="bg-white/10 backdrop-blur-xs text-white p-4 rounded-2xl border border-white/10 space-y-1 text-left w-full max-w-xs md:max-w-md shrink-0">
            <span className="text-[9px] uppercase tracking-wider text-blue-200 font-extrabold">Active Trade Registration</span>
            <p className="font-extrabold text-sm tracking-tight flex items-center gap-1 text-white">
              <UserCheck className="w-4 h-4 text-[#F7941D]" />
              <span>{currentUser?.name || "Independent Builder"}</span>
            </p>
            <p className="text-[10px] text-gray-200 font-mono">ID: {contractorLicenseNumber}</p>
            <p className="text-[10.5px] text-orange-200 font-bold font-sans">✓ Verified: 10% Cash Account Discount applied automatically on estimators & invoices checkout.</p>
          </div>
        )}
      </div>

      {/* QUICK SUB-NAVIGATION BUTTONS */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3" id="contractor-tabs">
        <button 
          onClick={() => setActiveSubTab("dashboard")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeSubTab === "dashboard" ? "bg-[#004C97] text-white shadow-xs" : "bg-white text-gray-650 hover:bg-gray-100 border border-gray-200"}`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Project Dashboard ({projects.length})</span>
        </button>

        <button 
          onClick={() => setActiveSubTab("pricing")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeSubTab === "pricing" ? "bg-[#004C97] text-white shadow-xs" : "bg-white text-gray-650 hover:bg-gray-100 border border-gray-200"}`}
        >
          <Percent className="w-3.5 h-3.5" />
          <span>Trade pricing Catalogue</span>
        </button>

        <button 
          onClick={() => setActiveSubTab("bulk")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeSubTab === "bulk" ? "bg-[#004C97] text-white shadow-xs" : "bg-white text-gray-650 hover:bg-gray-100 border border-gray-200"}`}
        >
          <Warehouse className="w-3.5 h-3.5" />
          <span>Bulk Pricing & Volume Tiers</span>
        </button>

        <button 
          onClick={() => setActiveSubTab("estimators")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeSubTab === "estimators" ? "bg-[#004C97] text-white shadow-xs" : "bg-white text-gray-650 hover:bg-gray-100 border border-gray-200"}`}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Fulfillment Material Estimators</span>
        </button>

        <button 
          onClick={() => setActiveSubTab("quotes")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeSubTab === "quotes" ? "bg-[#004C97] text-white shadow-xs" : "bg-white text-gray-650 hover:bg-gray-100 border border-gray-200"}`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Saved Project Quotes ({allQuotes.filter(q => q.email?.toLowerCase() === currentUser?.email?.toLowerCase()).length})</span>
        </button>

        <button 
          onClick={() => setActiveSubTab("support")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeSubTab === "support" ? "bg-[#004C97] text-white shadow-xs" : "bg-white text-gray-650 hover:bg-gray-100 border border-gray-200"}`}
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Priority Support Desk</span>
        </button>
      </div>

      {/* SUBTAB CONTENTS */}
      
      {/* 1. PROJECT DASHBOARD */}
      {activeSubTab === "dashboard" && (
        <div className="space-y-6 animate-fadeIn" id="prj-dashboard-sector">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-150 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-gray-900 uppercase">Construction Project Tracker</h3>
              <p className="text-xs text-gray-500 mt-0.5">Organize site checklists, budget metrics, required materials lists and dispatch pipelines.</p>
            </div>
            <button 
              onClick={() => setShowAddProject(!showAddProject)}
              className="bg-[#004C97] hover:bg-blue-800 text-white font-bold px-4 py-2 rounded-xl text-xs uppercase flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddProject ? "View Projects Grid" : "Create New Project"}</span>
            </button>
          </div>

          {/* ADD PROJECT FORM SECTION */}
          {showAddProject && (
            <form onSubmit={handleCreateProject} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl animate-fadeIn">
              <div className="md:col-span-2">
                <h4 className="font-bold text-xs uppercase text-[#004C97]">Set Up Active Builder Project</h4>
                <p className="text-[11px] text-gray-400">Creates a private repository to model materials bills, forecast overall costs, and track actual purchases.</p>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Project Name *</label>
                <input 
                  type="text" required placeholder="e.g. Mbabane School Phase 2"
                  value={newProjName} onChange={(e) => setNewProjName(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Contractor Client / Sponsor *</label>
                <input 
                  type="text" required placeholder="e.g. Department of Public Works"
                  value={newProjClient} onChange={(e) => setNewProjClient(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Target Site Yard Address</label>
                <input 
                  type="text" placeholder="Plot / Road, City, Eswatini"
                  value={newProjAddress} onChange={(e) => setNewProjAddress(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Budget Safe Limit (E)</label>
                  <input 
                    type="number" placeholder="150000"
                    value={newProjBudget} onChange={(e) => setNewProjBudget(e.target.value)}
                    className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Estimated Ceiling Date</label>
                  <input 
                    type="date"
                    value={newProjDate} onChange={(e) => setNewProjDate(e.target.value)}
                    className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Project Work Notes / Special Details</label>
                <textarea 
                  rows={2} placeholder="SANS aggregate ratios required, specialized JoJo tank accessories..."
                  value={newProjNotes} onChange={(e) => setNewProjNotes(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl h-20"
                />
              </div>

              <div className="md:col-span-2 pt-2 border-t border-gray-150 flex justify-end gap-3">
                <button 
                  type="button" onClick={() => setShowAddProject(false)}
                  className="text-gray-500 font-bold uppercase tracking-wider text-[10.5px] hover:underline"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-[#004C97] hover:bg-blue-800 text-white font-bold px-5 py-2.5 rounded-xl uppercase tracking-wider text-xs"
                >
                  Commit New Project Entry
                </button>
              </div>
            </form>
          )}

          {/* PROJECT WORKSPACE SPLIT PANELS */}
          {projects.length === 0 ? (
            <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-200">
              <span className="text-2xl">🏗️</span>
              <p className="text-gray-450 italic mt-2">No active construction projects initialized. Click the create button above to start your first build tracker.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="projects-tracker-layout">
              {/* SIDEBAR LIST projects */}
              <div className="lg:col-span-4 bg-gray-50 p-4 rounded-2xl border border-gray-150 space-y-3">
                <h4 className="font-extrabold uppercase text-[10px] tracking-wider text-gray-400 pb-2 border-b border-gray-200">
                  Select Build Registry File
                </h4>
                
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {projects.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => setSelectedProjectId(p.id)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all relative ${selectedProjectId === p.id ? "bg-white border-[#004C97] ring-2 ring-[#004C97]/15" : "bg-white border-gray-200 hover:bg-gray-50 text-gray-500"}`}
                    >
                      <span className="text-[9.5px] font-mono text-gray-400 block pb-1">ID: {p.id}</span>
                      <h5 className="font-black text-gray-900 leading-tight text-[11.5px]">{p.name}</h5>
                      <p className="text-[10.5px] text-gray-500 mt-1">Client: <strong>{p.client}</strong></p>
                      
                      <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-gray-100">
                        <span className="text-[10px] text-gray-405 font-mono">Date: {new Date(p.targetDate).toLocaleDateString()}</span>
                        <span className="bg-[#004C97]/10 text-[#004C97] font-extrabold text-[9px] px-2 py-0.5 rounded">
                          {p.materials.length} Materials
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* GRANULAR PROJECT DETAIL DISPLAY */}
              {activeProj ? (
                <div className="lg:col-span-8 bg-white border border-gray-150 p-6 rounded-2xl space-y-6 text-left relative overflow-hidden">
                  
                  {/* Title Area */}
                  <div className="flex justify-between items-start border-b border-gray-150 pb-4 gap-4">
                    <div>
                      <span className="bg-orange-50 text-orange-700 text-[9.5px] font-black uppercase px-2 py-0.5 rounded tracking-wide">
                        BUILD ID: {activeProj.id}
                      </span>
                      <h3 className="text-lg md:text-xl font-black text-gray-950 mt-1">{activeProj.name}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">SADC Site: <strong>{activeProj.siteAddress || "Not set"}</strong></p>
                    </div>

                    <div className="flex gap-2.5">
                      <button 
                        onClick={() => handleDeleteProject(activeProj.id)}
                        className="p-2 border border-red-100 text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        title="Delete Build Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Core Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="project-stats">
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-gray-150">
                      <span className="text-[9.5px] text-gray-400 font-extrabold uppercase tracking-wide">Allocated Ceiling</span>
                      <p className="text-base font-mono font-black text-gray-950 mt-1">E {activeProj.budgetCeiling.toLocaleString()}</p>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-gray-150">
                      <span className="text-[9.5px] text-gray-400 font-extrabold uppercase tracking-wide">Calculated Material Bill</span>
                      <p className="text-base font-mono font-black text-blue-750 mt-1">E {totalProjectCost.toLocaleString()}</p>
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-xl border border-gray-150">
                      <span className="text-[9.5px] text-gray-400 font-extrabold uppercase tracking-wide font-mono">Linked Quotation ID</span>
                      <p className="text-base font-mono font-extrabold text-orange-750 mt-1 uppercase">
                        {activeProj.associatedQuoteId || "N/A - Linked Draft"}
                      </p>
                    </div>
                  </div>

                  {/* Budget usage meter visual */}
                  <div className="space-y-1.5 p-4 bg-slate-50 border border-gray-150 rounded-xl">
                    <div className="flex justify-between items-center text-[10px] uppercase font-extrabold">
                      <span className="text-gray-450">Project Expense Ceiling Usage</span>
                      <span className={projectBudgetUsagePercent > 90 ? "text-red-650" : "text-[#004C97]"}>
                        {projectBudgetUsagePercent}% Used
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden relative">
                      <div 
                        className={`h-full transition-all duration-500 rounded-full ${projectBudgetUsagePercent > 90 ? "bg-red-500" : "bg-[#004C97]"}`}
                        style={{ width: `${projectBudgetUsagePercent}%` }}
                      />
                    </div>
                    
                    <p className="text-[10px] text-gray-400 leading-snug">
                      Ceiling limit ensures active builders remain inside strict financial contracts. Check quotes status to optimize materials sizing ratio.
                    </p>
                  </div>

                  {/* Materials List Sheet Table */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-xs uppercase text-gray-700">Required Builder Materials Spec</h4>
                      <button 
                        onClick={() => setActiveSubTab("pricing")}
                        className="text-[10px] text-[#004C97] hover:underline font-extrabold uppercase flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Source From catalog</span>
                      </button>
                    </div>

                    {activeProj.materials.length === 0 ? (
                      <div className="p-8 text-center bg-gray-50 border border-dashed border-gray-200 rounded-xl">
                        <Layers className="w-8 h-8 text-gray-300 mx-auto" />
                        <p className="text-[11px] text-gray-450 italic mt-2">No hardware items logged in the project checklist yet. Browse the trade pricing catalogue to add elements.</p>
                      </div>
                    ) : (
                      <div className="border border-gray-150 rounded-xl overflow-hidden shadow-xs">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-150 text-[10px] uppercase font-extrabold text-gray-500">
                              <th className="p-2.5">Component</th>
                              <th className="p-2.5 text-center">Qty Logged</th>
                              <th className="p-2.5 text-right font-sans">Trade Rate Approved</th>
                              <th className="p-2.5 text-right font-sans">Subtotal (SZL)</th>
                              <th className="p-2.5 text-center">Retire</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {activeProj.materials.map((mat, idx) => (
                              <tr key={idx} className="hover:bg-gray-50/50">
                                <td className="p-2.5 font-bold text-gray-800">
                                  {mat.name}
                                </td>
                                <td className="p-2.5 text-center font-mono font-bold text-gray-700">{mat.quantity}</td>
                                <td className="p-2.5 text-right font-mono text-gray-600">E {mat.price.toFixed(2)}</td>
                                <td className="p-2.5 text-right font-mono font-black text-gray-900">E {(mat.price * mat.quantity).toFixed(2)}</td>
                                <td className="p-2.5 text-center">
                                  <button 
                                    onClick={() => handleRemoveMaterialFromProject(mat.productId)}
                                    className="p-1 border border-red-50 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Notes & Actions blocks */}
                  {activeProj.notes && (
                    <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl text-xs text-gray-650 font-sans leading-relaxed">
                      <strong>Project Build Checklist Notes:</strong> {activeProj.notes}
                    </div>
                  )}

                  {activeProj.materials.length > 0 && (
                    <div className="pt-4 mt-4 border-t border-gray-150 flex flex-col sm:flex-row justify-between gap-4">
                      <div className="text-left">
                        <span className="text-[10px] uppercase text-gray-400 font-extrabold block">Fulfillment SADC Action</span>
                        <p className="text-[11px] text-gray-550 leading-snug">Verify site dimensions before dispatching the materials to Matsapha quotation cart checkout blocks.</p>
                      </div>

                      <button 
                        onClick={handlePushProjectToMicaCart}
                        className="bg-[#004C97] hover:bg-blue-800 text-white font-extrabold text-[11px] px-6 py-3 rounded-xl uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-[#004C97]/20"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Push Project list to Quotation Cart</span>
                      </button>
                    </div>
                  )}

                </div>
              ) : (
                <div className="lg:col-span-8 p-12 bg-white rounded-2xl border border-gray-150 text-center">
                  <Briefcase className="w-12 h-12 text-gray-300 mx-auto" />
                  <p className="text-gray-450 italic mt-3">Select any construction project file from the directory outline to audit material lists, trade budgets, and site schedules.</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}


      {/* 2. TRADE PRICING CATALOGUE */}
      {activeSubTab === "pricing" && (
        <div className="space-y-6 animate-fadeIn" id="builder-trade-pricing">
          <div className="border-b border-gray-150 pb-4">
            <h3 className="text-base font-extrabold text-gray-900 uppercase">Pre-applied SADC Contractor Trade Rates</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Approved builders enjoy persistent bulk markdown rates. Select items below to instantly link into your active project checklist or direct quote cart.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="trade-items-grid">
            {availableProducts.map((p) => {
              const originalPrice = p.price;
              const contractorPrice = Math.round(p.price * 0.9 * 100) / 100; // 10% cash discount
              
              return (
                <div key={p.id} className="bg-white border border-gray-205 p-5 rounded-2xl shadow-xs hover:shadow-sm transition-all text-left flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[9px] font-mono text-gray-400 block uppercase tracking-wider">{p.brand} • {p.category}</span>
                      <span className="bg-orange-50 text-[#F7941D] text-[9px] font-black uppercase px-2 py-0.5 rounded">
                        10% PRO OFF
                      </span>
                    </div>
                    <h4 className="font-extrabold text-gray-900 leading-snug line-clamp-2 h-9 text-[11.5px]">{p.name}</h4>
                    {p.description && <p className="text-[10.5px] text-gray-500 line-clamp-2 font-sans">{p.description}</p>}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
                    <div className="flex justify-between items-baseline">
                      <div>
                        <span className="text-[9.5px] text-gray-400 block font-mono">Retail Price: <span className="line-through">E {originalPrice.toFixed(2)}</span></span>
                        <span className="text-[10px] text-gray-400 block font-mono">VIP Builder Rate:</span>
                      </div>
                      <span className="text-sm font-black text-green-700 font-mono">
                        E {contractorPrice.toFixed(2)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <button 
                        onClick={() => {
                          if (activeProj) {
                            handleAddItemToProject(p.id, 1);
                          } else {
                            alert("Please select or create an active build project in the Project Dashboard tab first.");
                          }
                        }}
                        className="bg-[#004C97]/5 hover:bg-[#004C97]/10 text-[#004C97] font-bold py-2 rounded-xl text-[10.5px] text-center border border-[#004C97]/15 transition-colors cursor-pointer"
                      >
                        + Project Materials
                      </button>
                      <button 
                        onClick={() => {
                          // Standard catalog addition
                          const dummyProduct: Product = {
                            ...p,
                            price: contractorPrice // add with trade rate verified
                          };
                          onAddToCart(dummyProduct, 1);
                          alert(`Added 1x ${p.name} (E ${contractorPrice}) directly to Quotation Cart.`);
                        }}
                        className="bg-[#004C97] hover:bg-blue-800 text-white font-bold py-2 rounded-xl text-[10.5px] text-center transition-colors cursor-pointer"
                      >
                        Add to Quote Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. BULK PRICING & VOLUME TIERS */}
      {activeSubTab === "bulk" && (
        <div className="space-y-6 animate-fadeIn text-xs lg:text-sm text-left" id="bulk-discounts-view">
          <div className="border-b border-gray-150 pb-4">
            <h3 className="text-base font-extrabold text-gray-900 uppercase">Interactive Bulk Order Tier matrix</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Matsapha maintains deep inventories of critical building components. Large logistics dispatchments of cement aggregates, fencing rolls, structural wire mesh, or masonry qualify for specialized scaling rebates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Interactive Calculator input */}
            <div className="md:col-span-5 bg-gray-50 border border-gray-150 rounded-2xl p-5 space-y-4">
              <h4 className="font-extrabold uppercase text-[10px] tracking-wider text-gray-400 pb-2 border-b border-gray-200">
                Volume Scaling Pricing Estimator
              </h4>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Select Core Material:</label>
                  <select 
                    value={selectedBulkItem}
                    onChange={(e) => setSelectedBulkItem(e.target.value)}
                    className="w-full bg-white border border-gray-200 p-2 text-xs rounded-xl"
                  >
                    <option value="cement">Premium 32.5N Cement Sand Compound (50kg bags)</option>
                    <option value="bricks">SABS Grade Red Clay Stock Bricks (Individual count)</option>
                    <option value="tanks">JoJo Vertical Safe-store Water storage (5000L tanks)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Enter Volume Quantity Needs:</label>
                  <input 
                    type="number"
                    min="1"
                    value={bulkQtyInput}
                    onChange={(e) => setBulkQtyInput(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl"
                  />
                  <div className="mt-1 flex flex-wrap gap-1.5" id="bulk-preset-btns">
                    <button type="button" onClick={() => setBulkQtyInput(10)} className="bg-white hover:bg-gray-100 border border-gray-200 text-gray-600 text-[10px] font-bold px-2 py-1 rounded">10+</button>
                    <button type="button" onClick={() => setBulkQtyInput(50)} className="bg-white hover:bg-gray-100 border border-gray-200 text-gray-600 text-[10px] font-bold px-2 py-1 rounded">50+ (10% Off)</button>
                    <button type="button" onClick={() => setBulkQtyInput(100)} className="bg-white hover:bg-gray-100 border border-gray-200 text-gray-600 text-[10px] font-bold px-2 py-1 rounded">100+ (15% Off)</button>
                    <button type="button" onClick={() => setBulkQtyInput(200)} className="bg-white hover:bg-gray-100 border border-gray-200 text-gray-600 text-[10px] font-bold px-2 py-1 rounded">200+ (20% Off)</button>
                  </div>
                </div>

                {/* Live Estimator summary */}
                <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl space-y-3 mt-4 text-xs">
                  <span className="text-[9px] uppercase font-black tracking-wider text-[#F7941D] block">Forecast Calculation Result</span>
                  
                  <div className="space-y-1.5">
                    <p className="text-gray-600">Material Selection: <strong>{bulkObj.desc}</strong></p>
                    <div className="flex justify-between">
                      <span>Base Unit Price:</span>
                      <span className="font-mono text-gray-400 line-through">E {bulkObj.originalUnitCost.toFixed(2)}</span>
                    </div>
                    {bulkObj.discountPercent > 0 && (
                      <div className="flex justify-between text-green-700 font-bold">
                        <span>Rebate Rate Applied:</span>
                        <span>-{bulkObj.discountPercent}% OFF TIER</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-900 border-b border-gray-150 pb-2">
                      <span>Contractor Unit Cost:</span>
                      <span className="font-bold text-green-700 font-mono">E {bulkObj.finalUnitCost.toFixed(2)} / {bulkObj.unitName}</span>
                    </div>

                    <div className="flex justify-between text-[11px] text-gray-450">
                      <span>Est. Retail Total:</span>
                      <span className="font-mono">E {bulkObj.originalTotalCost.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between text-gray-950 font-black text-sm pt-2">
                      <span>Volume Cost:</span>
                      <span className="font-mono text-green-700">E {bulkObj.finalTotalCost.toLocaleString()}</span>
                    </div>
                  </div>

                  {bulkObj.moneySaved > 0 && (
                    <div className="bg-green-100 text-green-700 p-2 rounded text-center text-[10px] font-black uppercase tracking-wider">
                      ✓ Instant SADC Savings: E {bulkObj.moneySaved.toLocaleString()} Saved!
                    </div>
                  )}

                  <button 
                    type="button"
                    onClick={() => {
                      const dummyProd: Product = {
                        id: bulkObj.prodId,
                        name: bulkObj.desc,
                        price: bulkObj.finalUnitCost, // applied volume trade cost
                        brand: "Matsapha Bulk Trade",
                        category: "Building Materials"
                      };
                      onAddToCart(dummyProd, bulkQtyInput);
                      alert(`Loaded bulk order of ${bulkQtyInput}x ${bulkObj.unitName} (E ${bulkObj.finalUnitCost} each) into main quote queue!`);
                    }}
                    className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-extrabold text-[11px] p-2.5 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Commit Bulk Load to Quote Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Standard Tier discount reference matrix info */}
            <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-gray-150 space-y-4">
              <h4 className="font-extrabold text-xs uppercase text-gray-700">Approved Volume Discount structures</h4>
              
              <div className="space-y-4 font-sans text-xs text-gray-650 leading-relaxed">
                <p>
                  To accommodate large school, road, shopping extension, and agricultural programs in Matsapha, Mega Mica authorizes the following scalable volume rebate structures:
                </p>

                <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                  <div className="bg-gray-50 flex justify-between p-3 text-[10px] uppercase font-black text-gray-500">
                    <span>Order Bulk Bracket Quantity</span>
                    <span>Rebate Threshold</span>
                  </div>
                  
                  <div className="flex justify-between p-3 font-semibold items-center">
                    <span>10+ units / bags / components</span>
                    <span className="bg-blue-50 text-[#004C97] px-2.5 py-0.5 rounded font-bold font-mono">5% Cash Off</span>
                  </div>

                  <div className="flex justify-between p-3 font-semibold items-center">
                    <span>50+ units / bags / components</span>
                    <span className="bg-orange-50 text-[#F7941D] px-2.5 py-0.5 rounded font-bold font-mono">10% Contractor Off</span>
                  </div>

                  <div className="flex justify-between p-3 font-semibold items-center">
                    <span>100+ units (SADC Freight logistics)</span>
                    <span className="bg-green-50 text-green-704 px-2.5 py-0.5 rounded font-bold font-mono">15% Mega Off</span>
                  </div>

                  <div className="flex justify-between p-3 font-medium items-center">
                    <span>200+ units (Fleet Direct Site Dump yard)</span>
                    <span className="bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded font-bold font-mono">20% Ultimate Off</span>
                  </div>
                </div>

                <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-[11px] mt-2">
                  <span className="font-extrabold text-gray-705 block uppercase text-[10px] tracking-wide mb-1 flex items-center gap-1">
                    <Landmark className="w-3.5 h-3.5 text-[#004C97]" />
                    SADC Freight & Port-of-Entry Logistics:
                  </span>
                  For reinforcement wires, heavy rebar elements, and concrete foundation block loads destined beyond Swaziland (Eswatini Customs), contact the specialized logistics desk directly on +268 2518 7891 or submit a priority ticket in the <strong>Support Desk</strong> tab.
                </div>
              </div>
            </div>

          </div>
        </div>
      )}


      {/* 4. MATERIAL ESTIMATORS */}
      {activeSubTab === "estimators" && (
        <div className="space-y-6 animate-fadeIn text-xs lg:text-sm text-left" id="estimators-calculators-workspace">
          <div className="border-b border-gray-150 pb-4">
            <h3 className="text-base font-extrabold text-gray-900 uppercase">Fulfillment Material Estimators</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Avoid material waste or costly shortages. Use these approved building calculators to estimate exact materials count. Instantly bind calculations to your project specs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="estimators-cards-container">
            
            {/* CONCRETE VOLUME & COMPOUND ESTIMATOR */}
            <div className="bg-white border border-gray-200 p-5 rounded-2xl flex flex-col justify-between shadow-xs hover:shadow-sm transition-all">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                  <Warehouse className="w-5 h-5 text-[#004C97]" />
                  <h4 className="font-black text-gray-950 uppercase text-[11px] tracking-wider">Concrete Volume compound</h4>
                </div>

                <div className="space-y-3 font-sans text-xs">
                  <div>
                    <label className="block text-[10px] uppercase text-gray-400 font-bold mb-1">Target Surface Area (Sq. Yards):</label>
                    <input 
                      type="number"
                      value={calcConcreteVolume}
                      onChange={(e) => setCalcConcreteVolume(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 p-2 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-gray-400 font-bold mb-1">Thickness (Inches):</label>
                    <select 
                      value={calcConcreteThickness}
                      onChange={(e) => setCalcConcreteThickness(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 p-2 rounded-xl"
                    >
                      <option value="2">2&quot; Slab Pathing</option>
                      <option value="4">4&quot; Standard Driveway / Walkway</option>
                      <option value="6">6&quot; Heavy Truck Site Foundation</option>
                      <option value="8">8&quot; Industrial Structural Base</option>
                    </select>
                  </div>

                  <button 
                    type="button" onClick={handleRunConcreteCalc}
                    className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-bold p-2 rounded-xl uppercase text-[10.5px] cursor-pointer"
                  >
                    Calculate 32.5N Cement count
                  </button>
                </div>
              </div>

              {concreteResult && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-xl space-y-1.5 animate-fadeIn">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] text-gray-500 font-bold">50kg SANS Cement Bags:</span>
                    <span className="font-mono text-base font-black text-[#004C97]">{concreteResult.bags} bags</span>
                  </div>
                  <div className="flex justify-between items-baseline border-t border-blue-200 pt-1">
                    <span className="text-[10px] text-gray-500 font-bold">Est. Trade Price Subtotal:</span>
                    <span className="font-mono font-black text-green-700 font-bold">E {concreteResult.cost.toLocaleString()}</span>
                  </div>

                  <button 
                    type="button"
                    onClick={() => {
                      if (activeProj) {
                        handleAddItemToProject("P-001", concreteResult.bags);
                      } else {
                        alert("Select or create an active project in the Dashboard Tab first.");
                      }
                    }}
                    className="w-full bg-white hover:bg-gray-100 border border-[#004C97] text-[#004C97] font-extrabold text-[10px] p-1.5 mt-1 rounded uppercase"
                  >
                    + Bind to Active Project materials
                  </button>
                </div>
              )}
            </div>

            {/* MASONRY SURFACE SURFACING ESTIMATOR */}
            <div className="bg-white border border-gray-200 p-5 rounded-2xl flex flex-col justify-between shadow-xs hover:shadow-sm transition-all">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                  <Layers className="w-5 h-5 text-orange-505" />
                  <h4 className="font-black text-gray-950 uppercase text-[11px] tracking-wider">Brick & Block Surface counter</h4>
                </div>

                <div className="space-y-3 font-sans text-xs">
                  <div>
                    <label className="block text-[10px] uppercase text-gray-400 font-bold mb-1">Wall Surface Area (Sq. Meters):</label>
                    <input 
                      type="number"
                      value={calcBrickArea}
                      onChange={(e) => setCalcBrickArea(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 p-2 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-gray-400 font-bold mb-1">Brick Block Type:</label>
                    <select 
                      value={calcBrickType}
                      onChange={(e) => setCalcBrickType(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 p-2 rounded-xl"
                    >
                      <option value="stock">Standard Red Clay Stock Brick (Double Skin)</option>
                      <option value="maxi">Maxi Building Cement Block (Single Skin)</option>
                      <option value="hollow">Hollow Aggregate Block M150 (Structural Grid)</option>
                    </select>
                  </div>

                  <button 
                    type="button" onClick={handleRunBrickCalc}
                    className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-bold p-2 rounded-xl uppercase text-[10.5px] cursor-pointer"
                  >
                    Estimate SABS Brick Count
                  </button>
                </div>
              </div>

              {brickResult && (
                <div className="mt-4 p-3 bg-orange-50 border border-orange-100 rounded-xl space-y-1.5 animate-fadeIn">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] text-gray-500 font-bold">Estimated Bricks count:</span>
                    <span className="font-mono text-base font-black text-orange-950">{brickResult.bricks} units</span>
                  </div>
                  <div className="flex justify-between items-baseline border-t border-orange-200 pt-1">
                    <span className="text-[10px] text-gray-500 font-bold">Est. Trade Price Subtotal:</span>
                    <span className="font-mono font-black text-green-700 font-bold">E {brickResult.cost.toLocaleString()}</span>
                  </div>

                  <button 
                    type="button"
                    onClick={() => {
                      if (activeProj) {
                        handleAddItemToProject("P-005", brickResult.bricks);
                      } else {
                        alert("Select or create an active project in the Dashboard Tab first.");
                      }
                    }}
                    className="w-full bg-white hover:bg-gray-100 border border-orange-300 text-orange-850 font-extrabold text-[10px] p-1.5 mt-1 rounded uppercase"
                  >
                    + Bind to Active Project materials
                  </button>
                </div>
              )}
            </div>

            {/* CERAMIC TILES BUFFER ESTIMATOR */}
            <div className="bg-white border border-gray-200 p-5 rounded-2xl flex flex-col justify-between shadow-xs hover:shadow-xs transition-all">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                  <ClipboardCheck className="w-5 h-5 text-green-500" />
                  <h4 className="font-black text-gray-950 uppercase text-[11px] tracking-wider">Ceramic Tiles & Waste Margin</h4>
                </div>

                <div className="space-y-3 font-sans text-xs">
                  <div>
                    <label className="block text-[10px] uppercase text-gray-400 font-bold mb-1">Floor Surface Area (Sq. Meters):</label>
                    <input 
                      type="number"
                      value={calcTileArea}
                      onChange={(e) => setCalcTileArea(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 p-2 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-gray-400 mb-1">Waste Margin %:</label>
                      <input 
                        type="number"
                        value={calcTileWaste}
                        onChange={(e) => setCalcTileWaste(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 p-2 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-gray-400 mb-1">Box Sqm Size:</label>
                      <input 
                        type="number" step="0.01"
                        value={calcTileBoxSize}
                        onChange={(e) => setCalcTileBoxSize(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 p-2 rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <button 
                    type="button" onClick={handleRunTileCalc}
                    className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-bold p-2 rounded-xl uppercase text-[10.5px] cursor-pointer"
                  >
                    Estimate SABS Tiles Box counts
                  </button>
                </div>
              </div>

              {tileResult && (
                <div className="mt-4 p-3 bg-green-50 border border-green-100 rounded-xl space-y-1.5 animate-fadeIn">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] text-gray-500 font-bold">Standard Boxes count:</span>
                    <span className="font-mono text-base font-black text-green-905">{tileResult.boxes} boxes</span>
                  </div>
                  <div className="flex justify-between items-baseline border-t border-green-200 pt-1">
                    <span className="text-[10px] text-gray-505 font-bold">Est. Trade Price Subtotal:</span>
                    <span className="font-mono font-black text-green-700 font-bold font-sans">E {tileResult.cost.toLocaleString()}</span>
                  </div>

                  <button 
                    type="button"
                    onClick={() => {
                      if (activeProj) {
                        handleAddItemToProject("P-008", tileResult.boxes);
                      } else {
                        alert("Select or create an active project in the Dashboard Tab first.");
                      }
                    }}
                    className="w-full bg-white hover:bg-gray-100 border border-green-300 text-green-800 font-extrabold text-[10px] p-1.5 mt-1 rounded uppercase"
                  >
                    + Bind to Active Project materials
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}


      {/* 5. SAVED PROJECT QUOTES SECTION */}
      {activeSubTab === "quotes" && (
        <div className="space-y-6 animate-fadeIn" id="builder-quotes-view">
          <div className="border-b border-gray-150 pb-4 text-left">
            <h3 className="text-base font-extrabold text-gray-900 uppercase">My Saved SADC Project Quotations</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Review and track all pending, approved, and invoiced quotation sheets generated for your registered builder profile.
            </p>
          </div>

          <div className="space-y-4">
            {allQuotes.filter(q => q.email?.toLowerCase() === currentUser?.email?.toLowerCase()).length === 0 ? (
              <div className="p-10 text-center bg-gray-50 border border-gray-200 rounded-2xl">
                <FileText className="w-10 h-10 text-gray-300 mx-auto" />
                <p className="text-xs text-gray-450 italic mt-2">
                  No registered active quotations found under your builder email profile. Utilize the main <strong>Draft Custom Schedule Request</strong> form to formulate quote parameters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="quotes-history-grid">
                {allQuotes
                  .filter(q => q.email?.toLowerCase() === currentUser?.email?.toLowerCase())
                  .map((quote) => (
                    <div key={quote.id} className="bg-white border border-gray-200 p-5 rounded-2xl shadow-xs text-left h-52 flex flex-col justify-between" id={`quote-history-${quote.id}`}>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center bg-gray-50 p-1 rounded-lg">
                          <span className="font-mono text-[9.5px] text-[#004C97] font-black uppercase">REF: {quote.id}</span>
                          <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                            quote.status === "Approved" ? "bg-green-105 text-green-700 animate-pulse border border-green-200" :
                            quote.status === "Invoiced" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-[#F7941D]"
                          }`}>
                            {quote.status}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-gray-900 text-xs">Project: {quote.projectType}</h4>
                        <p className="text-[10.5px] text-gray-500 line-clamp-2 h-7 font-sans">{quote.notes || "No special schedule notes logged."}</p>
                      </div>

                      <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline mt-4">
                        <div className="font-mono">
                          <span className="text-[9.5px] text-gray-400 block uppercase">Calculated spec total:</span>
                          <span className="text-sm font-black text-gray-950">E {Number(quote.totalPrice).toFixed(2)}</span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              // Let the App or page layout render custom tax invoice for this quote
                              // In CustomerPortal, checking quote status displaysTaxInvoice. Let's do that!
                              // Open checkout Mode on quote
                              // In our component, let's open details or checkout
                              setSelectedProjectId(null);
                              // We can trigger parent visual changes if needed
                              alert("Invoice specifications loaded instantly. Open the Customer Portal page to complete TAX INVOICE prints.");
                            }}
                            className="bg-gray-50 border border-gray-200 hover:border-[#004C97] text-gray-650 hover:text-[#004C97] font-bold px-3 py-1.5 rounded-xl text-[10px] transition-colors"
                          >
                            Inspection
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                }
              </div>
            )}
          </div>
        </div>
      )}


      {/* 6. PRIORITY SUPPORT DESK */}
      {activeSubTab === "support" && (
        <div className="space-y-6 animate-fadeIn text-xs lg:text-sm text-left" id="priority-enterprise-support">
          <div className="border-b border-gray-150 pb-4">
            <h3 className="text-base font-extrabold text-gray-900 uppercase">SADC Builder Priority support Desk</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Approved independent builders are paired with on-site territory sales executives to inspect schedules, confirm aggregate loads, and unlock project pricing reserves.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Submit priority inquiry ticket */}
            <form onSubmit={handleCreateTicket} className="lg:col-span-5 bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-4">
              <h4 className="font-extrabold uppercase text-[10px] tracking-wider text-gray-450 pb-2 border-b border-gray-100/60">
                Log Priority Builder Inquiry
              </h4>

              {supportSuccess && (
                <div className="p-3 bg-green-50 text-green-700 border border-green-200 text-xs text-center rounded font-bold">
                  {supportSuccess}
                </div>
              )}

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Subject / Objective *</label>
                <input 
                  type="text" required placeholder="e.g. BOQ custom bulk rebar pricing"
                  value={supportSubject} onChange={(e) => setSupportSubject(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2 text-xs rounded-xl"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Inquiry / Custom specifications schedule details *</label>
                <textarea 
                  required rows={4} placeholder="Please provide exact specs: concrete setting rates, metal mesh dimensions, customized PVC fittings list requirements..."
                  value={supportMessage} onChange={(e) => setSupportMessage(e.target.value)}
                  className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl h-24"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-bold p-2.5 rounded-xl uppercase text-xs tracking-wider cursor-pointer"
              >
                Dispatch priority request
              </button>
            </form>

            {/* Rep details and ticket list */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* SADC Regional Contacts */}
              <div className="bg-white p-5 rounded-2xl border border-gray-150 space-y-3">
                <h4 className="font-extrabold text-xs uppercase text-gray-700">Dedicated Matsapha Territory Contacts</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 font-sans text-xs">
                  <div className="p-3 bg-slate-50 border border-gray-150 rounded-xl space-y-1">
                    <span className="font-extrabold text-gray-800">Siphiwo Khumalo</span>
                    <p className="text-[10.5px] text-gray-450">Mega Mica Senior Estimator Representative</p>
                    <p className="text-orange-550 font-bold">Telf: +268 7604 9081</p>
                    <p className="text-gray-400 font-mono text-[9px]">skhumalo@megamica.sz</p>
                  </div>

                  <div className="p-3 bg-slate-50 border border-gray-150 rounded-xl space-y-1">
                    <span className="font-extrabold text-gray-800 font-sans">Terrance Dlamini</span>
                    <p className="text-[10.5px] text-gray-450">Bulk Logistics & Fleet Scheduling Marshall</p>
                    <p className="text-orange-550 font-bold">Telf: +268 7609 1102</p>
                    <p className="text-gray-400 font-mono text-[9px]">tdlamini@megamica.sz</p>
                  </div>
                </div>
              </div>

              {/* Tickets repository history */}
              <div className="bg-white p-5 rounded-2xl border border-gray-150 space-y-3">
                <h4 className="font-extrabold text-xs uppercase text-gray-700">Active Inquiry & Quote Reserve pipeline</h4>
                
                <div className="space-y-3">
                  {supportTickets.map((t, index) => (
                    <div key={index} className="p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs space-y-2 text-left">
                      <div className="flex justify-between items-center border-b border-gray-250 pb-1.5 font-sans">
                        <span className="font-mono text-[9.5px] font-black text-[#004C97] bg-blue-50 px-2 py-0.5 rounded">{t.id}</span>
                        <span className="text-[10px] text-gray-405 font-mono">{t.date}</span>
                      </div>
                      <h5 className="font-bold text-gray-900">Obj: {t.subject}</h5>
                      <p className="text-[11px] text-gray-550 font-sans leading-relaxed">{t.message}</p>
                      
                      <div className="flex justify-between items-center pt-2 border-t border-gray-250">
                        <span className="text-[9.5px] bg-emerald-50 text-emerald-700 border border-emerald-100 font-black px-2 py-0.5 rounded uppercase tracking-wide font-mono animate-pulse">
                          {t.status}
                        </span>
                      </div>

                      {t.replies && t.replies.map((rep: string, rIdx: number) => (
                        <div key={rIdx} className="bg-white border border-orange-100 p-2.5 rounded-lg text-[11px] text-orange-950 mt-2 font-mono italic leading-relaxed">
                          <strong>Reply:</strong> {rep}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
