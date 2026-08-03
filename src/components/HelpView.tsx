import React from 'react';
import { HelpCircle, ArrowLeft, PhoneCall, MessageSquare, MapPin, FileText, ChevronRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HelpView: React.FC = () => {
  const { setActiveTab, addToast } = useApp();

  const faqs = [
    { q: 'How do I scan QR codes on Wall Care Putty bags?', a: 'Open Bag Scan from the bottom navigation, align the bag coupon QR inside the camera overlay, and submit for instant point crediting.' },
    { q: 'What is the credit limit cycle for Birla White retailers?', a: 'Credit limits are reviewed bi-weekly based on payment history and monthly bag volume commitments.' },
    { q: 'How do I raise a complaint for damaged bags?', a: 'Navigate to Complaints & Claims, select the order ID, upload a photo of the damaged bag, and click Submit Claim.' }
  ];

  return (
    <div className="space-y-4 pb-6 animate-fade-in w-full max-w-full">
      {/* Header Bar */}
      <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl shadow-xs border border-slate-200">
        <button
          onClick={() => setActiveTab('more')}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          title="Back to More"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-black text-slate-900">Help & Support Centre</h2>
          <p className="text-[11px] text-slate-500">24x7 Retailer helpline, ASM contact & FAQs</p>
        </div>
      </div>

      {/* Toll-Free Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-4 text-white shadow-md border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-black">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Toll-Free Helpline</p>
              <h3 className="text-base font-black text-white font-mono">1800-11-1717</h3>
            </div>
          </div>
          <button
            onClick={() => addToast('Dialing Birla White Toll-Free Support Hotline...', 'info')}
            className="bg-amber-400 text-slate-950 font-black text-xs px-3.5 py-2 rounded-xl hover:bg-amber-300 transition-all cursor-pointer"
          >
            Call Now
          </button>
        </div>
        <p className="text-[11px] text-slate-300">Toll-free customer care line operating 7 days a week from 8:00 AM to 8:00 PM IST.</p>
      </div>

      {/* Support Options */}
      <div className="grid grid-cols-2 gap-3">
        <div 
          onClick={() => addToast('Opening WhatsApp Support Chat...', 'info')}
          className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl cursor-pointer hover:bg-emerald-100/70 transition-all"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold mb-2">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h4 className="text-xs font-black text-emerald-950">WhatsApp Assistant</h4>
          <p className="text-[10px] text-emerald-800 mt-0.5">Instant order status & ledger statement</p>
        </div>

        <div 
          onClick={() => setActiveTab('locator')}
          className="bg-blue-50 border border-blue-200 p-3.5 rounded-2xl cursor-pointer hover:bg-blue-100/70 transition-all"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold mb-2">
            <MapPin className="h-5 w-5" />
          </div>
          <h4 className="text-xs font-black text-blue-950">Find Nearest Depot</h4>
          <p className="text-[10px] text-blue-800 mt-0.5">Contact Area Sales Manager (ASM)</p>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200 space-y-3">
        <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Frequently Asked Questions</h3>
        <div className="divide-y divide-slate-100">
          {faqs.map((f, idx) => (
            <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <span>{f.q}</span>
              </h4>
              <p className="text-[11px] text-slate-600 pl-5 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
