import React from 'react';
import { 
  Award, 
  TrendingUp, 
  CreditCard, 
  Sparkles, 
  QrCode, 
  Truck, 
  Package, 
  ChevronRight, 
  Phone, 
  MessageSquare, 
  Zap, 
  ArrowUpRight, 
  Percent, 
  ShieldCheck, 
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const { 
    profile, 
    schemes, 
    orders, 
    setActiveTab, 
    products, 
    addToCart, 
    openCamera, 
    processBagQRScan,
    addToast,
    navigateToProductDetails,
    setIsDealerMappingOpen,
    t
  } = useApp();

  const inTransitOrders = orders.filter((o) => o.status === 'Dispatched' || o.status === 'Out for Delivery');
  const activeOrder = inTransitOrders[0] || orders[0];

  const targetPercentage = Math.min(100, Math.round((profile.achievedTargetMT / profile.monthlyTargetMT) * 100));

  // Quick favorite products
  const quickProducts = products.slice(0, 3);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Retailer Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#002244] via-[#003366] to-[#0B4F9C] p-6 text-white shadow-xl border border-blue-800">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300 border border-amber-400/30 flex items-center gap-1">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                {profile.tier} Retailer Partner
              </span>
              <span className="rounded-full bg-blue-900/60 px-3 py-1 text-xs font-mono text-blue-200 border border-blue-700/60">
                Code: {profile.retailerCode}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-black text-white sm:text-3xl tracking-tight">
              {profile.firmName}
            </h1>
            <p className="mt-1 text-xs text-blue-200 sm:text-sm">
              GSTIN: <span className="font-mono font-bold text-white">{profile.gstin}</span> • Depot: <span className="font-semibold">{profile.assignedDepot.name}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveTab('qr_loyalty')}
              className="flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-xs font-black text-slate-950 shadow-lg hover:bg-amber-300 transition-all active:scale-95 cursor-pointer"
            >
              <QrCode className="h-4 w-4" />
              <span>{t.scanBagQr}</span>
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className="flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-xs font-bold text-white backdrop-blur-md hover:bg-white/20 border border-white/20 transition-all cursor-pointer"
            >
              <Package className="h-4 w-4 text-amber-300" />
              <span>{t.quickOrderStock}</span>
            </button>
          </div>
        </div>

        {/* Dashboard Quick Metrics Bar */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-blue-800/80 pt-5">
          {/* Monthly Target Gauge */}
          <div className="rounded-2xl bg-blue-950/60 p-3.5 border border-blue-800/60">
            <div className="flex items-center justify-between text-blue-300 text-[11px] font-semibold">
              <span>Monthly Target</span>
              <span className="text-amber-400 font-bold">{targetPercentage}%</span>
            </div>
            <p className="mt-1 font-mono text-lg font-black text-white">
              {profile.achievedTargetMT} <span className="text-xs text-blue-300 font-normal">/ {profile.monthlyTargetMT} MT</span>
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-blue-900">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full transition-all duration-500"
                style={{ width: `${targetPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Available Credit */}
          <div className="rounded-2xl bg-blue-950/60 p-3.5 border border-blue-800/60">
            <span className="text-blue-300 text-[11px] font-semibold">{t.creditLimit}</span>
            <p className="mt-1 font-mono text-lg font-black text-emerald-400">
              ₹{(profile.availableCredit / 100000).toFixed(2)} Lakh
            </p>
            <p className="text-[10px] text-blue-300 mt-1">
              Limit: ₹{(profile.creditLimit / 100000).toFixed(1)}L
            </p>
          </div>

          {/* Outstanding Balance */}
          <div className="rounded-2xl bg-blue-950/60 p-3.5 border border-blue-800/60">
            <span className="text-blue-300 text-[11px] font-semibold">Outstanding Ledger</span>
            <p className="mt-1 font-mono text-lg font-black text-amber-300">
              ₹{(profile.outstandingBalance / 100000).toFixed(2)} Lakh
            </p>
            <button
              onClick={() => addToast('Payment Gateway', 'Simulated UPI/NetBanking payment gateway initiated.', 'info')}
              className="mt-1 text-[10px] font-bold text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              Pay Now (UPI / NEFT) <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          {/* Reward Points */}
          <div className="rounded-2xl bg-blue-950/60 p-3.5 border border-blue-800/60">
            <span className="text-blue-300 text-[11px] font-semibold">{t.pointsBalance}</span>
            <p className="mt-1 font-mono text-lg font-black text-amber-400">
              {profile.rewardPoints.toLocaleString()} <span className="text-xs text-amber-200">PTS</span>
            </p>
            <button
              onClick={() => setActiveTab('qr_loyalty')}
              className="mt-1 text-[10px] font-bold text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{t.redeemGifts}</span> <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Mapped Distributor Status Banner */}
      <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#0080FF] font-bold">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            {profile.mappedDistributor ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase text-slate-900 tracking-wider">
                    Mapped Distributor: <span className="text-blue-900">{profile.mappedDistributor.name}</span>
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${
                    profile.mappedDistributor.mappingStatus === 'Mapped'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {profile.mappedDistributor.mappingStatus}
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-bold mt-0.5">
                  Code: <span className="font-mono text-blue-700">{profile.mappedDistributor.partnerCode}</span> • {profile.mappedDistributor.city}
                  {profile.mappedDistributor.contactPerson && ` • Contact: ${profile.mappedDistributor.contactPerson}`}
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase text-slate-900 tracking-wider">
                    Distributor Mapping
                  </span>
                  <span className="rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase bg-amber-100 text-amber-800">
                    UNMAPPED
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  Dealer or distributor mapping is required before placing an order.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {profile.mappedDistributor ? (
            <>
              <button
                type="button"
                onClick={() => setIsDealerMappingOpen(true)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Manage Mapping
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('catalog')}
                className="rounded-xl bg-[#0080FF] px-4 py-2 text-xs font-black text-white hover:bg-blue-600 shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Package className="h-4 w-4 text-amber-300" />
                <span>Place Order</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsDealerMappingOpen(true)}
              className="rounded-xl bg-[#0080FF] px-4 py-2 text-xs font-black text-white hover:bg-blue-600 shadow-md transition-all cursor-pointer"
            >
              Request Mapping
            </button>
          )}
        </div>
      </div>

      {/* Live Order In-Transit Alert Banner */}
      {activeOrder && activeOrder.status === 'Dispatched' && (
        <div className="rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 p-4 text-slate-950 shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-amber-400 shadow-md">
              <Truck className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-slate-950 px-2 py-0.5 text-[10px] font-black text-white uppercase">
                  TRUCK DISPATCHED
                </span>
                <span className="font-mono text-xs font-bold text-slate-900">{activeOrder.orderNumber}</span>
              </div>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                Truck {activeOrder.truckNumber} • Est. Delivery: {activeOrder.estimatedDelivery}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setActiveTab('orders');
            }}
            className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-amber-400 hover:bg-slate-900 shadow-md transition-all self-start sm:self-auto"
          >
            Track Live GPS
          </button>
        </div>
      )}

      {/* Schemes & Offers Carousel Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">Active Retailer Schemes</h2>
          </div>
          <span className="text-xs font-bold text-blue-700 hover:underline cursor-pointer" onClick={() => setActiveTab('surveys')}>
            View All Schemes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {schemes.map((s) => (
            <div
              key={s.id}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${s.bannerBg} p-5 text-white shadow-lg border border-slate-800 flex flex-col justify-between`}
            >
              <div>
                <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase tracking-wider">
                  {s.badge}
                </span>

                <h3 className="mt-3 text-base font-extrabold leading-snug">{s.title}</h3>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">{s.subtitle}</p>

                <div className="mt-4 rounded-xl bg-white/10 p-3 backdrop-blur-md border border-white/10 text-xs">
                  <p className="text-[10px] uppercase font-bold text-amber-300">Target Requirement:</p>
                  <p className="font-bold text-white mt-0.5">{s.targetRequirement}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Progress: {s.progressPercent}%</span>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="font-bold text-amber-300 hover:underline flex items-center gap-1"
                >
                  Order to Qualify <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Order Favorite SKUs Grid */}
      <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Fast Stock Order (Frequently Ordered)</h2>
            <p className="text-xs text-slate-500">1-click addition to depot dispatch cart</p>
          </div>
          <button
            onClick={() => setActiveTab('catalog')}
            className="text-xs font-bold text-blue-800 hover:underline flex items-center gap-1"
          >
            Full Catalogue <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickProducts.map((p) => {
            const defaultPack = p.packSizes[p.packSizes.length - 1]; // 40kg or largest
            return (
              <div 
                key={p.id} 
                onClick={() => navigateToProductDetails(p.id)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 p-4 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-16 w-16 rounded-xl object-contain bg-slate-50 p-1 border border-slate-200 shrink-0 group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                      {p.category}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 mt-1 line-clamp-1 group-hover:text-blue-900 transition-colors">{p.name}</h3>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">
                      Pack: {defaultPack.size} @ <span className="font-bold text-blue-900">₹{defaultPack.dealerPrice}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(p, defaultPack.size, 10);
                  }}
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-900 py-2.5 text-xs font-bold text-white hover:bg-blue-800 shadow-sm transition-all cursor-pointer"
                >
                  <Package className="h-3.5 w-3.5 text-amber-300" />
                  + Add 10 Bags (₹{(defaultPack.dealerPrice * 10).toLocaleString()})
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sales Officer & Support Contact Bar */}
      <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-md border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={profile.salesOfficer.photo}
            alt={profile.salesOfficer.name}
            className="h-14 w-14 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase bg-amber-400 text-slate-950 px-2 py-0.2 rounded-md">
                Assigned Sales Officer
              </span>
            </div>
            <h3 className="text-base font-extrabold text-white mt-1">{profile.salesOfficer.name}</h3>
            <p className="text-xs text-slate-400">{profile.salesOfficer.designation} • Aditya Birla Group</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`tel:${profile.salesOfficer.phone}`}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 shadow-sm transition-all"
          >
            <Phone className="h-4 w-4" />
            Call Officer
          </a>
          <button
            onClick={() => addToast('WhatsApp Support', `Opening direct WhatsApp chat with ${profile.salesOfficer.name}...`, 'info')}
            className="flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-sm transition-all"
          >
            <MessageSquare className="h-4 w-4 text-amber-300" />
            WhatsApp Order
          </button>
          <button
            onClick={() => setActiveTab('complaints')}
            className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-700 transition-all border border-slate-700"
          >
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            Lodge Complaint
          </button>
        </div>
      </div>
    </div>
  );
};
