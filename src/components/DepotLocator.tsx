import React, { useState } from 'react';
import { MapPin, Phone, Navigation, Search, CheckCircle2, Building2 } from 'lucide-react';
import { nearbyDepotsList } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const DepotLocator: React.FC = () => {
  const { addToast, t } = useApp();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredDepots = nearbyDepotsList.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase">
            REGIONAL DEPOT NETWORK
          </span>
          <h1 className="text-2xl font-black text-white sm:text-3xl tracking-tight mt-1">
            Depot & C&F Agent Locator
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Locate nearby Birla White Mother Depots, stock points, and contact depot managers directly
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by city, code or area..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-800 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Depots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredDepots.map((dep, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-3xl bg-white p-5 shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all space-y-4"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-blue-800">
                  {dep.code}
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                  {dep.distance} away
                </span>
              </div>

              <h3 className="font-extrabold text-slate-900 text-sm mt-3 leading-snug">{dep.name}</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{dep.address}</p>

              <div className="mt-3 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-700 space-y-1">
                <p><strong>Depot Incharge:</strong> {dep.manager}</p>
                <p className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> {dep.stockStatus}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <a
                href={`tel:${dep.phone}`}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-600" /> Call Depot
              </a>

              <button
                onClick={() => addToast('Google Maps Route', `Opening directions to ${dep.name}...`, 'info')}
                className="flex items-center gap-1.5 rounded-xl bg-blue-900 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800"
              >
                <Navigation className="h-3.5 w-3.5 text-amber-300" /> Directions
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
