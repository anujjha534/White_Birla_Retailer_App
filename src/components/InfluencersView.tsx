import React, { useState } from 'react';
import { Users, ArrowLeft, UserPlus, Phone, CheckCircle2, Search, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const InfluencersView: React.FC = () => {
  const { setActiveTab, addToast } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [type, setType] = useState<'Painter' | 'Mason' | 'Contractor'>('Painter');

  const influencers = [
    { id: 'INF-1021', name: 'Ramesh Kumar', type: 'Master Painter', mobile: '98201 12345', status: 'Active', scannedBags: 142 },
    { id: 'INF-1022', name: 'Suresh Vishwakarma', type: 'Mason Specialist', mobile: '98334 56789', status: 'Active', scannedBags: 98 },
    { id: 'INF-1023', name: 'Dinesh Contractor', type: 'Contractor', mobile: '99876 54321', status: 'Pending Verification', scannedBags: 24 }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) {
      addToast('Please enter painter name and mobile number', 'error');
      return;
    }
    addToast(`Painter ${name} enrolled successfully! +200 Bonus Points Credited.`, 'success');
    setName('');
    setMobile('');
    setShowForm(false);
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
          <h2 className="text-sm font-black text-slate-900 truncate">Painter & Mason Enrolment</h2>
          <p className="text-[11px] text-slate-500 truncate">Register local applicators & earn referral bonuses</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-blue-700 transition-all flex items-center gap-1 cursor-pointer shrink-0"
        >
          <UserPlus className="h-4 w-4" />
          <span>{showForm ? 'Close' : 'Enrol New'}</span>
        </button>
      </div>

      {/* Enrolment Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl border border-blue-200 shadow-md space-y-3">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Enrol Applicator / Contractor</h3>
          
          <div>
            <label className="text-[11px] font-bold text-slate-700">Full Name</label>
            <input
              type="text"
              placeholder="e.g. Rajesh Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700">Mobile Number</label>
            <input
              type="tel"
              placeholder="10-digit mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700">Category</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none bg-white"
            >
              <option value="Painter">Painter / Putty Applicator</option>
              <option value="Mason">Mason / Plasterer</option>
              <option value="Contractor">Painting Contractor</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-black text-xs py-3 rounded-xl hover:bg-blue-700 transition-all cursor-pointer shadow-sm"
          >
            Submit Enrolment (+200 PTS)
          </button>
        </form>
      )}

      {/* Enrolled Applicators List */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="p-3.5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-slate-900">Mapped Applicators ({influencers.length})</h3>
          <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
            Active Referral Network
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {influencers.map((inf) => (
            <div key={inf.id} className="p-3.5 flex items-center justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{inf.name}</h4>
                  <span className="text-[10px] bg-slate-100 text-slate-700 font-semibold px-1.5 py-0.2 rounded-md">
                    {inf.type}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                  <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {inf.mobile}</span>
                  <span>•</span>
                  <span className="font-mono text-blue-600 font-bold">{inf.scannedBags} Bags Scanned</span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>{inf.status}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
