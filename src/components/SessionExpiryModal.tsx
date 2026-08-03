import React from 'react';
import { ShieldAlert, KeyRound, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BirlaWhiteLogo } from './BirlaWhiteLogo';

export const SessionExpiryModal: React.FC = () => {
  const { isSessionExpired, reAuthenticate, profile } = useApp();

  if (!isSessionExpired) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 text-center">
        <div className="mb-4 flex justify-center">
          <BirlaWhiteLogo variant="stacked" theme="light" size="lg" />
        </div>

        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
          <ShieldAlert className="h-6 w-6" />
        </div>

        <h3 className="text-lg font-bold text-slate-900">Session Expired</h3>
        <p className="mt-1 text-xs text-slate-500">
          For secure banking & order transactions, session for <strong className="text-slate-800">{profile.retailerCode}</strong> has timed out.
        </p>

        <div className="mt-4 rounded-2xl bg-slate-50 p-3.5 text-left border border-slate-200">
          <p className="text-[10px] text-slate-400 uppercase font-bold">Store Account</p>
          <p className="text-xs font-black text-slate-900">{profile.firmName}</p>
          <p className="text-[11px] text-slate-600 mt-0.5">GSTIN: {profile.gstin}</p>
        </div>

        <button
          onClick={reAuthenticate}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-900 py-3 text-xs font-black text-amber-300 shadow-xl hover:bg-blue-800 transition-all"
        >
          <KeyRound className="h-4 w-4" />
          Re-Authenticate & Continue
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
