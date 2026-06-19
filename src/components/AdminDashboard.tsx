import React, { useState, useEffect } from "react";
import { FolderPlus, Trash2, CheckCircle2, RefreshCw, BarChart4, ClipboardList, Briefcase, Mailbox, Activity } from "lucide-react";
import { Product, QuoteRequest, Inquiry, CareerApplication } from "../types";

interface AdminDashboardProps {
  products: Product[];
  onRefreshProducts: () => void;
  quotes: QuoteRequest[];
  onRefreshQuotes: () => void;
  inquiries: Inquiry[];
  onRefreshInquiries: () => void;
  careers: CareerApplication[];
  onRefreshCareers: () => void;
}

export default function AdminDashboard({
  products,
  onRefreshProducts,
  quotes,
  onRefreshQuotes,
  inquiries,
  onRefreshInquiries,
  careers,
  onRefreshCareers
}: AdminDashboardProps) {
  const [activePane, setActivePane] = useState<"analytics" | "products" | "quotes" | "inquiries" | "careers">("quotes");

  // Local Form state to append new product dynamically
  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductCategory, setNewProductCategory] = useState("Cement");
  const [newProductBrand, setNewProductBrand] = useState("");
  const [newProductDesc, setNewProductDesc] = useState("");
  const [newProductAvailability, setNewProductAvailability] = useState("In Stock (10 units)");
  const [newProductImage, setNewProductImage] = useState("");
  
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const handleAddNewProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess(false);

    if (!newProductName || !newProductPrice) {
      setFormError("Product Name and Price are critical fields.");
      return;
    }

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newProductName,
          brand: newProductBrand || "Generic",
          category: newProductCategory,
          description: newProductDesc,
          price: Number(newProductPrice),
          availability: newProductAvailability,
          image: newProductImage || undefined
        })
      });

      if (!response.ok) {
        throw new Error("Failed to post new product item to node database.");
      }

      setFormSuccess(true);
      setNewProductName("");
      setNewProductPrice("");
      setNewProductBrand("");
      setNewProductDesc("");
      onRefreshProducts();
      setTimeout(() => setFormSuccess(false), 3000);
    } catch (err: any) {
      setFormError(err.message || "Endpoint transmission failed.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Are you sure you want to remove this product from the live catalog?")) return;
    try {
      const response = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (response.ok) {
        onRefreshProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateQuoteStatus = async (id: string, nextStatus: string) => {
    try {
      const response = await fetch(`/api/quotes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      if (response.ok) {
        onRefreshQuotes();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Compute analytics numbers over the state databases
  const totalQuoteValue = quotes.reduce((sum, q) => sum + (q.totalPrice || 0), 0);
  const pendingQuotesCount = quotes.filter(q => q.status === "Pending").length;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" id="admin-workspace">
      {/* Upper Status Indicator & Dashboard Header */}
      <div className="bg-[#004C97] text-white p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-[#F7941D] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded font-mono">
            Matsapha Admin Hub
          </span>
          <h2 className="text-xl font-bold tracking-tight mt-1.5 text-white">Store Quotation & Inventory Management</h2>
          <p className="text-xs text-blue-100 mt-1">Authorized store staff dashboard. Edit catalogs, modify statuses, view coordinates.</p>
        </div>

        <button
          onClick={() => {
            onRefreshProducts();
            onRefreshQuotes();
            onRefreshInquiries();
            onRefreshCareers();
          }}
          className="bg-white/10 hover:bg-white/20 text-white border border-white/10 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Synchronize Live Data</span>
        </button>
      </div>

      {/* Center Subnav Control */}
      <div className="bg-gray-50 border-b border-gray-100 px-6 py-2.5 flex flex-wrap gap-2 text-xs" id="admin-selectors">
        {[
          { id: "analytics", label: "Analytics Overviews", icon: BarChart4 },
          { id: "quotes", label: `Quote Requests (${quotes.length})`, icon: ClipboardList },
          { id: "products", label: `Catalog Editor (${products.length})`, icon: FolderPlus },
          { id: "inquiries", label: `Business Inquiries (${inquiries.length})`, icon: Mailbox },
          { id: "careers", label: `Job Applications (${careers.length})`, icon: Briefcase }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActivePane(tab.id as any)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold transition-colors cursor-pointer ${
                activePane === tab.id 
                  ? "bg-[#004C97] text-white shadow" 
                  : "text-gray-600 hover:text-[#004C97] hover:bg-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-6 overflow-x-auto" id="admin-viewport">
        
        {/* PANE 1: ANALYTICS */}
        {activePane === "analytics" && (
          <div className="space-y-6" id="panel-analytics">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-gray-100 p-5 rounded-xl bg-gray-50/50">
                <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">Total Active Estimations</span>
                <p className="text-2xl font-mono font-bold text-[#004C97] mt-1">E{totalQuoteValue.toLocaleString()}</p>
                <span className="text-[10px] text-gray-500 mt-1 block">Accumulated price from all digital submissions.</span>
              </div>
              <div className="border border-gray-100 p-5 rounded-xl bg-gray-50/50">
                <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">Awaiting Feedback</span>
                <p className="text-2xl font-mono font-bold text-[#F7941D] mt-1">{pendingQuotesCount} Quotes</p>
                <div className="text-[10px] text-gray-500 mt-1">Requires immediate sales coordination.</div>
              </div>
              <div className="border border-gray-100 p-5 rounded-xl bg-gray-50/50">
                <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">Career Submissions</span>
                <p className="text-2xl font-mono font-bold text-[#4CAF50] mt-1">{careers.length} Candidates</p>
                <div className="text-[10px] text-gray-500 mt-1">For heavy driver & retail crew spots.</div>
              </div>
            </div>

            {/* Quick staff instruction bulletin */}
            <div className="p-4 rounded-xl border border-yellow-100 bg-yellow-50/50 text-xs text-yellow-850">
              📌 <strong>Staff Notice:</strong> Under SADC regulations, verified trade accounts get localized discounts. Before marking any quote as <strong>Invoiced</strong>, please confirm if the client holds an approved Contractor Certificate.
            </div>
          </div>
        )}

        {/* PANE 2: QUOTE REQUESTS INBOX */}
        {activePane === "quotes" && (
          <div className="space-y-4 font-normal" id="panel-quotes">
            <h3 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">Submitted Quotation Bundles</h3>
            
            {quotes.length === 0 ? (
              <p className="text-xs text-gray-400 italic">No quotes have been submitted yet.</p>
            ) : (
              <div className="space-y-4">
                {quotes.map((q) => (
                  <div key={q.id} className="border border-gray-150 rounded-xl p-5 space-y-3 bg-gray-50/30">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-100 pb-2">
                      <div>
                        <span className="bg-blue-100 text-blue-800 font-mono font-bold text-[10px] px-2 py-0.5 rounded">
                          {q.id}
                        </span>
                        <strong className="text-gray-900 text-xs ml-2 font-bold">{q.customerName}</strong>
                        <span className="text-xs text-gray-400 ml-2">({q.projectType})</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <select
                          value={q.status}
                          onChange={(e) => handleUpdateQuoteStatus(q.id!, e.target.value)}
                          className="text-[11px] p-1 border rounded bg-white text-gray-700 font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="Pending">Pending Review</option>
                          <option value="Approved">Approved / Price Locked</option>
                          <option value="Invoiced">Invoiced (Send to Customer)</option>
                          <option value="Collected">Awaiting Collection</option>
                        </select>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          q.status === 'Pending' 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {q.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <p className="text-gray-600 font-semibold text-[11px]">Contact Details:</p>
                        <p className="text-gray-800 mt-0.5">Email: <strong>{q.email}</strong></p>
                        <p className="text-gray-800">Phone: <strong>{q.phone}</strong></p>
                        <p className="text-gray-550 mt-1 text-[11px] italic">Notes: "{q.notes || "None provided"}"</p>
                        
                        {(q.planFile || q.boqFile || (q.imageFiles && q.imageFiles.length > 0)) && (
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <p className="text-gray-600 font-semibold text-[11px] mb-1">Attached Files:</p>
                            <div className="space-y-1">
                              {q.planFile && (
                                <p className="text-[10px] text-blue-600 flex items-center gap-1 cursor-pointer hover:underline">
                                  📄 {q.planFile}
                                </p>
                              )}
                              {q.boqFile && (
                                <p className="text-[10px] text-green-600 flex items-center gap-1 cursor-pointer hover:underline">
                                  📊 {q.boqFile}
                                </p>
                              )}
                              {q.imageFiles && q.imageFiles.map((img, iIdx) => (
                                <p key={iIdx} className="text-[10px] text-orange-600 flex items-center gap-1 cursor-pointer hover:underline">
                                  🖼️ {img}
                                </p>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="bg-gray-100/60 p-3 rounded-lg border border-gray-150">
                        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-1.5 flex justify-between">
                          <span>Requested Hardware Items:</span>
                          <span className="text-gray-600">{q.items?.length || 0} unique lines</span>
                        </p>
                        <div className="space-y-1 text-[11.5px] max-h-36 overflow-y-auto">
                          {q.items?.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-gray-800 border-b border-gray-200/50 pb-0.5 last:border-0">
                              <span>{item.name} <span className="text-gray-400">x{item.quantity}</span></span>
                              <span className="font-mono text-[11px]">E{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between items-center text-xs font-bold text-[#004C97]">
                          <span>ESTIMATED TOTAL SUMMARY:</span>
                          <span className="font-mono text-sm font-black">E{q.totalPrice?.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PANE 3: CATALOG EDITING */}
        {activePane === "products" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="panel-products">
            
            {/* Left: Input Addition Form */}
            <form onSubmit={handleAddNewProduct} className="lg:col-span-4 space-y-4 bg-gray-50 p-5 rounded-xl border border-gray-150">
              <h4 className="font-bold text-xs uppercase text-gray-400 tracking-wider">Add New Product to Store</h4>
              
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Product Name *:</label>
                <input 
                  type="text" required
                  placeholder="e.g. SupaSet Cement (50kg)"
                  className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">UnitPrice (E) *:</label>
                  <input 
                    type="number" required min="1" step="0.5"
                    placeholder="e.g. 115"
                    className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg font-mono"
                    value={newProductPrice}
                    onChange={(e) => setNewProductPrice(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Brand Name:</label>
                  <input 
                    type="text"
                    placeholder="e.g. Afrisam"
                    className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                    value={newProductBrand}
                    onChange={(e) => setNewProductBrand(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Category Select:</label>
                <select
                  className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                  value={newProductCategory}
                  onChange={(e) => setNewProductCategory(e.target.value)}
                >
                  <option value="Cement">Cement</option>
                  <option value="Power Tools">Power Tools</option>
                  <option value="Paint">Paint</option>
                  <option value="Water Tanks">Water Tanks</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Lighting">Lighting</option>
                  <option value="Fasteners">Fasteners</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Availability Level:</label>
                <input 
                  type="text"
                  placeholder="e.g. In Stock (15 bags)"
                  className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg"
                  value={newProductAvailability}
                  onChange={(e) => setNewProductAvailability(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Product Description:</label>
                <textarea
                  placeholder="Short description of the technical attributes..."
                  className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg h-20"
                  value={newProductDesc}
                  onChange={(e) => setNewProductDesc(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Image URL (Optional):</label>
                <input 
                  type="text"
                  placeholder="Unsplash / external image URL"
                  className="w-full bg-white border border-gray-200 p-2 text-xs rounded-lg text-gray-600 truncate"
                  value={newProductImage}
                  onChange={(e) => setNewProductImage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#004C97] hover:bg-[#003c78] text-white py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                Create Product Listing
              </button>

              {formSuccess && (
                <div className="p-2 bg-green-100 text-green-800 text-center rounded text-[11px] font-bold animate-pulse">
                  ✓ Catalog updated successfully!
                </div>
              )}

              {formError && (
                <div className="p-2 bg-red-100 text-red-800 text-center rounded text-[11px] font-bold">
                  ❌ {formError}
                </div>
              )}
            </form>

            {/* Right: Existing Listings delete view */}
            <div className="lg:col-span-8 space-y-4">
              <h4 className="font-bold text-xs uppercase text-gray-400 tracking-wider">Active Catalog Products ({products.length})</h4>
              <div className="divide-y divide-gray-100 border border-gray-150 rounded-xl overflow-hidden bg-white text-xs">
                {products.map((p) => (
                  <div key={p.id} className="p-4 hover:bg-gray-50 flex justify-between items-center bg-white">
                    <div className="flex gap-3 items-center min-w-0">
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded shrink-0 border border-gray-100" />
                      <div className="min-w-0">
                        <strong className="text-gray-900 block truncate font-bold">{p.name}</strong>
                        <span className="text-[10px] text-gray-400 font-mono italic">ID: {p.id} • Brand: {p.brand} • Cat: {p.category}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-[#004C97] font-extrabold text-sm">E{p.price}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-1.5 text-red-650 hover:bg-red-50 rounded text-red-600 transition-colors"
                        title="Delete from Catalog"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* PANE 4: INQUIRIES */}
        {activePane === "inquiries" && (
          <div className="space-y-4 font-normal" id="panel-inquiries">
            <h3 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">Inquiries & Bulk Requests</h3>
            
            {inquiries.length === 0 ? (
              <p className="text-xs text-gray-400 italic">No customer inquiries received yet.</p>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq, idx) => (
                  <div key={idx} className="border border-gray-100 bg-gray-50/40 rounded-xl p-4 text-xs font-sans">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 border-b border-gray-100 pb-2">
                      <div>
                        <strong className="text-gray-900 font-bold">{inq.name}</strong>
                        <span className="text-[#004C97] ml-2 font-mono text-[10.5px]">({inq.email})</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">{inq.createdAt ? new Date(inq.createdAt).toLocaleString() : ""}</span>
                    </div>
                    <p className="text-gray-500 mt-2 font-semibold">Subject: "{inq.subject}"</p>
                    <p className="text-gray-800 mt-1 leading-relaxed bg-white p-3 rounded border border-gray-100">"{inq.message}"</p>
                    <div className="mt-2.5 flex justify-between items-center text-[10.5px] text-gray-500">
                      <span>Phone: <strong>{inq.phone}</strong></span>
                      <span className="bg-[#4CAF50]/15 text-[#4CAF50] font-bold px-2 py-0.5 rounded">✓ Actionable in email</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PANE 5: CAREER APPLICATIONS */}
        {activePane === "careers" && (
          <div className="space-y-4 font-normal" id="panel-careers">
            <h3 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">Submitted Job Applications</h3>
            
            {careers.length === 0 ? (
              <p className="text-xs text-gray-400 italic">No job applications have been submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {careers.map((c, i) => (
                  <div key={i} className="border border-gray-100 bg-gray-50/40 rounded-xl p-4 text-xs font-sans">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 border-b border-gray-100 pb-2">
                      <div>
                        <strong className="text-gray-900 font-bold">{c.name}</strong>
                        <span className="text-gray-400 ml-1">applied for</span>
                        <span className="bg-[#F7941D]/15 text-[#F7941D] font-bold text-[10px] px-2 py-0.5 rounded ml-1">
                          {c.position}
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">Status: {c.status}</span>
                    </div>
                    
                    <div className="mt-2 bg-white p-3 rounded border border-gray-100">
                      <p className="text-gray-400 font-bold text-[10.5px] uppercase tracking-wider mb-1">Prior Experience:</p>
                      <p className="text-gray-850 leading-relaxed font-sans mt-0.5">"{c.experience}"</p>
                    </div>

                    <div className="mt-2 text-[10.5px] text-gray-500 flex justify-between">
                      <span>Email: <strong>{c.email}</strong> • Phone: <strong>{c.phone}</strong></span>
                      <span className="text-[10px] text-gray-400">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : ""}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
