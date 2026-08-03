import React from 'react';
import { LogOut, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SignOutModal: React.FC = () => {
  const { isSignOutModalOpen, setIsSignOutModalOpen, confirmSignOut } = useApp();

  if (!isSignOutModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 animate-scale-up space-y-5 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-100">
          <LogOut className="h-7 w-7" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-black text-slate-900">Sign Out</h3>
          <p className="text-sm font-medium text-slate-600 leading-relaxed">
            Are you sure you want to sign out?
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => setIsSignOutModalOpen(false)}
            className="flex-1 rounded-2xl bg-slate-100 py-3 text-xs font-extrabold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={confirmSignOut}
            className="flex-1 rounded-2xl bg-rose-600 py-3 text-xs font-extrabold text-white hover:bg-rose-700 shadow-md transition-all cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};
