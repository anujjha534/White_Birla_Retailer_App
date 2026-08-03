import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Bell, 
  ShieldCheck, 
  Globe, 
  ShoppingCart, 
  Wifi, 
  WifiOff, 
  User, 
  Menu, 
  X,
  CreditCard,
  Award,
  LogOut,
  ChevronDown,
  Smartphone,
  Monitor
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Language, ActiveTab } from '../types';
import { BirlaWhiteLogo } from './BirlaWhiteLogo';
import { languageOptions } from '../data/translations';

export const Header: React.FC = () => {
  const { 
    profile, 
    activeTab, 
    setActiveTab, 
    language, 
    setLanguage, 
    t,
    isOnline, 
    toggleOnlineStatus, 
    setSessionExpired,
    cart, 
    unreadNotificationCount, 
    notifications, 
    markNotificationRead,
    globalSearchQuery,
    setGlobalSearchQuery,
    setIsCartOpen,
    viewMode,
    setViewMode,
    isMobilePreview,
    isActualMobile,
    logout
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const currentLangObj = languageOptions.find(l => l.code === language) || languageOptions[0];

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#002244] via-[#003366] to-[#0B4F9C] text-white shadow-lg border-b border-blue-900/50">
      {/* Top Corporate Branding & System Status Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-1.5 text-xs text-blue-100 border-b border-blue-800/40">
        {/* Left: Aditya Birla Group Brand Tag */}
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold tracking-widest text-amber-400 uppercase text-[10px]">
            {t.adityaBirlaGroup}
          </span>
          <span className="hidden sm:inline text-blue-300/40">•</span>
          <span className="hidden sm:inline text-[11px] font-medium text-blue-200">
            {t.officialB2bPlatform}
          </span>
        </div>

        {/* Right: Network Status, Mobile View, Sign Out & Language */}
        <div className="flex items-center gap-2">
          {/* Mobile View Switch (Desktop/Laptop browsers only) */}
          {!isActualMobile && (
            <button
              onClick={() => setViewMode(isMobilePreview ? 'fluid' : 'mobile')}
              className="hidden md:flex items-center gap-1.5 rounded-md bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 hover:bg-amber-400/30 border border-amber-400/40 transition-colors cursor-pointer"
              title={isMobilePreview ? "Exit Mobile View" : "Mobile View"}
            >
              <Smartphone className="h-3 w-3 text-amber-400" />
              <span>{isMobilePreview ? "Exit Mobile View" : "Mobile View"}</span>
            </button>
          )}

          {/* Network Simulator Toggle */}
          <button
            onClick={toggleOnlineStatus}
            className={`flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
              isOnline ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/30 text-amber-200 border border-amber-400'
            }`}
            title="Toggle Network State"
          >
            {isOnline ? <Wifi className="h-3 w-3 text-emerald-400" /> : <WifiOff className="h-3 w-3 text-amber-300" />}
            <span>{isOnline ? t.online : t.offline}</span>
          </button>

          {/* Sign Out Action */}
          <button
            onClick={logout}
            className="hidden sm:flex items-center gap-1 rounded-md bg-rose-950/60 px-2 py-0.5 text-[10px] text-rose-200 hover:bg-rose-900 border border-rose-800 transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="h-3 w-3" />
            <span>Sign Out</span>
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 rounded-md bg-blue-900/70 px-2.5 py-1 text-[11px] font-semibold text-blue-100 hover:text-white border border-blue-700/60 shadow-sm cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-amber-400" />
              <span>{currentLangObj.nativeName} ({language})</span>
              <ChevronDown className="h-3 w-3 opacity-70" />
            </button>

            {showLangMenu && (
              <div 
                className="absolute right-0 top-full mt-1.5 w-56 rounded-xl bg-slate-900 py-1.5 shadow-2xl border border-slate-700 text-xs z-50 animate-scale-up"
                onMouseLeave={() => setShowLangMenu(false)}
              >
                <div className="px-3 py-1.5 border-b border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Select Language / भाषा चुनें
                </div>
                <div className="max-h-60 overflow-y-auto py-1">
                  {languageOptions.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setShowLangMenu(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-slate-300 hover:bg-blue-900 hover:text-white transition-colors ${
                        language === l.code ? 'bg-blue-950 font-bold text-amber-400' : ''
                      }`}
                    >
                      <span className="font-medium">{l.nativeName} ({l.name})</span>
                      {language === l.code && <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />}
                    </button>
                  ))}
                </div>
                <div className="px-3 py-1.5 border-t border-slate-800 text-[10px] text-amber-400/90 leading-tight">
                  {t.additionalLangsNote}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2.5 sm:px-4">
        {/* Left Brand Identity with Official Birla White Logo */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => setActiveTab('home')}
            className="flex cursor-pointer items-center gap-2 group"
          >
            <BirlaWhiteLogo variant="horizontal" theme="dark" size="md" />
          </div>

          {/* Tier Status Badge */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 px-3 py-1 border border-amber-400/40 text-amber-300 text-xs font-bold">
            <Award className="h-4 w-4 text-amber-400" />
            <span>{profile.tier} Retailer</span>
          </div>
        </div>

        {/* Global Search Bar (Desktop / Tablet) */}
        <div className="hidden md:flex flex-1 max-w-xs mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-blue-300" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              className="w-full rounded-xl bg-blue-950/70 py-2 pl-9 pr-3 text-xs text-white placeholder-blue-300/70 border border-blue-800/80 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
          </div>
        </div>

        {/* Right Action Icons & Profile Info */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Points & Credit Pill (Desktop) */}
          <div
            onClick={() => setActiveTab('profile')}
            className="hidden sm:flex cursor-pointer items-center gap-3 rounded-xl bg-blue-950/80 px-3 py-1.5 border border-blue-800/80 hover:border-amber-400/60 transition-colors"
          >
            <div className="text-right">
              <p className="text-[10px] text-blue-300 uppercase font-bold tracking-wider">{t.pointsWallet}</p>
              <p className="font-mono text-xs font-black text-amber-400">{profile.rewardPoints.toLocaleString()} PTS</p>
            </div>
            <div className="h-6 w-px bg-blue-800"></div>
            <div>
              <p className="text-[10px] text-blue-300 uppercase font-bold tracking-wider">{t.creditLimit}</p>
              <p className="font-mono text-xs font-bold text-emerald-400">₹{(profile.availableCredit / 100000).toFixed(2)}L</p>
            </div>
          </div>

          {/* Cart Icon */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900/60 text-blue-100 hover:bg-blue-800 hover:text-white border border-blue-800 transition-colors cursor-pointer"
            title="View Stock Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[10px] font-black text-slate-950 shadow-md animate-bounce">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900/60 text-blue-100 hover:bg-blue-800 hover:text-white border border-blue-800 transition-colors"
            >
              <Bell className="h-5 w-5" />
              {unreadNotificationCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-blue-900"></span>
              )}
            </button>

            {/* Notifications Popover */}
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 rounded-2xl bg-white p-3 shadow-2xl border border-slate-200 text-slate-800 z-50 animate-scale-up">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="font-bold text-sm text-slate-900">Notifications</h4>
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                    {unreadNotificationCount} New
                  </span>
                </div>

                <div className="mt-2 max-h-64 overflow-y-auto space-y-2 divide-y divide-slate-100">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationRead(n.id);
                        if (n.actionTab) setActiveTab(n.actionTab);
                        setShowNotifications(false);
                      }}
                      className={`pt-2 cursor-pointer transition-colors hover:bg-slate-50 p-1.5 rounded-lg ${
                        !n.isRead ? 'bg-blue-50/50 font-medium' : ''
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{n.title}</p>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{n.message}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block">{n.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <button
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-2 rounded-xl bg-amber-400 p-1 text-slate-950 font-bold hover:bg-amber-300 transition-colors shadow-sm"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white text-xs">
              {profile.ownerName.charAt(0)}
            </div>
            <span className="hidden xl:inline text-xs pr-1 font-bold">{profile.firmName.split(' ')[0]}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
