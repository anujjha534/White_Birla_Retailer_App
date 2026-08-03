import React from 'react';
import { Monitor } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';

// Components
import { Header } from './components/Header';
import { DesktopNav } from './components/DesktopNav';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Dashboard } from './components/Dashboard';
import { ProductCatalog } from './components/ProductCatalog';
import { Orders } from './components/Orders';
import { QRLoyalty } from './components/QRLoyalty';
import { Complaints } from './components/Complaints';
import { Surveys } from './components/Surveys';
import { CoverageCalculator } from './components/CoverageCalculator';
import { ProfileVault } from './components/ProfileVault';
import { DepotLocator } from './components/DepotLocator';
import { RetailerRegistrationView } from './components/RetailerRegistrationView';
import { MoreView } from './components/MoreView';
import { LanguageView } from './components/LanguageView';
import { LearningView } from './components/LearningView';
import { InfluencersView } from './components/InfluencersView';
import { NotificationsView } from './components/NotificationsView';
import { HelpView } from './components/HelpView';
import { LoginPage } from './components/LoginPage';
import { SignOutModal } from './components/SignOutModal';
import { PreviewToolbar } from './components/PreviewToolbar';

// Tool Modals & Alerts
import { CameraModal } from './components/CameraModal';
import { LocationModal } from './components/LocationModal';
import { SessionExpiryModal } from './components/SessionExpiryModal';
import { OfflineBanner } from './components/OfflineBanner';
import { ToastContainer } from './components/Toast';
import { CartAndCheckoutModal } from './components/CartAndCheckoutModal';
import { DealerMappingModal } from './components/DealerMappingModal';

const MainContent: React.FC = () => {
  const { 
    activeTab, 
    isDealerMappingOpen, 
    setIsDealerMappingOpen,
    isMobilePreview,
    setViewMode,
    isActualMobile,
    isAuthenticated,
    isRegisteringFromLogin,
    setIsRegisteringFromLogin
  } = useApp();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
      case 'home':
        return <Dashboard />;
      case 'catalog':
      case 'products':
        return <ProductCatalog />;
      case 'orders':
        return <Orders />;
      case 'qr_loyalty':
      case 'loyalty':
        return <QRLoyalty />;
      case 'complaints':
        return <Complaints />;
      case 'surveys':
        return <Surveys />;
      case 'coverage_calculator':
      case 'coverage':
        return <CoverageCalculator />;
      case 'profile':
        return <ProfileVault />;
      case 'locator':
      case 'depots':
        return <DepotLocator />;
      case 'registration':
        return <Dashboard />;
      case 'more':
        return <MoreView />;
      case 'language':
        return <LanguageView />;
      case 'learning':
        return <LearningView />;
      case 'influencers':
        return <InfluencersView />;
      case 'notifications':
        return <NotificationsView />;
      case 'help':
        return <HelpView />;
      default:
        return <Dashboard />;
    }
  };

  // If Mobile Preview Mode is triggered from a desktop browser
  if (isMobilePreview && !isActualMobile) {
    return (
      <div className="bg-slate-950 w-full h-screen min-h-screen flex flex-col overflow-hidden relative">
        {/* Floating Exit Mobile View Button outside mobile frame */}
        <button
          onClick={() => setViewMode('fluid')}
          className="fixed top-3 right-4 z-50 flex items-center gap-2 rounded-xl bg-slate-900/90 border border-slate-700 hover:bg-slate-800 text-white px-3.5 py-2 text-xs font-bold shadow-2xl transition-all cursor-pointer backdrop-blur-md"
          title="Exit Mobile View"
        >
          <Monitor className="h-4 w-4 text-amber-400" />
          <span>Exit Mobile View</span>
        </button>

        {/* Clean Centered 390px Smartphone Container */}
        <div className="flex-1 w-full flex items-center justify-center p-2 sm:p-4 overflow-hidden">
          <div className="relative w-[390px] max-w-full h-full max-h-[820px] bg-[#F4F6F9] rounded-2xl border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden ring-1 ring-slate-800">
            {!isAuthenticated ? (
              isRegisteringFromLogin ? (
                <div className="mobile-auth-shell bg-slate-100">
                  <div className="mobile-auth-content">
                    <RetailerRegistrationView onBackToLogin={() => setIsRegisteringFromLogin(false)} />
                  </div>
                </div>
              ) : (
                <div className="flex-1 w-full h-full overflow-y-auto">
                  <LoginPage />
                </div>
              )
            ) : (
              <div className="mobile-app-shell force-mobile bg-[#F4F6F9] text-slate-900 font-sans antialiased w-full h-full flex flex-col overflow-hidden relative">
                <OfflineBanner />

                <header className="mobile-header">
                  <Header />
                </header>

                <main className="mobile-scroll-content">
                  <div className="px-3 py-3 w-full pb-20">
                    {renderActiveView()}
                  </div>
                </main>

                <nav className="mobile-bottom-navigation">
                  <MobileBottomNav />
                </nav>

                <CartAndCheckoutModal />
                <DealerMappingModal isOpen={isDealerMappingOpen} onClose={() => setIsDealerMappingOpen(false)} />
                <CameraModal />
                <LocationModal />
                <SessionExpiryModal />
                <SignOutModal />
              </div>
            )}
            <ToastContainer />
          </div>
        </div>
      </div>
    );
  }

  // Standard Responsive View (Desktop, Tablet, or Native Mobile Device)
  return (
    <div className="h-screen w-full bg-[#F4F6F9] text-slate-900 font-sans antialiased flex flex-col overflow-hidden">
      {/* Top Preview Toolbar */}
      <PreviewToolbar />

      {!isAuthenticated ? (
        isRegisteringFromLogin ? (
          <div className="flex-1 p-3 sm:p-6 bg-[#F4F6F9] overflow-y-auto">
            <RetailerRegistrationView onBackToLogin={() => setIsRegisteringFromLogin(false)} />
          </div>
        ) : (
          <div className="flex-1 w-full h-full overflow-y-auto">
            <LoginPage />
          </div>
        )
      ) : (
        <div className="mobile-app-shell flex-1 bg-[#F4F6F9] text-slate-900 font-sans antialiased relative flex flex-col">
          <OfflineBanner />

          {/* Header Row */}
          <header className="mobile-header">
            <Header />
            <div className="hidden md:block">
              <DesktopNav />
            </div>
          </header>

          {/* Independently Scrollable Main Content Row */}
          <main className="mobile-scroll-content">
            <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 lg:px-8 w-full pb-6 md:pb-8">
              {renderActiveView()}
            </div>
          </main>

          {/* Permanently Visible Bottom Navigation Row (Mobile) */}
          <nav className="mobile-bottom-navigation md:hidden">
            <MobileBottomNav />
          </nav>

          {/* Modals & Floating Tools */}
          <CartAndCheckoutModal />
          <DealerMappingModal isOpen={isDealerMappingOpen} onClose={() => setIsDealerMappingOpen(false)} />
          <CameraModal />
          <LocationModal />
          <SessionExpiryModal />
          <SignOutModal />
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
