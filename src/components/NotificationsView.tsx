import React from 'react';
import { Bell, ArrowLeft, Check, Truck, Sparkles, AlertCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotificationsView: React.FC = () => {
  const { notifications, markNotificationRead, setActiveTab, addToast } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'order': return <Truck className="h-4 w-4 text-blue-600" />;
      case 'points': return <Sparkles className="h-4 w-4 text-amber-500" />;
      case 'scheme': return <Bell className="h-4 w-4 text-emerald-600" />;
      default: return <AlertCircle className="h-4 w-4 text-rose-600" />;
    }
  };

  return (
    <div className="space-y-4 pb-6 animate-fade-in w-full max-w-full">
      {/* Header Bar */}
      <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl shadow-xs border border-slate-200">
        <button
          onClick={() => setActiveTab('more')}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          title="Back to More"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-black text-slate-900">Notifications & Alerts</h2>
          <p className="text-[11px] text-slate-500">Live order status, points credits & scheme updates</p>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 divide-y divide-slate-100 overflow-hidden">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No notifications available right now.
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                markNotificationRead(n.id);
                if (n.actionTab) setActiveTab(n.actionTab);
              }}
              className={`p-3.5 transition-colors cursor-pointer flex gap-3 ${
                n.isRead ? 'bg-white hover:bg-slate-50' : 'bg-blue-50/50 hover:bg-blue-50'
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 border border-slate-200 mt-0.5">
                {getIcon(n.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className={`text-xs ${n.isRead ? 'font-bold text-slate-800' : 'font-black text-slate-900'}`}>
                    {n.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 shrink-0 font-mono">
                    <Clock className="h-3 w-3" /> {n.timestamp}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
