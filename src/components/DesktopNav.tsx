import React from 'react';
import { 
  Home, 
  Package, 
  Truck, 
  QrCode, 
  AlertCircle, 
  ClipboardCheck, 
  Store, 
  MapPin, 
  Calculator,
  Gift,
  UserPlus,
  Grid
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';

export const DesktopNav: React.FC = () => {
  const { activeTab, setActiveTab, t } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: t.home, icon: <Home className="h-4 w-4" /> },
    { id: 'catalog', label: t.catalog, icon: <Package className="h-4 w-4" /> },
    { id: 'orders', label: t.orders, icon: <Truck className="h-4 w-4" /> },
    { id: 'qr_loyalty', label: t.qr_loyalty, icon: <QrCode className="h-4 w-4" />, badge: 'BONUS' },
    { id: 'complaints', label: t.complaints, icon: <AlertCircle className="h-4 w-4" /> },
    { id: 'surveys', label: t.surveys, icon: <ClipboardCheck className="h-4 w-4" />, badge: '+500 Pts' },
    { id: 'coverage_calculator', label: t.coverage_calculator, icon: <Calculator className="h-4 w-4" /> },
    { id: 'locator', label: t.locator, icon: <MapPin className="h-4 w-4" /> },
    { id: 'profile', label: t.profile, icon: <Store className="h-4 w-4" /> },
    { id: 'more', label: t.more || 'More', icon: <Grid className="h-4 w-4" /> }
  ];

  const moreSubTabs: ActiveTab[] = ['more', 'language', 'learning', 'influencers', 'notifications', 'help'];

  return (
    <nav className="bg-slate-900 text-slate-300 border-b border-slate-800 shadow-md">
      <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 scrollbar-none">
        {navItems.map((item) => {
          const isActive = item.id === 'more' 
            ? moreSubTabs.includes(activeTab) 
            : item.id === 'catalog'
              ? (activeTab === 'catalog' || activeTab === 'products')
              : activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md font-bold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className={isActive ? 'text-amber-300' : 'text-slate-400'}>{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && (
                <span className={`ml-1 rounded-md px-1.5 py-0.2 text-[9px] font-extrabold uppercase ${
                  isActive ? 'bg-amber-400 text-slate-950' : 'bg-blue-900/80 text-blue-300 border border-blue-700/60'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
