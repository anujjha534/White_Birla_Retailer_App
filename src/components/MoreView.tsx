import React from 'react';
import { 
  Globe, 
  Store, 
  UserPlus, 
  AlertCircle, 
  ClipboardCheck, 
  MapPin, 
  Calculator, 
  BookOpen, 
  Users, 
  Bell, 
  HelpCircle, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck,
  Award,
  Wallet,
  LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';
import { languageOptions } from '../data/translations';

export const MoreView: React.FC = () => {
  const { profile, loyaltyPoints, language, setLanguage, setActiveTab, t, addToast, logout } = useApp();

  const menuSections: {
    title: string;
    items: {
      id: ActiveTab;
      label: string;
      desc: string;
      icon: React.ReactNode;
      color: string;
      badge?: string;
    }[];
  }[] = [
    {
      title: 'Business & Account',
      items: [
        {
          id: 'profile',
          label: t.profile || 'Profile Vault & Documents',
          desc: 'Manage GSTIN, trade license and bank account',
          icon: <Store className="h-5 w-5" />,
          color: 'text-purple-600 bg-purple-50 border-purple-100',
        },
        {
          id: 'language',
          label: 'Language Settings / भाषा',
          desc: 'Switch application display language',
          icon: <Globe className="h-5 w-5" />,
          color: 'text-amber-600 bg-amber-50 border-amber-100',
        }
      ]
    },
    {
      title: 'Support & Quality Assurance',
      items: [
        {
          id: 'complaints',
          label: t.complaints || 'Complaints & Claims',
          desc: 'Report bag damage, clumping or delivery issues',
          icon: <AlertCircle className="h-5 w-5" />,
          color: 'text-rose-600 bg-rose-50 border-rose-100',
        },
        {
          id: 'surveys',
          label: t.surveys || 'Market Pulse & Surveys',
          desc: 'Complete quick feedback to earn +500 points',
          icon: <ClipboardCheck className="h-5 w-5" />,
          color: 'text-blue-600 bg-blue-50 border-blue-100',
          badge: '+500 PTS',
        },
        {
          id: 'help',
          label: 'Help & Toll-Free Support',
          desc: '24x7 Birla White helpline and ASM contacts',
          icon: <HelpCircle className="h-5 w-5" />,
          color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
        }
      ]
    },
    {
      title: 'Tools & Network Services',
      items: [
        {
          id: 'locator',
          label: t.locator || 'Depot & ASM Locator',
          desc: 'Find nearby C&F depots and sales team',
          icon: <MapPin className="h-5 w-5" />,
          color: 'text-teal-600 bg-teal-50 border-teal-100',
        },
        {
          id: 'coverage_calculator',
          label: t.coverage_calculator || 'Coverage Calculator',
          desc: 'Estimate bag quantities for contractors and painters',
          icon: <Calculator className="h-5 w-5" />,
          color: 'text-amber-600 bg-amber-50 border-amber-100',
        }
      ]
    },
    {
      title: 'Growth & Engagement',
      items: [
        {
          id: 'learning',
          label: 'Birla White Learning Hub',
          desc: 'Product application guides and contractor certifications',
          icon: <BookOpen className="h-5 w-5" />,
          color: 'text-cyan-600 bg-cyan-50 border-cyan-100',
        },
        {
          id: 'influencers',
          label: 'Painter & Mason Enrolment',
          desc: 'Register local applicators and earn referral bonuses',
          icon: <Users className="h-5 w-5" />,
          color: 'text-violet-600 bg-violet-50 border-violet-100',
          badge: 'BONUS',
        },
        {
          id: 'notifications',
          label: 'Notifications & Alerts',
          desc: 'Dispatch status, scheme launches and point credits',
          icon: <Bell className="h-5 w-5" />,
          color: 'text-sky-600 bg-sky-50 border-sky-100',
        }
      ]
    }
  ];

  return (
    <div className="space-y-4 pb-6 animate-fade-in w-full max-w-full overflow-x-hidden">
      {/* Top Retailer Card */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-4 text-white shadow-lg border border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 font-black text-lg shadow-md">
              {(profile.firmName || profile.ownerName || 'Retailer').charAt(0)}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold text-white truncate">{profile.firmName || profile.ownerName}</h2>
              <p className="text-xs text-slate-400 font-mono">Code: {profile.retailerCode || profile.id}</p>
              <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-400/30">
                <Award className="h-3 w-3 text-amber-400" />
                <span>{profile.tier} Tier Partner</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Wallet className="h-4 w-4 text-amber-400" />
            <span>Reward Points Balance:</span>
          </div>
          <span className="font-mono text-sm font-black text-amber-400">{loyaltyPoints.toLocaleString()} PTS</span>
        </div>
      </div>

      {/* Language Quick-Selector Bar */}
      <div className="rounded-2xl bg-white p-3.5 shadow-xs border border-slate-200/80">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
            <Globe className="h-4 w-4 text-blue-600" /> Select Language / भाषा चुनें
          </span>
          <button 
            onClick={() => setActiveTab('language')}
            className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {languageOptions.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                addToast(`Language changed to ${l.name}`, 'info');
              }}
              className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                language === l.code
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-slate-50 text-slate-800 border-slate-200/80 hover:bg-slate-100'
              }`}
            >
              <div className="text-xs font-extrabold truncate">{l.nativeName}</div>
              <div className={`text-[10px] truncate ${language === l.code ? 'text-blue-100' : 'text-slate-500'}`}>
                {l.name}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Loyalty Action Banner */}
      <div 
        onClick={() => setActiveTab('qr_loyalty')}
        className="flex cursor-pointer items-center justify-between rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 p-4 text-white shadow-md hover:opacity-95 transition-all border border-blue-800"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-black">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-blue-200 font-medium">QR Coupon & Bag Scanner</p>
            <p className="text-sm font-extrabold text-amber-300 truncate">Scan Bags to Earn Points & Cashbacks</p>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-amber-400 shrink-0" />
      </div>

      {/* Grouped Menu Sections */}
      {menuSections.map((section, sIdx) => (
        <div key={sIdx} className="space-y-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1 pt-1">
            {section.title}
          </h3>
          <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {section.items.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="flex cursor-pointer items-center justify-between p-3.5 hover:bg-slate-50/80 transition-colors active:bg-slate-100"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.color}`}>
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{item.label}</h4>
                      {item.badge && (
                        <span className="rounded-md bg-amber-400 px-1.5 py-0.2 text-[9px] font-black text-slate-950 shadow-2xs">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.desc}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400 shrink-0 ml-2" />
              </div>
            ))}
          </div>
        </div>
      ))}
      {/* Sign Out Button */}
      <div className="pt-2">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 py-3.5 px-4 font-black text-xs transition-all shadow-xs active:scale-98 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out from Retailer Platform</span>
        </button>
      </div>
    </div>
  );
};
