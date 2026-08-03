import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Check, 
  CheckCircle2, 
  TrendingUp, 
  Package, 
  ShieldCheck, 
  FileText, 
  Calculator, 
  Sparkles, 
  AlertTriangle,
  Info,
  ExternalLink,
  Truck,
  Award,
  BookOpen
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product, ProductPackSize } from '../types';

interface ProductDetailsViewProps {
  productId: string;
  onBack: () => void;
}

export const ProductDetailsView: React.FC<ProductDetailsViewProps> = ({ productId, onBack }) => {
  const { 
    products, 
    cart, 
    addToCart, 
    setIsCartOpen, 
    schemes, 
    setActiveTab, 
    navigateToProductDetails,
    profile,
    t 
  } = useApp();

  const product = products.find((p) => p.id === productId);

  // If product is unavailable, show fallback message (Requirement 7)
  if (!product) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-sm border border-slate-200 animate-fade-in my-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 mb-4 border border-amber-200">
          <AlertTriangle className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900">Product details are currently unavailable.</h2>
        <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          The requested product could not be found or may have been updated in the catalog. Please select a valid product from the catalogue.
        </p>
        <button
          onClick={onBack}
          className="mt-6 rounded-2xl bg-blue-900 px-6 py-3 text-xs font-bold text-white hover:bg-blue-800 shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Product Catalogue</span>
        </button>
      </div>
    );
  }

  // Selected pack size state (default to largest or last pack)
  const [selectedPackIndex, setSelectedPackIndex] = useState<number>(product.packSizes.length - 1);
  const selectedPack: ProductPackSize = product.packSizes[selectedPackIndex] || product.packSizes[0];

  // Selected quantity
  const [quantity, setQuantity] = useState<number>(10);

  // Profit calculation
  const marginPerPack = selectedPack.mrp - selectedPack.dealerPrice;
  const marginPercent = Math.round((marginPerPack / selectedPack.mrp) * 100);
  const totalMargin = marginPerPack * quantity;
  const totalPrice = selectedPack.dealerPrice * quantity;
  const totalPoints = selectedPack.pointsPerPack * quantity;

  // Unit of measure calculation
  const unitOfMeasure = selectedPack.size.toLowerCase().includes('l') || selectedPack.size.toLowerCase().includes('ltr')
    ? 'Buckets / Cans'
    : 'Bags';

  // Related products (same category or others excluding current)
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  // Matching schemes
  const relevantSchemes = schemes.slice(0, 2);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="space-y-6 pb-12 animate-fade-in w-full">
      {/* Top Navigation & Breadcrumb Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-blue-900 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-blue-900" />
          <span>Back to Product Catalogue</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-extrabold uppercase text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
            {product.category}
          </span>
          <span className="font-mono text-xs font-bold text-slate-400">
            SKU: <span className="text-slate-800">{selectedPack.skuCode}</span>
          </span>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 shadow-sm hover:bg-amber-300 transition-all cursor-pointer"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>View Cart ({cartItemCount})</span>
        </button>
      </div>

      {/* Main Product Details Card */}
      <div className="rounded-3xl bg-white p-5 sm:p-8 shadow-sm border border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Product Image Gallery & Badges */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full h-80 sm:h-96 rounded-3xl bg-slate-50 border border-slate-200 p-6 flex items-center justify-center overflow-hidden shadow-inner">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 rounded-xl bg-amber-400 px-3 py-1 text-xs font-black text-slate-950 shadow-md uppercase tracking-wide">
                  {product.badge}
                </span>
              )}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-slate-900/85 backdrop-blur-md px-3.5 py-2 text-xs font-bold text-amber-300 border border-slate-800">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>+{selectedPack.pointsPerPack} Loyalty Pts / {selectedPack.size}</span>
                </span>
                <span className="text-[10px] text-emerald-400 uppercase font-mono">Verified Stock</span>
              </div>
            </div>

            {/* Quick Spec Highlights under Image */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 w-full text-xs">
              <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Coverage Rating</p>
                <p className="font-semibold text-slate-900 mt-0.5 text-xs">{product.coveragePerKg}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Water Mix Ratio</p>
                <p className="font-semibold text-slate-900 mt-0.5 text-xs">{product.mixingRatio}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Product Info, Packaging & Order Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-black text-amber-800 uppercase border border-amber-300">
                  OFFICIAL ADITYA BIRLA PRODUCT
                </span>
                <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Direct Depot Stock
                </span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight leading-snug">
                {product.name}
              </h1>
              
              <p className="text-xs sm:text-sm font-semibold text-blue-900 mt-1">
                {product.tagline}
              </p>

              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Packaging Size Picker */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                  Select Pack Size:
                </label>
                <span className="text-xs font-mono font-bold text-blue-900">
                  Selected SKU: {selectedPack.skuCode}
                </span>
              </div>

              <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {product.packSizes.map((ps, idx) => {
                  const isSelected = idx === selectedPackIndex;
                  return (
                    <button
                      key={ps.skuCode}
                      onClick={() => setSelectedPackIndex(idx)}
                      className={`flex flex-col items-start p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-blue-700 bg-blue-50/80 ring-2 ring-blue-600/30 shadow-xs'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs font-extrabold text-slate-900">{ps.size}</span>
                      <span className="text-xs font-mono font-bold text-blue-900 mt-0.5">₹{ps.dealerPrice}</span>
                      <span className="text-[10px] text-slate-500 line-through">MRP ₹{ps.mrp}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wholesale Pricing & Profit Breakdown */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-5 text-white shadow-md border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <p className="text-[10px] uppercase font-bold text-blue-300">Wholesale Price (Retailer Rate):</p>
                  <p className="font-mono text-2xl font-black text-amber-400 mt-0.5">₹{selectedPack.dealerPrice} <span className="text-xs text-slate-300 font-normal">/ {selectedPack.size} {unitOfMeasure.toLowerCase().includes('bag') ? 'bag' : 'pack'}</span></p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Maximum Retail Price:</p>
                  <p className="font-mono text-lg font-bold text-slate-300 line-through">₹{selectedPack.mrp}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" /> Retail Margin: ₹{marginPerPack} / {selectedPack.size} ({marginPercent}%)
                </span>
                <span className="text-amber-300 font-mono font-bold">
                  +{selectedPack.pointsPerPack} Points / pack
                </span>
              </div>
            </div>

            {/* Availability & Depot Dispatch Info */}
            <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-200 flex items-center justify-between text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-blue-700 shrink-0" />
                <div>
                  <span className="font-bold text-slate-900">Assigned Depot Availability:</span>
                  <p className="text-[11px] text-slate-500">{profile.assignedDepot.name} • Ready for Dispatch</p>
                </div>
              </div>
              <span className="rounded-lg bg-emerald-100 text-emerald-800 px-2.5 py-1 text-[10px] font-black uppercase shrink-0">
                IN STOCK
              </span>
            </div>

            {/* Quantity Selector & Add To Cart Button */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase text-slate-500">
                  Select Quantity ({unitOfMeasure}):
                </label>
                <div className="flex gap-1.5">
                  {[5, 10, 25, 50].map((batch) => (
                    <button
                      key={batch}
                      onClick={() => setQuantity(batch)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
                        quantity === batch
                          ? 'bg-blue-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      +{batch}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-3">
                {/* Plus / Minus Counter */}
                <div className="flex items-center justify-between rounded-2xl border-2 border-slate-200 bg-white p-1.5 sm:w-48 shadow-xs">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                    className="rounded-xl p-2.5 text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="text-center">
                    <span className="font-mono text-base font-black text-slate-900">{quantity}</span>
                    <span className="text-[10px] text-slate-500 block font-bold">{unitOfMeasure}</span>
                  </div>
                  <button
                    onClick={() => setQuantity((q) => q + 5)}
                    className="rounded-xl p-2.5 text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Main Add to Cart Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product, selectedPack.size, quantity);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-blue-900 px-6 py-4 text-sm font-black text-white shadow-lg hover:bg-blue-800 transition-all active:scale-98 cursor-pointer"
                >
                  <ShoppingCart className="h-5 w-5 text-amber-300" />
                  <span>Add {quantity} {unitOfMeasure} to Stock Cart (₹{totalPrice.toLocaleString()})</span>
                </button>
              </div>

              {/* Order Impact Summary */}
              <div className="flex items-center justify-between text-xs text-slate-500 px-1 pt-1 font-mono">
                <span>Total Expected Margin: <strong className="text-emerald-700 font-bold">₹{totalMargin.toLocaleString()}</strong></span>
                <span>Total Points Earned: <strong className="text-amber-600 font-bold">+{totalPoints.toLocaleString()} PTS</strong></span>
              </div>
            </div>

            {/* Action Links: TDS Specs & Learning */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
              <button
                onClick={() => setActiveTab('learning')}
                className="flex items-center gap-1.5 text-xs font-bold text-blue-800 hover:underline cursor-pointer bg-blue-50 px-3.5 py-2 rounded-xl"
              >
                <BookOpen className="h-4 w-4 text-blue-600" />
                <span>Product Learning & Application Video</span>
              </button>
              <button
                onClick={() => setActiveTab('coverage_calculator')}
                className="flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer bg-amber-50 px-3.5 py-2 rounded-xl"
              >
                <Calculator className="h-4 w-4 text-amber-600" />
                <span>Calculate Bag Coverage for Contractor</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Key Features Checklist */}
      <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
        <h3 className="text-sm font-black uppercase text-slate-900 tracking-wider mb-3">
          Key Performance Features & Advantages
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {product.features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2.5 rounded-2xl bg-slate-50 p-3 border border-slate-100">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-xs font-semibold text-slate-800 leading-snug">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Applicable Schemes Section */}
      {relevantSchemes.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h3 className="text-base font-black text-slate-900">Applicable Retailer Schemes for this Order</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relevantSchemes.map((s) => (
              <div key={s.id} className="rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 p-4 text-white shadow-md flex flex-col justify-between">
                <div>
                  <span className="rounded-md bg-amber-400 px-2 py-0.5 text-[9px] font-black text-slate-950 uppercase">
                    {s.badge}
                  </span>
                  <h4 className="font-extrabold text-sm mt-2">{s.title}</h4>
                  <p className="text-xs text-blue-200 mt-0.5 leading-snug">{s.rewardDescription}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-300">Progress: {s.progressPercent}%</span>
                  <span className="font-bold text-amber-300">Qualifies with this Order</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products Section */}
      <div className="space-y-3">
        <h3 className="text-base font-black text-slate-900">Other Birla White Products in Catalogue</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {relatedProducts.map((rel) => {
            const defaultPack = rel.packSizes[rel.packSizes.length - 1];
            return (
              <div
                key={rel.id}
                onClick={() => navigateToProductDetails(rel.id)}
                className="group flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer"
              >
                <div>
                  <div className="h-32 w-full rounded-xl bg-slate-50 p-2 flex items-center justify-center border border-slate-100 mb-3">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                    {rel.category}
                  </span>
                  <h4 className="font-extrabold text-xs text-slate-900 mt-1.5 line-clamp-1">{rel.name}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{rel.tagline}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-blue-900">₹{defaultPack.dealerPrice}</span>
                  <span className="font-bold text-blue-700 hover:underline text-[11px]">View Details →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
