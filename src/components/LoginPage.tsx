import React, { useState } from 'react';
import { 
  Phone, 
  KeyRound, 
  Globe, 
  Store, 
  UserPlus, 
  CheckCircle2, 
  HelpCircle, 
  FileText, 
  Info, 
  Sparkles,
  ArrowRight,
  Package,
  Truck,
  QrCode,
  AlertCircle,
  BookOpen,
  ClipboardCheck,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BirlaWhiteLogo } from './BirlaWhiteLogo';
import { languageOptions } from '../data/translations';

export const LoginPage: React.FC = () => {
  const { login, language, setLanguage, addToast, setIsRegisteringFromLogin } = useApp();

  const [mobileNumber, setMobileNumber] = useState<string>('9811099887');
  const [otpCode, setOtpCode] = useState<string>('');
  const [isOtpSent, setIsOtpSent] = useState<boolean>(false);
  const [rememberDevice, setRememberDevice] = useState<boolean>(true);
  const [showInfoReadyModal, setShowInfoReadyModal] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [showTermsModal, setShowTermsModal] = useState<boolean>(false);
  const [trackingRefNo, setTrackingRefNo] = useState<string>('');
  const [trackingResult, setTrackingResult] = useState<string | null>(null);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobileNumber || mobileNumber.length < 8) {
      addToast('Enter Mobile Number', 'Please enter a valid 10-digit mobile number.', 'warning');
      return;
    }
    setIsOtpSent(true);
    setOtpCode('884201'); // Auto-fill code
    addToast('OTP Sent', `Security OTP 884201 sent to +91 ${mobileNumber}`, 'info');
  };

  const handleVerifyAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(mobileNumber, otpCode);
  };

  const handleQuickDemoLogin = () => {
    login('9811099887', '884201');
  };

  const handleTrackApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingRefNo.trim()) {
      addToast('Enter Reference Number', 'Please enter your application reference number.', 'warning');
      return;
    }
    const cleanRef = trackingRefNo.trim().toUpperCase();
    setTrackingResult(`Application ${cleanRef}: Under Internal Review by Area Sales Manager. Status: Submitted.`);
  };

  return (
    <div className="w-full min-h-full bg-slate-950 text-slate-100 relative overflow-y-auto">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/15 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 blur-3xl pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-full flex flex-col justify-between">
        
        {/* Main Two-Column Desktop / One-Column Mobile Shell */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-4">
          
          {/* LEFT SECTION: Branding & Key Platform Capabilities (Desktop 7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/40 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  Aditya Birla Group
                </span>
                <span className="text-xs text-slate-400 font-semibold">• B2B Partner Portal</span>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <BirlaWhiteLogo variant="stacked" theme="dark" size="lg" className="items-start text-left" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Birla White Retailer Digital Platform
                </h1>
                <p className="text-sm sm:text-base text-blue-200/90 mt-2 max-w-xl leading-relaxed">
                  Official digital portal for authorized hardware, paint, and building material stockists to order stock, track dispatches, scan bag QR rewards, and manage accounts.
                </p>
              </div>
            </div>

            {/* Key Platform Capabilities */}
            <div className="pt-2 border-t border-slate-800/80 space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                Key Platform Capabilities
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    icon: <Package className="h-5 w-5 text-amber-400" />,
                    title: 'Browse Birla White Products',
                    desc: 'Complete catalog of Wall Putty, Primers, Textures & White Cement.'
                  },
                  {
                    icon: <Store className="h-5 w-5 text-blue-400" />,
                    title: 'Order via Mapped Dealer',
                    desc: 'Seamless direct stock ordering routed to your approved dealer.'
                  },
                  {
                    icon: <Truck className="h-5 w-5 text-emerald-400" />,
                    title: 'Track Orders & Payments',
                    desc: 'GPS dispatch updates, GST invoices & credit ledger history.'
                  },
                  {
                    icon: <QrCode className="h-5 w-5 text-purple-400" />,
                    title: 'View Schemes & Rewards',
                    desc: 'Scan bag QR codes to accumulate points & claim instant gifts.'
                  },
                  {
                    icon: <AlertCircle className="h-5 w-5 text-rose-400" />,
                    title: 'Raise & Track Complaints',
                    desc: 'Direct ticket logging to Area Sales Officers for resolution.'
                  },
                  {
                    icon: <BookOpen className="h-5 w-5 text-cyan-400" />,
                    title: 'Learning & Survey Content',
                    desc: 'Application video guides, product manuals & feedback surveys.'
                  }
                ].map((cap, idx) => (
                  <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3.5 flex items-start gap-3 hover:border-slate-700 transition-all">
                    <div className="p-2 rounded-xl bg-slate-800/80 shrink-0">
                      {cap.icon}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs text-white">{cap.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{cap.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SECTION: Sign-In Form & Registration Options (Desktop 5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Language Selector Header Bar */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 flex items-center justify-between shadow-lg">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <Globe className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Select Language / भाषा</span>
              </span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-slate-800 text-amber-300 text-xs font-bold rounded-xl px-3 py-1.5 border border-slate-700 focus:outline-none cursor-pointer"
              >
                {languageOptions.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.code})
                  </option>
                ))}
              </select>
            </div>

            {/* Main Sign-In Card */}
            <div className="bg-white text-slate-900 p-6 sm:p-7 rounded-3xl shadow-2xl border border-slate-200 space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg font-black text-slate-900">Retailer Sign In</h2>
                <p className="text-xs text-slate-500 mt-0.5">Enter registered 10-digit mobile number</p>
              </div>

              {!isOtpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Registered Mobile Number *</label>
                    <div className="flex items-center rounded-2xl border border-slate-300 bg-slate-50 overflow-hidden focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                      <span className="bg-slate-200 px-3.5 py-3 text-xs font-black text-slate-700 border-r border-slate-300">
                        +91
                      </span>
                      <input
                        type="text"
                        maxLength={10}
                        placeholder="Enter 10-digit mobile"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-transparent px-3.5 py-3 text-sm font-bold text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-600">
                      <input
                        type="checkbox"
                        checked={rememberDevice}
                        onChange={(e) => setRememberDevice(e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Remember this device</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0080FF] hover:bg-blue-600 text-white font-black py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Send Security OTP</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyAndLogin} className="space-y-4">
                  <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-blue-700 uppercase">OTP Sent To:</span>
                      <p className="text-sm font-black text-slate-900">+91 {mobileNumber}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsOtpSent(false)}
                      className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Change
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Enter Verification OTP Code *</label>
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="884201"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 text-center font-mono text-xl font-black tracking-widest text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                    <p className="text-[11px] text-slate-500 text-center">
                      Verification Code: <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded font-bold text-slate-800">884201</code>
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0080FF] hover:bg-blue-600 text-white font-black py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <KeyRound className="h-4 w-4" />
                    <span>Verify OTP & Sign In</span>
                  </button>
                </form>
              )}

              {/* Express Sign In Button */}
              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleQuickDemoLogin}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3 rounded-2xl text-xs transition-all shadow-sm active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="h-4 w-4 text-slate-950" />
                  <span>Quick Sign In (Test Account)</span>
                </button>
              </div>
            </div>

            {/* New Retailer Card */}
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-4 shadow-xl">
              <div>
                <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider">New Retailer?</h3>
                <p className="text-[11px] text-slate-300 mt-0.5">Register your shop to become an authorized Birla White stockist</p>
              </div>

              <button
                onClick={() => setIsRegisteringFromLogin(true)}
                className="w-full bg-[#0080FF] hover:bg-blue-600 text-white font-black py-3.5 px-4 rounded-2xl text-xs transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="h-4 w-4 text-amber-300" />
                <span>Register as a New Retailer</span>
              </button>

              {/* Keep Information Ready Box */}
              <div className="bg-slate-950/90 border border-amber-400/30 p-3.5 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-amber-300 font-bold text-xs">
                  <span className="flex items-center gap-1.5">
                    <Info className="h-4 w-4 text-amber-400 shrink-0" />
                    Keep Information Ready
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowInfoReadyModal(true)}
                    className="text-[10px] text-amber-300 underline font-semibold cursor-pointer"
                  >
                    View Checklist
                  </button>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  • Shop Name • Proprietor Name • Mobile Number • Address • GST/PAN • Shop Photo • Mapped Dealer Code
                </p>
              </div>

              {/* Track Registration Application Box */}
              <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-[11px] font-black text-slate-300 uppercase">Track Submitted Registration</h4>
                <form onSubmit={handleTrackApplication} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. BW-REG-2026-9921"
                    value={trackingRefNo}
                    onChange={(e) => setTrackingRefNo(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    Track
                  </button>
                </form>
                {trackingResult && (
                  <div className="p-2.5 bg-blue-900/60 border border-blue-700 rounded-xl text-[11px] text-blue-200 font-medium">
                    {trackingResult}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Desktop & Mobile Footer */}
        <footer className="py-6 text-center text-xs text-slate-400 border-t border-slate-800/80 space-y-2">
          <p className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} Birla White • Grasim Industries Limited (Aditya Birla Group)
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <button
              onClick={() => setShowTermsModal(true)}
              className="hover:text-amber-400 hover:underline cursor-pointer text-slate-300 font-semibold"
            >
              Privacy Policy
            </button>
            <span className="text-slate-600">•</span>
            <button
              onClick={() => setShowTermsModal(true)}
              className="hover:text-amber-400 hover:underline cursor-pointer text-slate-300 font-semibold"
            >
              Terms & Conditions
            </button>
            <span className="text-slate-600">•</span>
            <button
              onClick={() => setShowHelpModal(true)}
              className="hover:text-amber-400 hover:underline cursor-pointer text-slate-300 font-semibold"
            >
              Help & Support
            </button>
          </div>
        </footer>

      </div>

      {/* MODAL 1: "Keep Information Ready" Modal */}
      {showInfoReadyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 text-slate-900 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Store className="h-6 w-6 text-[#0080FF]" />
                <h3 className="font-black text-base text-slate-900">Keep the Following Information Ready</h3>
              </div>
              <button
                onClick={() => setShowInfoReadyModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Before starting your New Retailer Registration application, please keep the following information and soft copies handy:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                'Retailer or shop name',
                'Owner or authorized contact-person name',
                'Mobile number',
                'Email address (where applicable)',
                'Complete business address',
                'City, district, state, and postal code',
                'GST number (where applicable)',
                'PAN number (where applicable)',
                'Business-registration details',
                'Shop photograph',
                'GST document',
                'PAN document',
                'Address proof',
                'Business-registration document',
                'Preferred dealer or distributor name/code',
                'Consent to submit the application'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-800 text-[11px]">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-[11px] text-amber-900 font-medium">
              Note: Final mandatory fields and documents will be verified during Area Sales Manager internal verification.
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowInfoReadyModal(false);
                  setIsRegisteringFromLogin(true);
                }}
                className="w-full bg-[#0080FF] hover:bg-blue-600 text-white font-black py-3 rounded-2xl text-xs shadow-md transition-all cursor-pointer"
              >
                Start Registration Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Help & Toll Free Support Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 text-slate-900 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-base text-slate-900">Birla White Retailer Support</h3>
              <button onClick={() => setShowHelpModal(false)} className="text-slate-400 font-bold cursor-pointer">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                <p className="font-bold text-blue-900">Toll-Free Retailer Helpline:</p>
                <p className="text-base font-black text-[#0080FF] mt-0.5">1800-11-1717</p>
                <p className="text-[10px] text-slate-500">Mon - Sat: 9:00 AM to 8:00 PM</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800">Support Email:</p>
                <p className="text-xs text-blue-600 font-medium mt-0.5">customercare@adityabirla.com</p>
              </div>
            </div>

            <button
              onClick={() => setShowHelpModal(false)}
              className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* MODAL 3: Terms & Privacy Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 text-slate-900 max-h-[80vh] overflow-y-auto space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-black text-base text-slate-900">Terms & Privacy Policy</h3>
              <button onClick={() => setShowTermsModal(false)} className="text-slate-400 font-bold cursor-pointer">✕</button>
            </div>

            <p className="text-slate-600 leading-relaxed">
              This B2B application is operated by Grasim Industries Limited (Birla White division). By using this platform, retailers agree to comply with dealer mapping terms, credit terms, and bag QR scheme rules.
            </p>

            <p className="text-slate-600 leading-relaxed font-semibold">
              All data transmitted through this portal is encrypted and processed strictly for supply chain fulfillment and reward allocation.
            </p>

            <button
              onClick={() => setShowTermsModal(false)}
              className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer"
            >
              I Understand
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
