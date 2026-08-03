import React from 'react';
import { WifiOff, RefreshCw, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OfflineBanner: React.FC = () => {
  const { isOnline, toggleOnlineStatus, queuedSyncCount, t } = useApp();

  if (isOnline) return null;

  return (
    <div className="bg-amber-500 text-amber-950 px-4 py-2 text-xs font-semibold flex items-center justify-between shadow-md border-b border-amber-600 animate-fade-in">
      <div className="flex items-center gap-2">
        <WifiOff className="h-4 w-4 shrink-0 animate-pulse" />
        <span>
          {t.offlineModeNotice} {queuedSyncCount > 0 ? `(${queuedSyncCount})` : ''}
        </span>
      </div>
      <button
        onClick={toggleOnlineStatus}
        className="flex items-center gap-1.5 rounded-lg bg-amber-900 px-3 py-1 text-xs text-white hover:bg-amber-800 transition-colors shadow-xs cursor-pointer shrink-0"
      >
        <Zap className="h-3.5 w-3.5 text-amber-300" />
        <span>{t.online}</span>
      </button>
    </div>
  );
};
