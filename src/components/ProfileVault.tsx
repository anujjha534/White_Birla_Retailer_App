import React, { useState } from 'react';
import { 
  Store, 
  ShieldCheck, 
  FileText, 
  Upload, 
  CheckCircle2, 
  Phone, 
  Building2, 
  MapPin, 
  Lock, 
  User,
  CreditCard,
  Globe
} from 'lucide-react';
import { LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BirlaWhiteLogo } from './BirlaWhiteLogo';

export const ProfileVault: React.FC = () => {
  const { profile, updateProfile, addToast, language, setLanguage, t, logout } = useApp();

  const [ownerName, setOwnerName] = useState(profile.ownerName);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ ownerName, phone, email });
  };

  const handleUploadDoc = (docType: string) => {
    addToast('Document Uploaded', `${docType} submitted to Birla White compliance team for KYC verification.`, 'success');
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase">
              RETAILER KYC & VAULT
            </span>
            <span className="text-xs text-slate-400 font-mono">Retailer Code: {profile.retailerCode}</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl tracking-tight mt-1">
            {profile.firmName}
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            GSTIN: <span className="font-mono text-white font-bold">{profile.gstin}</span> • {profile.city}, {profile.state}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-500/20 px-3.5 py-1.5 text-xs font-bold text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            KYC Verified Partner
          </span>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-full bg-rose-600/30 hover:bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-rose-200 border border-rose-500/40 transition-all cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info Form */}
        <div className="lg:col-span-2 rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">Store & Owner Information</h2>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Firm Registered Name:</label>
                <input
                  type="text"
                  value={profile.firmName}
                  disabled
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 p-2.5 font-bold text-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Owner / Partner Name:</label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 font-bold text-slate-800 text-xs focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Registered Mobile:</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 font-bold text-slate-800 text-xs focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Registered Email:</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 font-bold text-slate-800 text-xs focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Store Address:</label>
              <textarea
                value={profile.address}
                disabled
                rows={2}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-xs text-slate-800"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="rounded-xl bg-blue-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-800"
              >
                Save Contact Updates
              </button>
            </div>
          </form>
        </div>

        {/* Assigned Depot & Sales Officer */}
        <div className="space-y-6">
          <div className="rounded-3xl bg-slate-900 p-5 text-white shadow-md border border-slate-800 space-y-3">
            <h3 className="font-extrabold text-xs text-amber-400 uppercase tracking-wider">Assigned Depot & Logistics</h3>
            <div>
              <p className="font-extrabold text-sm text-white">{profile.assignedDepot.name}</p>
              <p className="text-xs text-slate-400 mt-0.5">Depot Code: {profile.assignedDepot.code}</p>
              <p className="text-xs text-slate-300 mt-1">Phone: {profile.assignedDepot.phone}</p>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200 space-y-3">
            <h3 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">Area Sales Manager</h3>
            <div className="flex items-center gap-3">
              <img
                src={profile.salesOfficer.photo}
                alt={profile.salesOfficer.name}
                className="h-12 w-12 rounded-2xl object-cover border-2 border-amber-400"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-bold text-sm text-slate-900">{profile.salesOfficer.name}</p>
                <p className="text-xs text-slate-500">{profile.salesOfficer.phone}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KYC Document Vault */}
      <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">KYC Document Vault</h2>
            <p className="text-xs text-slate-500">Official tax, business license and store compliance certificates</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'GST Registration Certificate', status: profile.kycDocuments.gstCertificate, doc: 'GST Certificate' },
            { title: 'Trade License / Shop Establishment', status: profile.kycDocuments.tradeLicense, doc: 'Trade License' },
            { title: 'PAN Card (Firm / Proprietor)', status: profile.kycDocuments.panCard, doc: 'PAN Card' },
            { title: 'Store Front Elevation Photo', status: profile.kycDocuments.storePhoto, doc: 'Store Photo' }
          ].map((item, idx) => (
            <div key={idx} className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-3 flex flex-col justify-between">
              <div>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  {item.status}
                </span>
                <h4 className="font-extrabold text-xs text-slate-900 mt-2">{item.title}</h4>
              </div>

              <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 shadow-2xs">
                <Upload className="h-3.5 w-3.5 text-blue-700" />
                Re-upload {item.doc}
                <input
                  type="file"
                  className="hidden"
                  onChange={() => handleUploadDoc(item.doc)}
                />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* About & Corporate Support Section */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#002244] to-[#003366] p-6 text-white shadow-xl border border-blue-900/60">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <BirlaWhiteLogo variant="stacked" theme="dark" size="lg" className="mb-2" />
            <p className="text-xs text-blue-200 max-w-md mt-2 leading-relaxed">
              Birla White is the premier white cement brand of Grasim Industries Ltd., a flagship company of the USD 65 Billion Aditya Birla Group. Serving over 100,000 retail partners across India with unmatched surface levelling and protective coating solutions.
            </p>
          </div>

          <div className="w-full md:w-auto bg-blue-950/60 p-5 rounded-2xl border border-blue-800/80 space-y-3">
            <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">Retailer Support Helpline</h4>
            <div className="space-y-1.5 text-xs">
              <p className="flex items-center gap-2 font-bold text-white">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                Toll-Free: 1800-11-1717 (9 AM - 8 PM)
              </p>
              <p className="flex items-center gap-2 text-blue-200">
                <Building2 className="h-4 w-4 text-amber-400 shrink-0" />
                Email: customercare@adityabirla.com
              </p>
              <p className="flex items-center gap-2 text-blue-200">
                <Globe className="h-4 w-4 text-blue-400 shrink-0" />
                Portal: www.birlawhite.com/retailers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
