import React, { useState } from 'react';
import { 
  Home, 
  Package, 
  Truck, 
  QrCode, 
  Grid, 
  X, 
  AlertCircle, 
  ClipboardCheck, 
  Calculator, 
  MapPin, 
  Store,
  ChevronRight,
  Sparkles,
  Globe,
  UserPlus,
  BookOpen,
  Users,
  Bell,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';
import { languageOptions } from '../data/translations';

export const MobileBottomNav: React.FC = () => {
  const { activeTab, setActiveTab, cart, loyaltyPoints, language, setLanguage, t } = useApp();
  const [showMoreDrawer, setShowMoreDrawer] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const primaryTabs: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'home', label: t.home, icon: <Home className="h-5 w-5" /> },
    { id: 'catalog', label: t.catalog, icon: <Package className="h-5 w-5" />, badge: cartCount },
    { id: 'qr_loyalty', label: t.qr_loyalty, icon: <QrCode className="h-5 w-5 text-amber-400" /> },
    { id: 'orders', label: t.orders, icon: <Truck className="h-5 w-5" /> }
  ];

  const secondaryMenu: { id: ActiveTab; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
    { id: 'more', label: 'More Hub & All Services', desc: 'Overview of all retailer tools & services', icon: <Grid className="h-5 w-5" />, color: 'text-amber-600 bg-amber-50' },
    { id: 'complaints', label: t.complaints || 'Complaints & Claims', desc: 'Report bag damage, clumping or delivery issues', icon: <AlertCircle className="h-5 w-5" />, color: 'text-rose-600 bg-rose-50' },
    { id: 'surveys', label: t.surveys || 'Market Pulse & Surveys', desc: 'Complete market pulse to earn +500 points', icon: <ClipboardCheck className="h-5 w-5" />, color: 'text-blue-600 bg-blue-50' },
    { id: 'coverage_calculator', label: t.coverage_calculator || 'Coverage Calculator', desc: 'Calculate sq. ft. bag requirements for painters', icon: <Calculator className="h-5 w-5" />, color: 'text-emerald-600 bg-emerald-50' },
    { id: 'locator', label: t.locator || 'Depots & Sales Team', desc: 'Find nearby C&F depots and contact ASM', icon: <MapPin className="h-5 w-5" />, color: 'text-teal-600 bg-teal-50' },
    { id: 'profile', label: t.profile || 'Profile Vault', desc: 'View GSTIN, trade license and bank account', icon: <Store className="h-5 w-5" />, color: 'text-purple-600 bg-purple-50' },
    { id: 'learning', label: 'Learning Hub', desc: 'Product guides and video certifications', icon: <BookOpen className="h-5 w-5" />, color: 'text-cyan-600 bg-cyan-50' },
    { id: 'influencers', label: 'Painter & Mason Enrolment', desc: 'Register local applicators & earn bonuses', icon: <Users className="h-5 w-5" />, color: 'text-violet-600 bg-violet-50' },
    { id: 'notifications', label: 'Notifications & Alerts', desc: 'Dispatch status and scheme launches', icon: <Bell className="h-5 w-5" />, color: 'text-sky-600 bg-sky-50' },
    { id: 'help', label: 'Help & Helpline Support', desc: '24x7 Birla White toll-free hotline', icon: <HelpCircle className="h-5 w-5" />, color: 'text-emerald-600 bg-emerald-50' }
  ];

  return (
    <>
      {/* Mobile Bottom Navigation Bar */}
      <div className="w-full bg-slate-900 text-slate-300 border-t border-slate-800 shadow-[0_-8px_25px_rgba(0,0,0,0.4)] backdrop-blur-md select-none">
        <div className="flex items-center justify-around px-2 py-2">
          {primaryTabs.map((tab) => {
            const isActive = tab.id === 'catalog' 
              ? (activeTab === 'catalog' || activeTab === 'products')
              : activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowMoreDrawer(false);
                }}
                className={`relative flex flex-col items-center justify-center min-w-[64px] py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  isActive ? 'text-amber-400 font-extrabold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className={`p-1 rounded-xl transition-transform ${isActive ? 'bg-blue-900/80 scale-110' : ''}`}>
                  {tab.icon}
                </div>
                <span className="mt-0.5 tracking-tight">{tab.label}</span>

                {/* Badge if cart count */}
                {tab.badge && tab.badge > 0 ? (
                  <span className="absolute top-0 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[9px] font-black text-slate-950 shadow-sm">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}

          {/* More Tab Trigger */}
          {(() => {
            const secondaryTabs: ActiveTab[] = [
              'more', 'profile', 'complaints', 'surveys', 
              'coverage_calculator', 'locator', 'language', 'learning', 
              'influencers', 'notifications', 'help'
            ];
            const isMoreActive = secondaryTabs.includes(activeTab);
            return (
              <button
                onClick={() => {
                  setActiveTab('more');
                  setShowMoreDrawer(false);
                }}
                className={`relative flex flex-col items-center justify-center min-w-[64px] py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  isMoreActive ? 'text-amber-400 font-extrabold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className={`p-1 rounded-xl ${isMoreActive ? 'bg-blue-900/80 scale-110' : ''}`}>
                  <Grid className="h-5 w-5" />
                </div>
                <span className="mt-0.5 tracking-tight">{t.more || 'More'}</span>
              </button>
            );
          })()}
        </div>
      </div>


      {/* Slide-Up Drawer for Secondary Modules */}
      {showMoreDrawer && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full rounded-t-3xl bg-white p-5 shadow-2xl border-t border-slate-200 animate-slide-up max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Birla White Retailer Suite</h3>
                <p className="text-xs text-slate-500">Quick access to support, tools, and profile</p>
              </div>
              <button
                onClick={() => setShowMoreDrawer(false)}
                className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Language Selector Widget */}
            <div className="mt-3 p-3 bg-slate-900 rounded-2xl text-white">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold flex items-center gap-1.5 text-amber-400">
                  <Globe className="h-4 w-4" /> Language / भाषा
                </span>
                <span className="text-[10px] text-slate-400">{t.additionalLangsNote}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {languageOptions.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all ${
                      language === l.code
                        ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <div className="font-bold">{l.nativeName}</div>
                    <div className="text-[10px] opacity-80">{l.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Loyalty Summary Callout inside Drawer */}
            <div
              onClick={() => {
                setActiveTab('qr_loyalty');
                setShowMoreDrawer(false);
              }}
              className="mt-4 flex cursor-pointer items-center justify-between rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 p-3.5 text-white shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-blue-200">Loyalty Points Balance</p>
                  <p className="text-base font-black text-amber-300">{loyaltyPoints.toLocaleString()} PTS</p>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-400 underline">Redeem Vouchers</span>
            </div>

            {/* Menu List */}
            <div className="mt-4 space-y-2">
              {secondaryMenu.map((m) => (
                <div
                  key={m.id}
                  onClick={() => {
                    setActiveTab(m.id);
                    setShowMoreDrawer(false);
                  }}
                  className="flex cursor-pointer items-center justify-between rounded-2xl p-3 hover:bg-slate-50 transition-colors border border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${m.color}`}>
                      {m.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{m.label}</h4>
                      <p className="text-[11px] text-slate-500">{m.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
