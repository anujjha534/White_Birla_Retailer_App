import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Check, 
  Info, 
  Calculator, 
  CheckCircle2, 
  ShieldCheck, 
  X, 
  ArrowRight,
  TrendingUp,
  FileText,
  AlertTriangle,
  Building2,
  MapPin,
  Eye
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product, ProductCategory, ProductPackSize } from '../types';
import { DealerMappingModal } from './DealerMappingModal';
import { ProductDetailsView } from './ProductDetailsView';

export const ProductCatalog: React.FC = () => {
  const { 
    products, 
    cart, 
    addToCart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    cartTotalAmount, 
    cartTotalPoints, 
    placeOrder, 
    setActiveTab,
    globalSearchQuery,
    setGlobalSearchQuery,
    profile,
    isCartOpen,
    setIsCartOpen,
    setIsDealerMappingOpen,
    selectedProductId,
    setSelectedProductId,
    t
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProductDetailsModal, setSelectedProductDetailsModal] = useState<Product | null>(null);

  // Pack quantities selected per SKU in card UI
  const [qtyState, setQtyState] = useState<Record<string, number>>({});

  const categories = ['All', 'Wall Putty', 'Textures & Finishes', 'Primers & Paints', 'Tile Adhesives & Grouts', 'Waterproofing', 'White Cement'];

  const isRetailerMapped = profile.mappedDistributor?.mappingStatus === 'Mapped';
  const mappedPartner = profile.mappedDistributor;

  // If a product is currently selected, render the dedicated Product Details Page
  if (selectedProductId) {
    return (
      <ProductDetailsView
        productId={selectedProductId}
        onBack={() => setSelectedProductId(null)}
      />
    );
  }

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const query = globalSearchQuery.toLowerCase();
    const matchesSearch = 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  const getQtyForSku = (sku: string) => qtyState[sku] || 10; // Default 10 bags for wholesale

  const setQtyForSku = (sku: string, val: number) => {
    setQtyState((prev) => ({ ...prev, [sku]: Math.max(1, val) }));
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in w-full">
      {/* Header Banner */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase">
              DIRECT DEPOT DISPATCH
            </span>
            <span className="text-xs text-slate-400 font-mono">GST Wholesale Prices</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl tracking-tight mt-1">
            Birla White Product Catalogue
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Original White Cement Solutions with Loyalty Points on every bag
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('coverage_calculator')}
            className="flex items-center gap-2 rounded-2xl bg-blue-900/80 px-4 py-2.5 text-xs font-bold text-amber-300 hover:bg-blue-800 border border-blue-700/60 transition-all cursor-pointer"
          >
            <Calculator className="h-4 w-4" />
            <span>{t.coverage_calculator}</span>
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-2.5 text-xs font-black text-slate-950 shadow-lg hover:bg-amber-300 transition-all cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{t.cart} ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
            <span className="font-mono bg-slate-950 text-amber-300 px-2 py-0.5 rounded-lg text-[10px]">
              ₹{cartTotalAmount.toLocaleString()}
            </span>
          </button>
        </div>
      </div>

      {/* Main Layout Container: Desktop Left Filter Sidebar + Right Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* DESKTOP LEFT FILTER PANEL */}
        <div className="hidden lg:block lg:col-span-1 space-y-5 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm sticky top-20">
          <div>
            <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Filter className="h-4 w-4 text-[#0080FF]" /> Product Categories
            </h3>
            <div className="space-y-1">
              {categories.map((cat) => {
                const count = cat === 'All' 
                  ? products.length 
                  : products.filter(p => p.category === cat).length;
                const isSelected = selectedCategory === cat;

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer ${
                      isSelected
                        ? 'bg-[#0080FF] text-white shadow-md'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span>{cat === 'All' ? t.allCategories : cat}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mapped Distributor Quick Status */}
          <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Order Routing</span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                Active Mapping
              </span>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <Building2 className="h-5 w-5 text-[#0080FF] shrink-0" />
              <div>
                <p className="text-xs font-bold text-slate-900 line-clamp-1">{mappedPartner?.name || 'Authorized Birla White Distributor'}</p>
                <p className="text-[10px] text-slate-500 font-mono">Code: {mappedPartner?.code || 'BWD-7718'}</p>
              </div>
            </div>
            <button
              onClick={() => setIsDealerMappingOpen(true)}
              className="w-full mt-1 text-[11px] font-bold text-[#0080FF] hover:underline text-center cursor-pointer"
            >
              Change Mapped Distributor →
            </button>
          </div>

          {/* Quick Tools */}
          <div className="rounded-2xl bg-amber-50/70 p-3.5 border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
              <Calculator className="h-4 w-4 text-amber-700 shrink-0" />
              <span>Coverage Calculator</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-snug">
              Calculate exact bag requirements for Wall Putty & Primers based on wall sq. ft.
            </p>
            <button
              onClick={() => setActiveTab('coverage_calculator')}
              className="w-full bg-amber-400 hover:bg-amber-500 text-slate-950 font-black py-2 rounded-xl text-xs shadow-xs transition-all cursor-pointer"
            >
              Open Calculator
            </button>
          </div>
        </div>

        {/* RIGHT PRODUCT GRID AREA */}
        <div className="lg:col-span-3 space-y-4">
          {/* Mobile Category Pills (hidden on desktop) */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-2xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0080FF] text-white shadow-md font-extrabold'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat === 'All' ? t.allCategories : cat}
              </button>
            ))}
          </div>

          {/* Search bar & Active Filter Summary */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder={t.searchCatalog}
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-xs font-medium text-slate-800 placeholder-slate-400 focus:border-[#0080FF] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0080FF]"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0 text-xs text-slate-500 font-medium self-end sm:self-center">
              <span>Showing <strong className="text-slate-900">{filteredProducts.length}</strong> product(s)</span>
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredProducts.map((p) => {
          // Default pack size selection for this product
          const selectedPack = p.packSizes[p.packSizes.length - 1]; // largest bag
          const currentQty = getQtyForSku(selectedPack.skuCode);

          // Profit margin per bag for retailer
          const marginPerBag = selectedPack.mrp - selectedPack.dealerPrice;
          const marginPercent = Math.round((marginPerBag / selectedPack.mrp) * 100);

          return (
            <div
              key={p.id}
              onClick={() => setSelectedProductId(p.id)}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200 hover:border-blue-400 hover:shadow-xl transition-all cursor-pointer relative"
            >
              {/* Product Header & Image */}
              <div className="p-5">
                <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 p-3 flex items-center justify-center mb-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  {p.badge && (
                    <span className="absolute top-3 left-3 rounded-lg bg-amber-400 px-2.5 py-1 text-[10px] font-black text-slate-950 shadow-md uppercase">
                      {p.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 rounded-lg bg-slate-900/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-amber-300">
                    +{selectedPack.pointsPerPack} Loyalty Pts / bag
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md">
                    {p.category}
                  </span>
                  <span className="text-[11px] font-bold text-blue-900 group-hover:underline flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5 text-blue-700" /> View Details
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mt-1.5 leading-snug group-hover:text-blue-900 transition-colors">
                  {p.name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">{p.tagline}</p>

                {/* Packaging Option Selector */}
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Available Pack Sizes:</label>
                    <span className="text-[10px] font-mono text-slate-400">SKU: {selectedPack.skuCode}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {p.packSizes.map((ps) => (
                      <span
                        key={ps.skuCode}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700"
                      >
                        {ps.size}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price & Retailer Margin Card */}
                <div className="mt-4 rounded-2xl bg-slate-50 p-3.5 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">{t.dealerPrice} ({selectedPack.size}):</span>
                    <span className="font-mono text-base font-black text-blue-900">₹{selectedPack.dealerPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{t.mrp}:</span>
                    <span className="line-through font-mono">₹{selectedPack.mrp}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200/80 text-xs">
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5" /> Profit Margin:
                    </span>
                    <span className="font-bold text-emerald-800 font-mono">₹{marginPerBag} / bag ({marginPercent}%)</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Order Adder */}
              <div 
                className="border-t border-slate-100 bg-slate-50/50 p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-3">
                  {/* Quantity controls */}
                  <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setQtyForSku(selectedPack.skuCode, currentQty - 5);
                      }}
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-12 text-center font-mono text-xs font-bold text-slate-900">
                      {currentQty} bags
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setQtyForSku(selectedPack.skuCode, currentQty + 5);
                      }}
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(p, selectedPack.size, currentQty);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-900 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-blue-800 transition-all active:scale-95 cursor-pointer"
                  >
                    <ShoppingCart className="h-4 w-4 text-amber-300" />
                    <span>{t.addToCart}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
          </div>
        </div>
      </div>

      {/* Product Technical Specs Modal */}
      {selectedProductDetailsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                  TECHNICAL DATA SHEET
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-1">{selectedProductDetailsModal.name}</h2>
              </div>
              <button
                onClick={() => setSelectedProductDetailsModal(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-4 items-start">
              <div className="h-40 w-full sm:w-36 shrink-0 rounded-2xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
                <img
                  src={selectedProductDetailsModal.image}
                  alt={selectedProductDetailsModal.name}
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-3 flex-1">
                <p className="text-xs text-slate-600 leading-relaxed">{selectedProductDetailsModal.description}</p>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <p className="font-bold text-slate-500 uppercase text-[10px]">Coverage per Kg</p>
                    <p className="font-semibold text-slate-800 mt-0.5">{selectedProductDetailsModal.coveragePerKg}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <p className="font-bold text-slate-500 uppercase text-[10px]">Water Mixing Ratio</p>
                    <p className="font-semibold text-slate-800 mt-0.5">{selectedProductDetailsModal.mixingRatio}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2">Key Application Features</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {selectedProductDetailsModal.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedProductDetailsModal(null)}
                className="rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                Close Specs
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

