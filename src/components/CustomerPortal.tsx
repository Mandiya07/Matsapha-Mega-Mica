import React, { useState, useEffect } from "react";
import { 
  User, Mail, Lock, Phone, Shield, Home, ClipboardList, 
  ShoppingBag, Heart, MapPin, CreditCard, Download, LogOut, 
  ChevronRight, Plus, Trash2, Printer, Clock, CheckCircle2, 
  Truck, FileText, AlertCircle, Eye, EyeOff
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image?: string;
  description?: string;
}

interface CustomerPortalProps {
  onAddSpecialItems: (name: string, quantity: number, price: number, brand: string) => void;
  availableProducts: Product[];
  activeWishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  currentUser: any;
  onSetCurrentUser: (user: any) => void;
  onSyncWishlist: (wishlistIds: string[]) => void;
}

export default function CustomerPortal({
  onAddSpecialItems,
  availableProducts,
  activeWishlist,
  onToggleWishlist,
  onAddToCart,
  currentUser,
  onSetCurrentUser,
  onSyncWishlist
}: CustomerPortalProps) {
  // Navigation internal state
  const [activeSubTab, setActiveSubTab] = useState<"dashboard" | "profile" | "addresses" | "quotes" | "orders" | "wishlist">("dashboard");
  
  // Auth state
  const [isRegistering, setIsRegistering] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // Register form fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regIsContractor, setRegIsContractor] = useState(false);
  const [regContractorNo, setRegContractorNo] = useState("");
  
  // Feedback
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Profile Form fields
  const [profName, setProfName] = useState("");
  const [profPhone, setProfPhone] = useState("");
  const [profPassword, setProfPassword] = useState("");
  const [profConfirmPassword, setProfConfirmPassword] = useState("");
  const [profMarketing, setProfMarketing] = useState(true);
  const [profSms, setProfSms] = useState(true);

  // Address fields
  const [addrDelStreet, setAddrDelStreet] = useState("");
  const [addrDelCity, setAddrDelCity] = useState("Matsapha");
  const [addrDelProvince, setAddrDelProvince] = useState("Manzini");
  const [addrDelPostal, setAddrDelPostal] = useState("M202");
  
  const [addrBilStreet, setAddrBilStreet] = useState("");
  const [addrBilCity, setAddrBilCity] = useState("Matsapha");
  const [addrBilProvince, setAddrBilProvince] = useState("Manzini");
  const [addrBilPostal, setAddrBilPostal] = useState("M202");

  // Dynamic lists from backend
  const [userQuotes, setUserQuotes] = useState<any[]>([]);
  const [userOrders, setUserOrders] = useState<any[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);
  const [checkoutQuote, setCheckoutQuote] = useState<any | null>(null);

  // Checkout quote state
  const [payMethod, setPayMethod] = useState<"card" | "mobile" | "eft">("mobile");
  const [delMethod, setDelMethod] = useState<"pickup" | "delivery">("delivery");

  // Load account data from user state
  useEffect(() => {
    if (currentUser) {
      setProfName(currentUser.name || "");
      setProfPhone(currentUser.phone || "");
      setProfMarketing(currentUser.preferences?.marketing !== false);
      setProfSms(currentUser.preferences?.smsNotifications !== false);

      const addrs = currentUser.addresses || {};
      setAddrDelStreet(addrs.delivery?.street || "");
      setAddrDelCity(addrs.delivery?.city || "Matsapha");
      setAddrDelProvince(addrs.delivery?.province || "Manzini");
      setAddrDelPostal(addrs.delivery?.postalCode || "M202");
      
      setAddrBilStreet(addrs.billing?.street || "");
      setAddrBilCity(addrs.billing?.city || "Matsapha");
      setAddrBilProvince(addrs.billing?.province || "Manzini");
      setAddrBilPostal(addrs.billing?.postalCode || "M202");

      fetchUserQuotes();
      fetchUserOrders();
    }
  }, [currentUser]);

  const fetchUserQuotes = async () => {
    if (!currentUser) return;
    try {
      const r = await fetch("/api/quotes");
      if (r.ok) {
        const data = await r.json();
        // filter by student/user email
        const filtered = data.filter((q: any) => q.email?.toLowerCase() === currentUser.email?.toLowerCase());
        setUserQuotes(filtered);
      }
    } catch (err) {
      console.error("Error fetching user quotes", err);
    }
  };

  const fetchUserOrders = async () => {
    if (!currentUser) return;
    try {
      const r = await fetch(`/api/customers/orders?email=${encodeURIComponent(currentUser.email)}`);
      if (r.ok) {
        const data = await r.json();
        setUserOrders(data);
      }
    } catch (err) {
      console.error("Error fetching user orders", err);
    }
  };

  // Pre-fill demo login credentials
  const handleUseDemoCreds = () => {
    setLoginEmail("siphom.yati@gmail.com");
    setLoginPassword("password123");
    setSuccessMsg("Demo credentials populated. Click Login below.");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!loginEmail || !loginPassword) {
      setErrorMsg("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const r = await fetch("/api/customers/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });
      const data = await r.json();
      if (!r.ok) {
        setErrorMsg(data.error || "Authentication failed.");
      } else {
        onSetCurrentUser(data);
        setSuccessMsg(`Welcome back, ${data.name}!`);
        // Sync wishlist
        if (data.wishlist && data.wishlist.length > 0) {
          onSyncWishlist(data.wishlist);
        }
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch (err) {
      setErrorMsg("Network error trying to connect to authenticating servers.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!regName || !regEmail || !regPassword || !regConfirmPassword) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const r = await fetch("/api/customers/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName,
          email: regEmail,
          password: regPassword,
          phone: regPhone,
          contractorApproved: regIsContractor,
          contractorNumber: regContractorNo,
          preferences: { marketing: true, smsNotifications: true },
          addresses: {
            delivery: { street: "", city: "Matsapha", province: "Manzini", postalCode: "M202" },
            billing: { street: "", city: "Matsapha", province: "Manzini", postalCode: "M202" }
          }
        })
      });
      const data = await r.json();
      if (!r.ok) {
        setErrorMsg(data.error || "Registration failed.");
      } else {
        onSetCurrentUser(data);
        setSuccessMsg("Account successfully registered! Logging you in...");
        setIsRegistering(false);
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch (err) {
      setErrorMsg("Could not process registration request. Try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (profPassword && profPassword !== profConfirmPassword) {
      setErrorMsg("New passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const payload: any = {
        email: currentUser.email,
        name: profName,
        phone: profPhone,
        preferences: {
          marketing: profMarketing,
          smsNotifications: profSms
        }
      };

      if (profPassword) {
        payload.password = profPassword;
      }

      const r = await fetch("/api/customers/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await r.json();
      if (!r.ok) {
        setErrorMsg(data.error || "Could not save profile.");
      } else {
        onSetCurrentUser(data);
        setSuccessMsg("Profile information successfully saved.");
        setProfPassword("");
        setProfConfirmPassword("");
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch (err) {
      setErrorMsg("Connection failure updating profile metrics.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAddresses = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    setLoading(true);
    try {
      const payload = {
        email: currentUser.email,
        addresses: {
          delivery: {
            street: addrDelStreet,
            city: addrDelCity,
            province: addrDelProvince,
            postalCode: addrDelPostal
          },
          billing: {
            street: addrBilStreet,
            city: addrBilCity,
            province: addrBilProvince,
            postalCode: addrBilPostal
          }
        }
      };

      const r = await fetch("/api/customers/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await r.json();
      if (!r.ok) {
        setErrorMsg(data.error || "Could not save address info.");
      } else {
        onSetCurrentUser(data);
        setSuccessMsg("Delivery and billing addresses updated successfully.");
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch {
      setErrorMsg("Connection error saving addresses.");
    } finally {
      setLoading(false);
    }
  };

  // Sync wishlist to backend on change
  useEffect(() => {
    if (currentUser && activeWishlist) {
      const sync = async () => {
        try {
          await fetch("/api/customers/wishlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: currentUser.email,
              wishlist: activeWishlist.map((p) => p.id)
            })
          });
        } catch (e) {
          console.error("Wishlist sync error", e);
        }
      };
      sync();
    }
  }, [activeWishlist]);

  // Execute Invoice Checkout/Pay Quote
  const handlePlaceOrderFromQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutQuote || !currentUser) return;

    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const orderPayload = {
        customerEmail: currentUser.email,
        customerName: currentUser.name,
        phone: currentUser.phone || "+268 7600 0000",
        items: checkoutQuote.items,
        totalPrice: checkoutQuote.totalPrice,
        paymentMethod: payMethod,
        deliveryMethod: delMethod,
        deliveryAddress: delMethod === "delivery" ? {
          street: addrDelStreet || "Plot 42, Matsapha Industrial Area",
          city: addrDelCity || "Matsapha",
          province: addrDelProvince || "Manzini",
          postalCode: addrDelPostal || "M202"
        } : null,
        quoteId: checkoutQuote.id
      };

      const r = await fetch("/api/customers/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });

      if (r.ok) {
        setSuccessMsg(`Payment approved! Order successfully dispatched for packing.`);
        setCheckoutQuote(null);
        fetchUserQuotes();
        fetchUserOrders();
        setActiveSubTab("orders");
        setTimeout(() => setSuccessMsg(""), 6000);
      } else {
        const d = await r.json();
        setErrorMsg(d.error || "Checkout failed.");
      }
    } catch {
      setErrorMsg("Network error processing order transaction.");
    } finally {
      setLoading(false);
    }
  };

  // Trigger browser print for invoices
  const handlePrintInvoice = () => {
    window.print();
  };

  // Logout
  const handleLogout = () => {
    onSetCurrentUser(null);
    setActiveSubTab("dashboard");
    setSuccessMsg("Logged out successfully.");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  // Layout logic if NOT logged in
  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto my-12 bg-white rounded-3xl border border-gray-150 shadow-md overflow-hidden relative font-sans p-6 md:p-8" id="auth-box">
        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 bg-[#004C97]/10 text-[#004C97] mx-auto rounded-full flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold text-gray-950 tracking-tight">
            {isRegistering ? "Register Customer Account" : "Access Customer Portal"}
          </h2>
          <p className="text-xs text-gray-500">
            {isRegistering 
              ? "Sign up for smart SADC building orders & quote tracking." 
              : "Login below to check custom quotes, view purchase history & manage addresses."}
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-700 border border-red-200 text-xs p-3 rounded-xl mb-4 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-green-50 text-green-700 border border-green-200 text-xs p-3 rounded-xl mb-4 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {isRegistering ? (
          /* REGISTRATION FORM */
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">Full Name *</label>
              <div className="relative">
                <input 
                  type="text" 
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Sipho Mamba"
                  className="w-full bg-slate-50 border border-gray-200 p-2.5 pl-8 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                />
                <User className="absolute left-2.5 top-3 w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">Email Address *</label>
                <div className="relative">
                  <input 
                    type="email" 
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-slate-50 border border-gray-200 p-2.5 pl-8 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                  />
                  <Mail className="absolute left-2.5 top-3 w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">Phone Number</label>
                <div className="relative">
                  <input 
                    type="tel" 
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+268 7600 0000"
                    className="w-full bg-slate-50 border border-gray-200 p-2.5 pl-8 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                  />
                  <Phone className="absolute left-2.5 top-3 w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">Password *</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-gray-200 p-2.5 pl-8 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                  />
                  <Lock className="absolute left-2.5 top-3 w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">Confirm Password *</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-gray-200 p-2.5 pl-8 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                  />
                  <Lock className="absolute left-2.5 top-3 w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Contractor Registration fields */}
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-2xl">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={regIsContractor}
                  onChange={(e) => setRegIsContractor(e.target.checked)}
                  className="rounded text-[#004C97] focus:ring-[#004C97]"
                />
                <span className="text-xs font-semibold text-gray-700">I am a Professional General Contractor</span>
              </label>

              {regIsContractor && (
                <div className="mt-3 animate-fadeIn">
                  <label className="block text-[9px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">Contractor Certificate / SADC Registry ID</label>
                  <input 
                    type="text" 
                    value={regContractorNo}
                    onChange={(e) => setRegContractorNo(e.target.value)}
                    placeholder="e.g. MICA-CON-2026-X"
                    className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg uppercase outline-none focus:ring-2 focus:ring-[#004C97]/25"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Once verified, professional build rates will be auto-applied during quote checks.</p>
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-bold p-3 rounded-xl transition-all text-xs uppercase tracking-wide cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? "Creating Account..." : "Create Account"}
              <Shield className="w-3.5 h-3.5" />
            </button>

            <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
              Already have an account?{" "}
              <button 
                type="button" 
                onClick={() => setIsRegistering(false)} 
                className="text-[#004C97] font-bold hover:underline"
              >
                Sign In
              </button>
            </div>
          </form>
        ) : (
          /* LOGIN FORM */
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mb-1">Registered Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full bg-slate-50 border border-gray-200 p-2.5 pl-8 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                />
                <Mail className="absolute left-2.5 top-3 w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] uppercase tracking-wider font-extrabold text-gray-400">Password</label>
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[10px] text-gray-400 hover:text-gray-600 font-semibold flex items-center gap-1"
                >
                  {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-gray-200 p-2.5 pl-8 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                />
                <Lock className="absolute left-2.5 top-3 w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-bold p-3 rounded-xl transition-all text-xs uppercase tracking-wide cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? "Authenticating..." : "Login"}
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* DEMO TOOL: Quick seed login */}
            <div className="mt-4 p-3 bg-orange-50 border border-orange-100 rounded-2xl text-center space-y-2">
              <span className="text-[10px] font-black uppercase text-[#F7941D] tracking-widest block">System Test Sandbox</span>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                Test with pre-seeded order history, active builder discounts, and saved addresses:
              </p>
              <button 
                type="button" 
                onClick={handleUseDemoCreds}
                className="bg-white hover:bg-gray-50 border border-orange-200 hover:border-[#F7941D] text-[#F7941D] text-[10.5px] font-bold px-3 py-1.5 rounded-lg transition-all"
              >
                ⚡ Use Pre-seeded Account (Sipho Yati)
              </button>
            </div>

            <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
              Don't have a login yet?{" "}
              <button 
                type="button" 
                onClick={() => setIsRegistering(true)} 
                className="text-[#004C97] font-bold hover:underline"
              >
                Sign Up Now
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  /* LOGGED IN ACCOUNT INTERFACE */
  return (
    <div className="max-w-7xl mx-auto py-4 font-sans text-xs" id="customer-portal-workspace">
      {/* Dynamic Feedback Toasts */}
      {successMsg && (
        <div className="bg-green-500 text-white p-3.5 rounded-xl border border-green-600 shadow-lg text-xs font-bold fixed bottom-6 right-6 z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-500 text-white p-3.5 rounded-xl border border-red-600 shadow-lg text-xs font-bold fixed bottom-6 right-6 z-50 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-gray-150 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-4 min-h-[600px]">
        
        {/* SIDEBAR NAVIGATION segments */}
        <div className="bg-gray-50/70 border-r border-gray-150 p-6 flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Customer Brief Card */}
            <div className="space-y-2 border-b border-gray-200 pb-5">
              <div className="w-12 h-12 bg-[#004C97] text-white rounded-full flex items-center justify-center font-black text-sm uppercase shadow-sm">
                {currentUser.name ? currentUser.name.split(" ").map(n => n[0]).join("") : "U"}
              </div>
              <div>
                <h3 className="font-extrabold text-[#004C97] text-sm leading-tight">{currentUser.name}</h3>
                <span className="text-[10px] text-gray-400 block break-all font-mono">{currentUser.email}</span>
                {currentUser.contractorApproved && (
                  <span className="inline-block mt-1 bg-green-100 text-green-700 text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider">
                    ✓ Verified Builder ({currentUser.contractorNumber || "Active"})
                  </span>
                )}
              </div>
            </div>

            {/* Nav Menu links */}
            <nav className="flex flex-col gap-1.5" id="customer-nav">
              <button 
                onClick={() => { setActiveSubTab("dashboard"); setSelectedInvoice(null); setCheckoutQuote(null); }}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left font-bold transition-all ${activeSubTab === "dashboard" ? "bg-[#004C97] text-white shadow-xs" : "text-gray-650 hover:bg-gray-100"}`}
              >
                <User className="w-4 h-4" />
                <span>Dashboard Home</span>
              </button>

              <button 
                onClick={() => { setActiveSubTab("quotes"); setSelectedInvoice(null); setCheckoutQuote(null); }}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left font-bold transition-all ${activeSubTab === "quotes" ? "bg-[#004C97] text-white shadow-xs" : "text-gray-650 hover:bg-gray-100"}`}
              >
                <ClipboardList className="w-4 h-4" />
                <span>Track Quotes</span>
                {userQuotes.length > 0 && (
                  <span className={`ml-auto text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${activeSubTab === "quotes" ? "bg-white text-[#004C97]" : "bg-orange-100 text-[#F7941D]"}`}>
                    {userQuotes.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => { setActiveSubTab("orders"); setSelectedInvoice(null); setCheckoutQuote(null); }}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left font-bold transition-all ${activeSubTab === "orders" ? "bg-[#004C97] text-white shadow-xs" : "text-gray-650 hover:bg-gray-100"}`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order History</span>
                {userOrders.length > 0 && (
                  <span className={`ml-auto text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${activeSubTab === "orders" ? "bg-white text-[#004C97]" : "bg-blue-100 text-[#004C97]"}`}>
                    {userOrders.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => { setActiveSubTab("wishlist"); setSelectedInvoice(null); setCheckoutQuote(null); }}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left font-bold transition-all ${activeSubTab === "wishlist" ? "bg-[#004C97] text-white shadow-xs" : "text-gray-650 hover:bg-gray-100"}`}
              >
                <Heart className="w-4 h-4" />
                <span>Saved Wishlist</span>
                {activeWishlist.length > 0 && (
                  <span className={`ml-auto text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${activeSubTab === "wishlist" ? "bg-white text-[#004C97]" : "bg-red-50 text-red-500"}`}>
                    {activeWishlist.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => { setActiveSubTab("addresses"); setSelectedInvoice(null); setCheckoutQuote(null); }}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left font-bold transition-all ${activeSubTab === "addresses" ? "bg-[#004C97] text-white shadow-xs" : "text-gray-650 hover:bg-gray-100"}`}
              >
                <MapPin className="w-4 h-4" />
                <span>Delivery Addresses</span>
              </button>

              <button 
                onClick={() => { setActiveSubTab("profile"); setSelectedInvoice(null); setCheckoutQuote(null); }}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left font-bold transition-all ${activeSubTab === "profile" ? "bg-[#004C97] text-white shadow-xs" : "text-gray-650 hover:bg-gray-100"}`}
              >
                <Shield className="w-4 h-4" />
                <span>Security & Profile</span>
              </button>
            </nav>
          </div>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-2.5 p-2.5 w-full rounded-xl text-left font-extrabold text-red-600 hover:bg-red-50 transition-colors mt-6"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>


        {/* MAIN DISPLAY PORT */}
        <div className="lg:col-span-3 p-6 md:p-8 space-y-6 overflow-y-auto">

          {/* ACTIVE INVOICE PRINT OUT MODAL/PREVIEW */}
          {selectedInvoice && (
            <div className="space-y-6 animate-fadeIn" id="invoice-display-view">
              <div className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl border border-gray-150">
                <button 
                  onClick={() => setSelectedInvoice(null)} 
                  className="text-xs text-gray-500 hover:text-gray-700 font-bold uppercase tracking-wider"
                >
                  ← Back to Account List
                </button>
                <div className="flex gap-2">
                  <button 
                    onClick={handlePrintInvoice}
                    className="bg-[#004C97] hover:bg-blue-800 text-white px-3 py-1.5 rounded-lg font-bold uppercase tracking-wide flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Invoice</span>
                  </button>
                </div>
              </div>

              {/* STYLED TAX INVOICE FORMAT FOR ESWATINI REGISTRY */}
              <div className="bg-white p-8 border border-gray-300 rounded-3xl shadow-sm text-xs font-sans ring-1 ring-black/5 leading-relaxed max-w-3xl mx-auto" id="printable-invoice">
                <div className="flex justify-between items-start border-b border-gray-200 pb-6 gap-4">
                  <div className="space-y-2">
                    <span className="text-[10px] tracking-wider uppercase font-black text-[#004C97] bg-blue-50 px-2 py-1 rounded">Matsapha Mega Mica</span>
                    <h1 className="text-xl font-extrabold tracking-tight text-gray-950 mt-1">Matsapha Lifestyle Store</h1>
                    <p className="text-gray-500 text-[11px] leading-tight font-sans">
                      Shop 14, Matsapha Lifestyle Centre<br />
                      Matsapha, Eswatini<br />
                      SADC TAX REG: SD-9023412-M<br />
                      Phone: +268 2518 7851
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="text-lg font-black uppercase text-[#F7941D] tracking-widest block">TAX INVOICE</span>
                    <span className="font-mono text-gray-400 text-[10px] block">REF ID: {selectedInvoice.id}</span>
                    <span className="text-gray-500 block">Date: {new Date(selectedInvoice.createdAt || "").toLocaleDateString()}</span>
                    <span className={`inline-block text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      selectedInvoice.status === "Delivered" || selectedInvoice.status === "Completed"
                        ? "bg-green-100 text-green-700" 
                        : "bg-blue-100 text-blue-700 animate-pulse"
                    }`}>
                      {selectedInvoice.status === "Delivered" ? "PAID & DELIVERED" : "PAID - PROCESSING"}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 py-6 border-b border-gray-150">
                  <div className="space-y-1">
                    <span className="font-extrabold uppercase text-[10px] tracking-wider text-gray-400 block">Billed To:</span>
                    <p className="font-bold text-gray-800">{selectedInvoice.customerName || currentUser.name}</p>
                    <p className="text-gray-500">{selectedInvoice.customerEmail || currentUser.email}</p>
                    <p className="text-gray-500">{selectedInvoice.phone || currentUser.phone || "No Phone Registered"}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <span className="font-extrabold uppercase text-[10px] tracking-wider text-gray-400 block">Fulfillment Method:</span>
                    <p className="font-bold text-gray-800 capitalize">{selectedInvoice.deliveryMethod || "pickup"}</p>
                    {selectedInvoice.deliveryMethod === "delivery" && selectedInvoice.deliveryAddress && (
                      <p className="text-gray-500 font-sans text-[11px] leading-snug">
                        {selectedInvoice.deliveryAddress.street},<br />
                        {selectedInvoice.deliveryAddress.city}, {selectedInvoice.deliveryAddress.province}, {selectedInvoice.deliveryAddress.postalCode}
                      </p>
                    )}
                    {selectedInvoice.paymentMethod && (
                      <p className="text-gray-500 mt-1">Payment Method: <span className="uppercase font-bold text-gray-700">{selectedInvoice.paymentMethod}</span></p>
                    )}
                  </div>
                </div>

                {/* LINE ITEMS BREAKDOWN */}
                <table className="w-full text-left border-collapse mt-6">
                  <thead>
                    <tr className="border-b border-gray-400 text-[10px] uppercase font-bold text-gray-500">
                      <th className="py-2">Item Description</th>
                      <th className="py-2 text-center">Qty</th>
                      <th className="py-2 text-right">Unit Price</th>
                      <th className="py-2 text-right">Total (SZL/ZAR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-[11px]">
                    {selectedInvoice.items && selectedInvoice.items.map((item: any, i: number) => (
                      <tr key={i} className="text-gray-700">
                        <td className="py-2.5 font-semibold">
                          {item.name}
                          {item.brand && <span className="font-mono text-[9px] text-gray-400 block uppercase font-normal">{item.brand}</span>}
                        </td>
                        <td className="py-2.5 text-center">{item.quantity}</td>
                        <td className="py-2.5 text-right font-mono">E {item.price.toFixed(2)}</td>
                        <td className="py-2.5 text-right font-mono font-bold">E {(item.price * item.quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* SUMS BLOCK */}
                <div className="mt-8 border-t border-gray-300 pt-5 space-y-1.5 text-right w-1/2 ml-auto">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal Excl. Taxes</span>
                    <span className="font-mono">E {(selectedInvoice.totalPrice / 1.15).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>VAT Standard (15% Swaziland Rate)</span>
                    <span className="font-mono">E {(selectedInvoice.totalPrice - (selectedInvoice.totalPrice / 1.15)).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-950 font-black text-xs pt-2 border-t border-gray-200">
                    <span>Grand Total Due</span>
                    <span className="font-mono text-gray-950">E {Number(selectedInvoice.totalPrice).toFixed(2)}</span>
                  </div>
                </div>

                {/* INVOICE REGULATION FOOTER */}
                <div className="mt-12 text-center text-[10px] text-gray-400 border-t border-gray-100 pt-5 font-sans leading-relaxed">
                  Thank you for shopping at Matsapha Mega Mica, your premier hardware partner in the Kingdom of Eswatini.<br />
                  All materials are supplied according to SABS/SADC and builder industry standards. Returns must be filed in 14 days with original slip and original packing parameters intact.
                </div>
              </div>
            </div>
          )}


          {/* PAYING / CHECKOUT ACTIVE INVOICE OR QUOTE MODULE */}
          {checkoutQuote && (
            <div className="space-y-6 animate-fadeIn" id="checkout-quote-view">
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-2xl">
                <h3 className="font-black text-gray-950 dark:text-white uppercase text-[10.5px] tracking-wider">
                  Complete Payment Checkout
                </h3>
                <button 
                  onClick={() => setCheckoutQuote(null)} 
                  className="text-[10px] text-red-500 font-extrabold hover:underline"
                >
                  Cancel & Go Back
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* Checkout selection details */}
                <form onSubmit={handlePlaceOrderFromQuote} className="md:col-span-7 bg-white border border-gray-200 p-5 rounded-2xl space-y-4">
                  <h4 className="font-bold text-xs uppercase text-[#004C97] tracking-wide border-b border-gray-100 pb-2">Fulfillment & Payment Options</h4>
                  
                  {/* Fulfillment trigger */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold text-gray-400">Fulfillment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                      <div 
                        onClick={() => setDelMethod("pickup")}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${delMethod === 'pickup' ? 'border-[#004C97] bg-blue-50 text-[#004C97] font-bold' : 'border-gray-200 text-gray-500'}`}
                      >
                        <Home className="w-4 h-4" />
                        <span>Pickup at Store</span>
                      </div>
                      <div 
                        onClick={() => setDelMethod("delivery")}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${delMethod === 'delivery' ? 'border-[#004C97] bg-blue-50 text-[#004C97] font-bold' : 'border-gray-200 text-gray-500'}`}
                      >
                        <Truck className="w-4 h-4" />
                        <span>Home Delivery</span>
                      </div>
                    </div>
                  </div>

                  {/* Delivery address auto populated */}
                  {delMethod === "delivery" && (
                    <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl space-y-3 mt-2">
                      <h5 className="font-bold text-gray-700 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-orange-500" />
                        <span>Selected SADC Delivery Address:</span>
                      </h5>
                      {addrDelStreet ? (
                        <p className="text-[11px] text-gray-600 bg-white border border-gray-100 p-2.5 rounded-lg leading-relaxed">
                          <strong>Street:</strong> {addrDelStreet}<br />
                          <strong>City:</strong> {addrDelCity || "Matsapha"}, {addrDelProvince || "Manzini"} {addrDelPostal}
                        </p>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-[10px] text-red-500 italic">No delivery address saved. Enter one below or go to Delivery Addresses tab:</p>
                          <input 
                            type="text" 
                            required
                            placeholder="Home Street & Plot, e.g. Plot 42 Industrial Ave"
                            value={addrDelStreet}
                            onChange={(e) => setAddrDelStreet(e.target.value)}
                            className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Payment Methods */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold text-gray-400">Secure Payment Channel</label>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div 
                        onClick={() => setPayMethod("mobile")}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer text-center transition-colors ${payMethod === 'mobile' ? 'border-orange-500 bg-orange-50 text-[#F7941D] font-bold' : 'border-gray-200 text-gray-500'}`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span className="text-[10px]">MTN MobileMoney</span>
                      </div>
                      <div 
                        onClick={() => setPayMethod("card")}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer text-center transition-colors ${payMethod === 'card' ? 'border-purple-300 bg-purple-50 text-[#004C97] font-bold' : 'border-gray-200 text-gray-500'}`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span className="text-[10px]">Visa/MasterCard</span>
                      </div>
                      <div 
                        onClick={() => setPayMethod("eft")}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer text-center transition-colors ${payMethod === 'eft' ? 'border-blue-300 bg-blue-50 text-[#004C97] font-bold' : 'border-gray-200 text-gray-500'}`}
                      >
                        <FileText className="w-4 h-4" />
                        <span className="text-[10px]">Secure EFT</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-[#004C97] hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    {loading ? "Processing Secure Payment..." : "Approve Payment & Finalize Order"}
                  </button>
                </form>

                {/* Cart breakdown sidebar */}
                <div className="md:col-span-5 bg-gray-50 p-5 rounded-2xl border border-gray-150 space-y-3">
                  <h4 className="font-bold text-xs uppercase text-gray-400 tracking-wider">Quotation Summary</h4>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-gray-400">QUOTE REF: {checkoutQuote.id}</span>
                    <span className="text-gray-600 block">Project Type: <strong>{checkoutQuote.projectType}</strong></span>
                  </div>

                  <div className="border-t border-b border-gray-200 py-3 divide-y divide-gray-100 max-h-48 overflow-y-auto">
                    {checkoutQuote.items && checkoutQuote.items.map((it: any, k: number) => (
                      <div key={k} className="py-2 flex justify-between text-gray-700">
                        <div>
                          <p className="font-semibold text-gray-800">{it.name}</p>
                          <p className="text-[10px] text-gray-405">{it.quantity} units x E {it.price}</p>
                        </div>
                        <span className="font-mono font-bold text-gray-900">E {Number(it.price * it.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center font-black text-gray-950 text-xs pt-2">
                    <span>PAYABLE TOTAL:</span>
                    <span className="font-mono text-lg text-green-700">E {Number(checkoutQuote.totalPrice).toFixed(2)}</span>
                  </div>
                </div>

              </div>
            </div>
          )}


          {/* 1. DASHBOARD HOME SUBTAB */}
          {activeSubTab === "dashboard" && !selectedInvoice && !checkoutQuote && (
            <div className="space-y-6 animate-fadeIn" id="dashboard-view">
              <div className="border-b border-gray-150 pb-5">
                <span className="text-[9px] tracking-wider uppercase font-black text-gray-400">Logged-in Portal</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-950 mt-0.5">Welcome, {currentUser.name}!</h2>
                <p className="text-xs text-gray-500 mt-0.5">Manage building lists, track ongoing SADC quotation invoices, or review past purchase history logs instantly.</p>
              </div>

              {/* STATS METRIC GRID */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="dashboard-stats-grid">
                <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl relative overflow-hidden flex flex-col justify-between h-24">
                  <ClipboardList className="absolute right-2 top-2 text-[#F7941D]/15 w-16 h-16" />
                  <span className="text-[10px] text-orange-850 font-black tracking-wider uppercase">My Active Quotes</span>
                  <span className="text-2xl font-black text-[#F7941D]">{userQuotes.length}</span>
                </div>

                <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl relative overflow-hidden flex flex-col justify-between h-24">
                  <ShoppingBag className="absolute right-2 top-2 text-[#004C97]/15 w-16 h-16" />
                  <span className="text-[10px] text-[#004C97] font-black tracking-wider uppercase">Paid Orders</span>
                  <span className="text-2xl font-black text-[#004C97]">{userOrders.length}</span>
                </div>

                <div className="bg-red-50 border border-red-100 p-4 rounded-2xl relative overflow-hidden flex flex-col justify-between h-24">
                  <Heart className="absolute right-2 top-2 text-red-500/15 w-16 h-16" />
                  <span className="text-[10px] text-red-900 font-bold tracking-wider uppercase">Wishlist Items</span>
                  <span className="text-2xl font-black text-red-500">{activeWishlist.length}</span>
                </div>

                <div className="bg-green-50 border border-green-100 p-4 rounded-2xl relative overflow-hidden flex flex-col justify-between h-24">
                  <Shield className="absolute right-2 top-2 text-green-500/15 w-16 h-16" />
                  <span className="text-[10px] text-green-800 font-bold tracking-wider uppercase">Account Status</span>
                  <span className="text-[10.5px] font-black text-green-700 uppercase">Verified Active</span>
                </div>
              </div>

              {/* OVERVIEW SECTION: RECENT ACTIVITY COMPACT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                
                {/* Recent Quotes */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-4 shadow-3xs">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <h3 className="font-extrabold text-xs text-gray-950 uppercase tracking-widest flex items-center gap-1.5">
                      <ClipboardList className="w-4 h-4 text-[#F7941D]" />
                      <span>Recent Quotations</span>
                    </h3>
                    <button 
                      onClick={() => setActiveSubTab("quotes")}
                      className="text-[#004C97] font-bold text-[10px] hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  {userQuotes.length === 0 ? (
                    <p className="text-gray-400 italic py-4">No quotations requested yet. Send items from your quote cart.</p>
                  ) : (
                    <div className="space-y-3">
                      {userQuotes.slice(0, 3).map((q) => (
                        <div key={q.id} className="flex justify-between items-center text-[11px] hover:bg-slate-50 p-2 rounded-xl transition-colors">
                          <div>
                            <span className="font-mono font-bold text-[#004C97]">{q.id}</span>
                            <p className="text-gray-500 text-[10px]">{new Date(q.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div className="text-right">
                            <span className="font-mono font-bold block">E {q.totalPrice}</span>
                            <span className={`inline-block py-0.5 px-2 rounded-full text-[9px] font-black uppercase ${
                              q.status === 'Invoiced' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-orange-100 text-orange-700 animate-pulse'
                            }`}>
                              {q.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Orders */}
                <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-4 shadow-3xs">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <h3 className="font-extrabold text-xs text-gray-950 uppercase tracking-widest flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4 text-[#004C97]" />
                      <span>Recent Orders</span>
                    </h3>
                    <button 
                      onClick={() => setActiveSubTab("orders")}
                      className="text-[#004C97] font-bold text-[10px] hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  {userOrders.length === 0 ? (
                    <p className="text-gray-400 italic py-4">No purchases processed yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {userOrders.slice(0, 3).map((ord) => (
                        <div key={ord.id} className="flex justify-between items-center text-[11px] hover:bg-slate-50 p-2 rounded-xl transition-colors">
                          <div>
                            <span className="font-mono font-bold text-[#004C97]">{ord.id}</span>
                            <p className="text-gray-500 text-[10px]">{new Date(ord.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div className="text-right flex items-center gap-2">
                            <div>
                              <span className="font-mono font-bold block text-gray-900">E {ord.totalPrice}</span>
                              <span className="text-[9px] bg-blue-100 text-[#004C97] uppercase px-1.5 py-0.5 rounded font-black tracking-tighter">
                                {ord.status}
                              </span>
                            </div>
                            <button 
                              onClick={() => setSelectedInvoice(ord)}
                              className="p-1 text-gray-400 hover:text-[#004C97] hover:bg-gray-100 rounded"
                              title="Download Tax Invoice"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}


          {/* 2. REGISTRATION/LOGIN TO TRACK QUOTES */}
          {activeSubTab === "quotes" && !selectedInvoice && !checkoutQuote && (
            <div className="space-y-6 animate-fadeIn" id="quotes-view">
              <div className="border-b border-gray-150 pb-5">
                <span className="text-[9px] tracking-wider uppercase font-black text-gray-400">Digital Quote Records</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-950 mt-0.5">My Dynamic Quotations</h2>
                <p className="text-xs text-gray-500 mt-0.5">Review, verify and accept building schedule rates prepared by Matsapha Lifestyle Centre staff.</p>
              </div>

              {userQuotes.length === 0 ? (
                <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl text-center space-y-3">
                  <ClipboardList className="w-10 h-10 text-gray-300 mx-auto" />
                  <p className="text-gray-500 italic">No quoted construction lists are currently logged under your account profile.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userQuotes.map((q) => (
                    <div key={q.id} className="bg-white p-5 border border-gray-150 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-2xs transition-shadow">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-gray-900 text-xs">{q.id}</span>
                          <span className="text-gray-400 font-semibold text-[10px]">{new Date(q.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="font-bold text-gray-800 text-xs">Project: {q.projectType}</p>
                        <p className="text-[10px] text-gray-500">
                          <strong>Items Ordered:</strong> {q.items ? q.items.map((i: any) => `${i.name} (x${i.quantity})`).join(", ") : "Manual list specifications"}
                        </p>
                      </div>

                      <div className="text-right flex flex-col items-start md:items-end gap-2 shrink-0">
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase tracking-wide block">Approved Total</span>
                          <span className="font-mono font-black text-sm text-gray-950">E {Number(q.totalPrice).toFixed(2)}</span>
                        </div>

                        <div className="flex gap-2 mt-1">
                          {q.status === "Invoiced" ? (
                            <button 
                              onClick={() => setCheckoutQuote(q)}
                              className="bg-[#F7941D] hover:bg-orange-600 text-white font-extrabold px-3 py-1.5 rounded-lg uppercase tracking-wide cursor-pointer transition-colors"
                            >
                              💳 Proceed to Checkout / Pay Quote
                            </button>
                          ) : (
                            <div className="bg-orange-50 border border-orange-100 rounded-lg p-2 text-right">
                              <span className="text-[9px] text-[#F7941D] font-extrabold uppercase animate-pulse flex items-center gap-1.5">
                                <Clock className="w-3 h-3" />
                                <span>Pending Matsapha Verification</span>
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}


          {/* 3. ORDER HISTORY & PURCHASE RECORD KEEPER */}
          {activeSubTab === "orders" && !selectedInvoice && !checkoutQuote && (
            <div className="space-y-6 animate-fadeIn" id="orders-view">
              <div className="border-b border-gray-150 pb-5">
                <span className="text-[9px] tracking-wider uppercase font-black text-gray-400">Order Dispatch Center</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-950 mt-0.5">My Purchases & Orders</h2>
                <p className="text-xs text-gray-500 mt-0.5">Track your dispatched materials or download SADC-compliant official tax invoices.</p>
              </div>

              {userOrders.length === 0 ? (
                <div className="bg-gray-50 border border-gray-300 p-8 rounded-2xl text-center space-y-3">
                  <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto" />
                  <p className="text-gray-500 italic text-xs">You do not have any saved billing orders associated with this account profile.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userOrders.map((ord) => (
                    <div key={ord.id} className="bg-white p-5 border border-gray-150 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-3xs">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="bg-blue-100 text-[#004C97] font-mono font-black text-xs px-2.5 py-0.5 rounded-md">{ord.id}</span>
                          <span className="text-[10px] text-gray-400 font-semibold">{new Date(ord.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="font-bold text-gray-800 text-[11px]">
                          <strong>Fulfillment:</strong> <span className="capitalize">{ord.deliveryMethod}</span>
                        </p>
                        <p className="text-[10.5px] text-gray-500">
                          {ord.items && ord.items.map((i: any) => `${i.name} (x${i.quantity})`).join(", ")}
                        </p>
                      </div>

                      <div className="text-right flex flex-col items-start md:items-end gap-1 shrink-0">
                        <span className="text-[10px] text-gray-400 font-semibold block">Total Payment (E)</span>
                        <span className="font-mono font-black text-sm text-[#004C97]">E {Number(ord.totalPrice).toFixed(2)}</span>
                        
                        <div className="flex gap-2 mt-2">
                          <button 
                            onClick={() => setSelectedInvoice(ord)}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer text-[10.5px]"
                          >
                            <FileText className="w-3.5 h-3.5 text-gray-500" />
                            <span>Download Invoice</span>
                          </button>
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase ${
                            ord.status === "Delivered" ? "bg-green-100 text-green-705" : "bg-blue-100 text-blue-700 animate-pulse"
                          }`}>
                            {ord.status === "Delivered" ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                            {ord.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}


          {/* 4. ADDRESS BOOK TAB */}
          {activeSubTab === "addresses" && !selectedInvoice && !checkoutQuote && (
            <div className="space-y-6 animate-fadeIn" id="addresses-view">
              <div className="border-b border-gray-150 pb-5">
                <span className="text-[9px] tracking-wider uppercase font-black text-gray-400">Profile Registry</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-950 mt-0.5">SADC Shipping & Billing Addresses</h2>
                <p className="text-xs text-gray-500 mt-0.5">Define your default delivery locations inside Eswatini/SADC region for instant checkout computation.</p>
              </div>

              <form onSubmit={handleUpdateAddresses} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Shipping/Delivery Address */}
                  <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-4">
                    <h3 className="font-extrabold text-xs text-[#004C97] uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2.5">
                      <Truck className="w-4 h-4" />
                      <span>Default Delivery Address</span>
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Street Address / industrial Plot *</label>
                        <input 
                          type="text" 
                          required
                          value={addrDelStreet}
                          onChange={(e) => setAddrDelStreet(e.target.value)}
                          placeholder="e.g. Plot 42, Matsapha Industrial Avenue"
                          className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">City *</label>
                          <input 
                            type="text" 
                            required
                            value={addrDelCity}
                            onChange={(e) => setAddrDelCity(e.target.value)}
                            placeholder="Matsapha"
                            className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Province / District *</label>
                          <input 
                            type="text" 
                            required
                            value={addrDelProvince}
                            onChange={(e) => setAddrDelProvince(e.target.value)}
                            placeholder="Manzini"
                            className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Postal SADC Code</label>
                        <input 
                          type="text" 
                          value={addrDelPostal}
                          onChange={(e) => setAddrDelPostal(e.target.value)}
                          placeholder="M202"
                          className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Billing Address */}
                  <div className="bg-white border border-gray-150 p-5 rounded-2xl space-y-4">
                    <h3 className="font-extrabold text-xs text-[#004C97] uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-100 pb-2.5">
                      <FileText className="w-4 h-4" />
                      <span>Financial Billing Address</span>
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Billing Street / Company Plot *</label>
                        <input 
                          type="text" 
                          required
                          value={addrBilStreet}
                          onChange={(e) => setAddrBilStreet(e.target.value)}
                          placeholder="e.g. Plot 42, Matsapha Industrial Avenue"
                          className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">City *</label>
                          <input 
                            type="text" 
                            required
                            value={addrBilCity}
                            onChange={(e) => setAddrBilCity(e.target.value)}
                            placeholder="Matsapha"
                            className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Province *</label>
                          <input 
                            type="text" 
                            required
                            value={addrBilProvince}
                            onChange={(e) => setAddrBilProvince(e.target.value)}
                            placeholder="Manzini"
                            className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Postal SADC Code</label>
                        <input 
                          type="text" 
                          value={addrBilPostal}
                          onChange={(e) => setAddrBilPostal(e.target.value)}
                          placeholder="M202"
                          className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>
                  </div>

                </div>

                <div className="flex justify-end pt-2">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="bg-[#004C97] hover:bg-blue-800 text-white font-extrabold px-6 py-2.5 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {loading ? "Saving Addresses..." : "Save Address Book Updates"}
                  </button>
                </div>
              </form>
            </div>
          )}


          {/* 5. USER PROFILE & PASSWORD SUBTAB */}
          {activeSubTab === "profile" && !selectedInvoice && !checkoutQuote && (
            <div className="space-y-6 animate-fadeIn" id="profile-view">
              <div className="border-b border-gray-150 pb-5">
                <span className="text-[9px] tracking-wider uppercase font-black text-gray-400">Account Security</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-950 mt-0.5">Manage Customer Profile</h2>
                <p className="text-xs text-gray-500 mt-0.5">Update personal metadata, manage SADC marketing alerts, or configure a new account password safely.</p>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-xl bg-white border border-gray-150 p-6 rounded-2xl">
                <h3 className="font-extrabold text-[#004C97] uppercase tracking-wider border-b border-gray-100 pb-3 block">Personal Context Profile</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={profName}
                      onChange={(e) => setProfName(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Email Address (Immutable)</label>
                      <input 
                        type="email" 
                        disabled
                        value={currentUser.email}
                        className="w-full bg-gray-100 border border-gray-200 p-2.5 text-xs rounded-xl cursor-not-allowed select-none text-gray-400 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Mobile Contact Phone</label>
                      <input 
                        type="tel" 
                        value={profPhone}
                        onChange={(e) => setProfPhone(e.target.value)}
                        placeholder="+268 7600 0000"
                        className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <hr className="border-gray-100" />

                  <h4 className="font-bold text-gray-700 text-xs text-slate-800 uppercase tracking-wide">Change Account Password</h4>
                  <p className="text-[10px] text-gray-400">Leave fields empty if you do not want to alter account credential keys.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">New Password</label>
                      <input 
                        type="password" 
                        value={profPassword}
                        onChange={(e) => setProfPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Confirm New Password</label>
                      <input 
                        type="password" 
                        value={profConfirmPassword}
                        onChange={(e) => setProfConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 border border-gray-200 p-2.5 text-xs rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <hr className="border-gray-100" />

                  <h4 className="font-bold text-gray-700 text-xs text-slate-800 uppercase tracking-wide">Communication Protocols</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={profMarketing}
                        onChange={(e) => setProfMarketing(e.target.checked)}
                        className="rounded text-[#004C97] focus:ring-[#004C97]"
                      />
                      <span>Please register me for Matsapha Mega Mica weekly building specials flyer</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={profSms}
                        onChange={(e) => setProfSms(e.target.checked)}
                        className="rounded text-[#004C97] focus:ring-[#004C97]"
                      />
                      <span>Dispatch instant SMS updates when quotation pricing changes</span>
                    </label>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="bg-[#004C97] hover:bg-blue-800 text-white font-extrabold px-6 py-2.5 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {loading ? "Saving Credentials..." : "Update Security & Profile Info"}
                  </button>
                </div>
              </form>
            </div>
          )}


          {/* 6. WISHLIST INTEGRATION DIRECT ADD BACK */}
          {activeSubTab === "wishlist" && !selectedInvoice && !checkoutQuote && (
            <div className="space-y-6 animate-fadeIn" id="wishlist-sub-view">
              <div className="border-b border-gray-150 pb-5">
                <span className="text-[9px] tracking-wider uppercase font-black text-gray-400">Personal Favorites</span>
                <h2 className="text-xl md:text-2xl font-black text-gray-950 mt-0.5">My Saved Hardware Items</h2>
                <p className="text-xs text-gray-500 mt-0.5">Quickly access items you bookmarked. Add them directly into the quote cart to prepare build parameters.</p>
              </div>

              {activeWishlist.length === 0 ? (
                <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl text-center space-y-3">
                  <Heart className="w-10 h-10 text-gray-300 mx-auto" />
                  <p className="text-gray-500 italic text-xs">Your Saved Wishlist is empty. Browse products inside our catalogue and tap Heart to bookmark them here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" id="account-wishlist-grid">
                  {activeWishlist.map((p) => {
                    const mappedImg = p.image || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400";
                    return (
                      <div key={p.id} className="bg-white border border-gray-150 p-4 rounded-2xl flex flex-col justify-between hover:shadow-xs relative gap-3">
                        <button 
                          onClick={() => onToggleWishlist(p)}
                          className="absolute right-3 top-3 bg-red-50 hover:bg-red-100 p-2 rounded-full text-red-500 transition-colors"
                          title="Remove bookmark"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="space-y-2">
                          <img 
                            src={mappedImg} 
                            alt={p.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-28 object-cover rounded-xl bg-gray-50"
                          />
                          <div>
                            <span className="text-[9px] font-mono font-bold text-[#F7941D] uppercase block">{p.brand}</span>
                            <h4 className="font-extrabold text-[#004C97] text-xs leading-tight line-clamp-1">{p.name}</h4>
                            <p className="text-[10px] text-gray-400 mt-0.5">{p.category}</p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-gray-100 gap-2">
                          <span className="font-mono font-bold text-gray-950 text-xs">E {p.price.toFixed(2)}</span>
                          <button 
                            onClick={() => { onAddToCart(p, 1); onToggleWishlist(p); }}
                            className="bg-[#004C97] hover:bg-blue-800 text-white font-bold px-2.5 py-1.5 rounded-lg text-[10px] uppercase transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
