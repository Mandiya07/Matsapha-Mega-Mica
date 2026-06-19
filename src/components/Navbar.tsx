import React, { useState } from "react";
import { Hammer, Search, Phone, Clock, MapPin, ClipboardList, ShieldAlert, Heart, Menu, X, User } from "lucide-react";
import { Product } from "../types";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  products: Product[];
  onSearchProduct: (p: Product) => void;
  contractorApproved: boolean;
  currentUser: any;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  products,
  onSearchProduct,
  contractorApproved,
  currentUser
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simple intelligent autocomplete filtering over the product database
  const suggestions = searchQuery.trim() === "" 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);

  const handleSuggestionClick = (product: Product) => {
    onSearchProduct(product);
    setSearchQuery("");
    setShowSuggestions(false);
    setActiveTab("catalogue");
  };

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "catalogue", label: "Product Catalogue" },
    { id: "estimators", label: "Calculators" },
    { id: "gallery", label: "Inspiration Gallery" },
    { id: "services", label: "Store Services" },
    { id: "diy", label: "Knowledge Centre" },
    { id: "contractor", label: "Contractor Portal" },
    { id: "careers", label: "Careers & About" },
    { id: "contact", label: "Contact Us" },
    { id: "account", label: "Customer Portal" },
    { id: "admin", label: "Staff Portal" },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm" id="main-header">
      {/* Top Utility Information Bar */}
      <div className="bg-[#004C97] text-white text-xs py-2 px-4 flex flex-wrap justify-between items-center z-50" id="top-bar">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#F7941D]" />
            Shop B1 Matsapha Lifestyle Centre, Eswatini
          </span>
          <span className="flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-[#F7941D]" />
            +268 2518 7851
          </span>
        </div>
        <div className="flex items-center gap-4 flex-wrap mt-0.5 sm:mt-0">
          <span className="flex items-center gap-1 bg-[#003c78] px-2 py-0.5 rounded text-[11px]">
            <Clock className="w-3 h-3 text-[#F7941D]" />
            Mon-Sat 08:00 - 17:00 | Sun 09:00 - 13:00
          </span>
          {contractorApproved && (
            <span className="animate-pulse bg-[#4CAF50] text-[#004C97] font-bold px-2 py-0.5 rounded text-[11px] flex items-center gap-1">
              ✓ Trade Discount Active
            </span>
          )}
        </div>
      </div>

      {/* Main Branding and Search Segment */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row gap-4 justify-between items-center" id="brand-segment">
        <div 
          className="flex items-center gap-2.5 cursor-pointer group" 
          onClick={() => { setActiveTab("home"); setMobileMenuOpen(false); }}
          id="logo-wrap"
        >
          <div className="w-10 h-10 bg-[#F7941D] rounded-lg flex items-center justify-center text-white shadow-md group-hover:bg-[#e08412] transition-colors">
            <Hammer className="w-5 h-5 -rotate-12" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#004C97] leading-none">
              MATSAPHA <span className="text-[#F7941D]">MEGA MICA</span>
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mt-1">Eswatini DIY Depot</p>
          </div>
        </div>

        {/* Intelligent Autocomplete Search Frame */}
        <div className="relative w-full md:max-w-md" id="search-frame">
          <div className="relative">
            <input 
              type="text"
              placeholder="Search by Product, Category, Brand, SKU..."
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 pl-4 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-[#004C97] focus:bg-white text-gray-800 transition-all"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-2.5 cursor-pointer" />
          </div>

          {/* Autocomplete Dropdown Panel */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-10 left-0 right-0 bg-white border border-gray-100 rounded-lg shadow-xl z-50 text-xs max-h-60 overflow-y-auto" id="search-suggestions">
              <div className="p-2 border-b border-gray-50 text-[10px] uppercase font-bold tracking-wider text-gray-400">Search Results</div>
              {suggestions.map((p) => (
                <div 
                  key={p.id}
                  className="px-3 py-2.5 hover:bg-gray-50 cursor-pointer flex justify-between items-center border-b border-gray-50 last:border-0"
                  onMouseDown={() => handleSuggestionClick(p)}
                >
                  <div>
                    <div className="font-semibold text-gray-900">{p.name}</div>
                    <div className="text-[10px] text-gray-400 font-mono">{p.brand} • {p.category}</div>
                  </div>
                  <div className="text-[#004C97] font-semibold font-mono">E{p.price}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Wishlist & Cart Utilities */}
        <div className="flex items-center gap-3" id="nav-utilities">
          <button 
            id="account-btn"
            onClick={() => setActiveTab("account")}
            className={`p-2.5 rounded-full relative transition-all ${
              activeTab === "account" 
                ? "bg-blue-50 text-[#004C97] border border-blue-200" 
                : "text-gray-500 hover:bg-gray-105 hover:text-[#004C97]"
            }`}
            title="Customer Portal"
          >
            <User className="w-5 h-5" />
            {currentUser && (
              <span className="absolute bottom-1 right-1 bg-green-500 rounded-full w-2.5 h-2.5 border border-white"></span>
            )}
          </button>

          <button 
            id="wishlist-btn"
            onClick={onOpenWishlist}
            className="p-2.5 rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-500 relative transition-transform"
            title="View Saved Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                {wishlistCount}
              </span>
            )}
          </button>

          <button 
            id="cart-btn"
            onClick={onOpenCart}
            className="bg-[#004C97] hover:bg-[#003c78] text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 shadow-sm transition-transform active:scale-95"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Online Quote Request</span>
            {cartCount > 0 && (
              <span className="bg-[#F7941D] text-white font-black text-[10px] px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburguer Toggle */}
          <button 
            id="mobile-toggle"
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:block bg-gray-50 border-t border-gray-100" id="desktop-nav">
        <div className="max-w-7xl mx-auto px-4 flex justify-start items-center gap-1 text-xs font-semibold">
          {menuItems.map((item) => (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`px-5 py-3 border-b-2 transition-all cursor-pointer ${
                activeTab === item.id 
                  ? "border-[#F7941D] text-[#004C97] bg-white font-bold" 
                  : "border-transparent text-gray-600 hover:text-[#004C97] hover:bg-gray-100/50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-2 flex flex-col gap-1 shadow-lg absolute left-0 right-0 top-full z-50 animate-fadeIn" id="mobile-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left py-2.5 px-3 rounded text-xs font-semibold transition-colors ${
                activeTab === item.id 
                  ? "bg-[#004C97]/5 text-[#004C97]" 
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
