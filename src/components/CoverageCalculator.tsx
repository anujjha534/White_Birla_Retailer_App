import React, { useState } from 'react';
import { Calculator, Package, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CoverageCalculator: React.FC = () => {
  const { products, addToCart, setActiveTab, t } = useApp();

  const [totalSqFt, setTotalSqFt] = useState<number>(2500);
  const [wallType, setWallType] = useState<'Fresh Plaster' | 'Re-paint Wall' | 'Concrete AAC Blocks'>('Fresh Plaster');
  const [coatsCount, setCoatsCount] = useState<number>(2);

  // Calculate WallCare Putty bags (20 sq ft / kg coverage for 2 coats)
  // 1 kg = 20 sq ft => for 2500 sq ft => 125 kg => ~3.12 bags of 40kg => 4 bags
  const kgNeeded = Math.ceil((totalSqFt / 20) * (coatsCount / 2));
  const putty40kgBags = Math.ceil(kgNeeded / 40);

  // Primer needed (130 sq ft / Ltr)
  const ltrPrimerNeeded = Math.ceil(totalSqFt / 130);
  const primer20LBuckets = Math.ceil(ltrPrimerNeeded / 20);

  const wallCareProduct = products.find((p) => p.id === 'prod-wallcare-putty') || products[0];
  const primerProduct = products.find((p) => p.id === 'prod-primacoat-primer') || products[4];

  const handleAddToCartBoth = () => {
    if (wallCareProduct) addToCart(wallCareProduct, '40 kg', putty40kgBags);
    if (primerProduct) addToCart(primerProduct, '20 Ltr', primer20LBuckets);
    setActiveTab('catalog');
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl border border-slate-800 flex items-center justify-between">
        <div>
          <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase">
            PAINTER & CONTRACTOR ESTIMATOR TOOL
          </span>
          <h1 className="text-2xl font-black text-white sm:text-3xl tracking-tight mt-1">
            Putty & Primer Coverage Calculator
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Help contractors and painters calculate exact bag quantities required for any site sq. ft.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Parameters Box */}
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">Site Dimensions & Wall Type</h2>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase">Total Wall Area (Sq. Ft.):</label>
            <input
              type="number"
              value={totalSqFt}
              onChange={(e) => setTotalSqFt(Math.max(100, parseInt(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-base font-black text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[1000, 2500, 5000, 10000].map((sq) => (
                <button
                  key={sq}
                  onClick={() => setTotalSqFt(sq)}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200"
                >
                  {sq.toLocaleString()} sq. ft.
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase">Wall Surface Type:</label>
            <select
              value={wallType}
              onChange={(e: any) => setWallType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-800"
            >
              <option value="Fresh Plaster">Fresh Cement Plaster (2 Coats Putty)</option>
              <option value="Re-paint Wall">Re-painting Wall (1 Touch-up Coat)</option>
              <option value="Concrete AAC Blocks">Concrete / AAC Blocks (Thick Levelplast Coat)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 uppercase">Number of Putty Coats:</label>
            <div className="mt-1.5 flex gap-2">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  onClick={() => setCoatsCount(num)}
                  className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
                    coatsCount === num ? 'bg-blue-900 text-amber-300 font-extrabold' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {num} Coat{num > 1 ? 's' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calculated Results Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#002244] to-[#0B4F9C] p-6 text-white shadow-xl flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">RECOMMENDED BIRLA WHITE STOCK</span>
            <h3 className="text-xl font-extrabold text-white mt-1">Recommended Bag Order</h3>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-2xl bg-white/10 p-4 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-black">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Birla White WallCare Putty</h4>
                    <p className="text-xs text-blue-200">{kgNeeded} kg total material required</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-2xl font-black text-amber-300">{putty40kgBags}</span>
                  <span className="text-xs text-blue-200 block">Bags (40kg)</span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-white/10 p-4 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-black">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Birla White PrimaCoat Primer</h4>
                    <p className="text-xs text-blue-200">{ltrPrimerNeeded} Ltr required</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-2xl font-black text-amber-300">{primer20LBuckets}</span>
                  <span className="text-xs text-blue-200 block">Buckets (20L)</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleAddToCartBoth}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3.5 text-xs font-black text-slate-950 shadow-lg hover:bg-amber-300 transition-all"
          >
            <CheckCircle2 className="h-4 w-4" />
            Add Calculated Quantities to Stock Cart ({putty40kgBags} Putty + {primer20LBuckets} Primer)
          </button>
        </div>
      </div>
    </div>
  );
};
