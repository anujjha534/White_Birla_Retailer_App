import React, { useState } from 'react';
import { 
  QrCode, 
  Sparkles, 
  Award, 
  Gift, 
  Camera, 
  CheckCircle2, 
  History, 
  ArrowRight, 
  AlertCircle,
  TrendingUp,
  Coins
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const QRLoyalty: React.FC = () => {
  const { 
    loyaltyPoints, 
    qrHistory, 
    rewards, 
    processBagQRScan, 
    redeemReward, 
    openCamera,
    addToast,
    t
  } = useApp();

  const [manualCode, setManualCode] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Vouchers', 'Electronics', 'Gold & Silver', 'Appliances', 'Ledger Credit'];

  const handleManualScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    const res = processBagQRScan(manualCode);
    if (res.success) {
      setManualCode('');
    }
  };

  const handleCameraScan = () => {
    openCamera((photo) => {
      // Simulate reading QR code from camera frame base64
      const mockCode = `BW-2026-${Math.floor(10000 + Math.random() * 90000)}-WCP40`;
      processBagQRScan(mockCode);
    });
  };

  const filteredRewards = rewards.filter((r) => selectedCategory === 'All' || r.category === selectedCategory);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Top Banner Wallet Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 p-6 text-slate-950 shadow-xl border border-amber-400">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-black text-amber-400 uppercase tracking-wider">
              BIRLA WHITE LOYALTY CLUB
            </span>
            <h1 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl mt-2">
              Bag QR Scanner & Rewards Store
            </h1>
            <p className="text-xs font-bold text-slate-900 mt-1">
              Scan coupon codes inside every 40kg WallCare & Excel Putty bag to accumulate points instantly
            </p>
          </div>

          <div className="rounded-2xl bg-slate-950 p-4 text-white shadow-xl min-w-[200px] text-center border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-amber-400">Available Points Balance</span>
            <p className="font-mono text-3xl font-black text-amber-400 mt-0.5">{loyaltyPoints.toLocaleString()}</p>
            <span className="text-[11px] text-slate-400">PTS (1 Point = ₹0.50 Cash)</span>
          </div>
        </div>
      </div>

      {/* Bag QR Code Scanner Tool */}
      <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
            <QrCode className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Scan Bag QR Code</h2>
            <p className="text-xs text-slate-500">Scan via camera or enter 16-digit coupon code from inside bag</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Camera Scanner Trigger Card */}
          <div
            onClick={handleCameraScan}
            className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50/50 p-6 text-center hover:bg-amber-100/50 transition-all"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-md group-hover:scale-110 transition-transform">
              <Camera className="h-7 w-7" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm mt-3">Open Live Camera Scanner</h3>
            <p className="text-xs text-slate-600 mt-1">Point camera at bag QR sticker for instant credit</p>
            <span className="mt-3 rounded-xl bg-slate-950 px-4 py-1.5 text-xs font-bold text-amber-300">
              Tap to Launch Camera
            </span>
          </div>

          {/* Manual Input Form */}
          <form onSubmit={handleManualScan} className="space-y-3 rounded-2xl bg-slate-50 p-4 border border-slate-100">
            <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block">
              Enter Bag Coupon Code Manually:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="e.g. BW-2026-99120-WCP40"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs font-bold uppercase text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-blue-900 px-5 py-3 text-xs font-extrabold text-amber-300 hover:bg-blue-800 shadow-md transition-all"
              >
                Claim Points
              </button>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span>Sample Code: Try <button type="button" onClick={() => setManualCode('BW-2026-88050-XCL40')} className="font-mono font-bold text-blue-800 hover:underline">BW-2026-88050-XCL40</button></span>
            </div>
          </form>
        </div>
      </div>

      {/* Rewards Catalog */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">Redeem Points Store</h2>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                  selectedCategory === c
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRewards.map((rew) => {
            const canAfford = loyaltyPoints >= rew.pointsRequired;
            return (
              <div
                key={rew.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200 hover:shadow-lg transition-all"
              >
                <div className="p-5">
                  <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 mb-3 border border-slate-200">
                    <img
                      src={rew.image}
                      alt={rew.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=600';
                      }}
                    />

                    {/* Paytm / UPI Custom Branding Ribbon for Cash Vouchers */}
                    {rew.id === 'rew-paytm-5000' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20 flex flex-col justify-between p-3 pointer-events-none">
                        <div className="flex justify-between items-start">
                          <span className="bg-[#002E6E] text-white px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase border border-sky-400/30 shadow-xs">
                            Paytm • UPI Instant
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-amber-300 font-extrabold text-xs">
                          <Coins className="h-4 w-4 text-amber-400" />
                          <span>Direct Bank/Wallet Transfer</span>
                        </div>
                      </div>
                    )}

                    <span className="absolute top-3 left-3 rounded-lg bg-slate-900/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-amber-300 uppercase border border-slate-700/50 shadow-xs">
                      {rew.category}
                    </span>
                    <span className="absolute bottom-3 right-3 font-mono font-black text-xs bg-amber-400 text-slate-950 px-2.5 py-1 rounded-lg shadow-md">
                      {rew.pointsRequired.toLocaleString()} PTS
                    </span>
                  </div>

                  <h3 className="font-extrabold text-slate-900 text-sm line-clamp-2">{rew.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{rew.description}</p>
                  <p className="text-xs font-bold text-slate-700 mt-2">
                    Worth: <span className="font-mono text-emerald-700">{rew.mrpValue}</span>
                  </p>
                </div>

                <div className="border-t border-slate-100 bg-slate-50 p-4">
                  <button
                    onClick={() => redeemReward(rew.id)}
                    disabled={!canAfford}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black transition-all ${
                      canAfford
                        ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-md'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Gift className="h-4 w-4" />
                    {canAfford ? 'Redeem Voucher Now' : `Need ${(rew.pointsRequired - loyaltyPoints).toLocaleString()} More Pts`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent QR Scan Statement Table */}
      <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-blue-900" />
            <h2 className="text-base font-extrabold text-slate-900">Bag QR Scan Statement History</h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 uppercase text-[10px] text-slate-400 font-bold border-b border-slate-100">
              <tr>
                <th className="p-3">Bag QR Code</th>
                <th className="p-3">Product Name</th>
                <th className="p-3">Scanned Time</th>
                <th className="p-3">Points Earned</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {qrHistory.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-slate-900">{q.bagQrCode}</td>
                  <td className="p-3">{q.productName}</td>
                  <td className="p-3 text-slate-500">{q.scannedAt}</td>
                  <td className="p-3 font-mono font-bold text-amber-600">+{q.pointsEarned} PTS</td>
                  <td className="p-3">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      q.status === 'SUCCESS' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {q.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
