import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  Clock,
  RefreshCw,
  FileText
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DealerDistributor, MappingStatus } from '../types';
import { availableDistributors } from '../data/mockData';
import { BirlaWhiteLogo } from './BirlaWhiteLogo';

interface DealerMappingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DealerMappingModal: React.FC<DealerMappingModalProps> = ({ isOpen, onClose }) => {
  const { profile, updateProfile, addToast, t } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [partnerCodeInput, setPartnerCodeInput] = useState('');
  const [selectedPartner, setSelectedPartner] = useState<DealerDistributor | null>(
    profile.mappedDistributor || availableDistributors[0]
  );
  const [requestRemarks, setRequestRemarks] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const currentDistributor = profile.mappedDistributor;
  const currentStatus: MappingStatus = currentDistributor?.mappingStatus || 'Not Mapped';

  const filteredPartners = availableDistributors.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.partnerCode.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.territory.toLowerCase().includes(q)
    );
  });

  const handlePartnerCodeSearch = () => {
    const found = availableDistributors.find(
      (d) => d.partnerCode.toUpperCase() === partnerCodeInput.trim().toUpperCase()
    );
    if (found) {
      setSelectedPartner(found);
      addToast('Partner Found', `Found ${found.name} (${found.partnerCode})`, 'success');
    } else {
      addToast('Partner Not Found', 'No distributor found matching this code. Try searching by city or name.', 'error');
    }
  };

  const handleSendMappingRequest = (isChangeRequest = false) => {
    if (!selectedPartner) {
      addToast('Select Partner', 'Please select a dealer or distributor to request mapping.', 'warning');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newStatus: MappingStatus = isChangeRequest ? 'Mapping Change Requested' : 'Mapping Requested';
      
      const updatedDistributor: DealerDistributor = {
        ...selectedPartner,
        mappingStatus: newStatus,
        mappingRequestedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        remarks: requestRemarks || 'Mapping request submitted by retailer via Digital Platform.'
      };

      updateProfile({
        mappedDistributor: updatedDistributor
      });

      setIsSubmitting(false);
      addToast(
        'Request Submitted',
        `Dealer mapping request for ${selectedPartner.name} submitted for Sales Officer review.`,
        'success'
      );
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-4 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#002244] via-[#003366] to-[#0080FF] p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BirlaWhiteLogo variant="icon" size="sm" />
            <div>
              <h2 className="text-lg font-black tracking-tight text-white">Dealer / Distributor Mapping</h2>
              <p className="text-xs text-blue-100">Connect with an authorized Birla White wholesale partner</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Current Status Box */}
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Mapping Status</span>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black uppercase ${
                currentStatus === 'Mapped' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                currentStatus === 'Mapping Requested' || currentStatus === 'Under Review' || currentStatus === 'Mapping Change Requested' ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse' :
                currentStatus === 'Rejected' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                'bg-slate-200 text-slate-700'
              }`}>
                {currentStatus === 'Mapped' && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                {currentStatus !== 'Mapped' && <Clock className="h-3.5 w-3.5" />}
                {currentStatus}
              </span>
            </div>

            {currentDistributor ? (
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-black text-slate-900">{currentDistributor.name}</h3>
                    <p className="text-xs font-mono text-blue-600 font-bold">Partner Code: {currentDistributor.partnerCode}</p>
                  </div>
                  <span className="rounded bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-800">
                    {currentDistributor.territory}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1 border-t border-slate-100">
                  <p className="flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    Contact: <strong className="text-slate-800">{currentDistributor.contactPerson}</strong>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    Mobile: <strong className="text-slate-800">{currentDistributor.mobileNumber}</strong>
                  </p>
                  <p className="flex items-center gap-1.5 sm:col-span-2">
                    <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    Address: {currentDistributor.address}, {currentDistributor.city}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">No Dealer or Distributor Mapped</p>
                  <p className="text-amber-800 mt-0.5">
                    Order placement is disabled until your account is mapped to an authorized Birla White distributor. Select or search for a partner below to submit a mapping request.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Partner Search & Code Lookup */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider">
              Search & Select Distributor Partner
            </h3>

            {/* Direct Code Search */}
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Enter Dealer/Distributor Code (e.g. DIST-DEL-8820)" 
                value={partnerCodeInput}
                onChange={(e) => setPartnerCodeInput(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-mono font-medium uppercase text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
              <button
                onClick={handlePartnerCodeSearch}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
              >
                Find Code
              </button>
            </div>

            {/* Name/City Filter */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Filter by distributor name, territory, or city..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
              />
            </div>

            {/* Suggested Partners Cards */}
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {filteredPartners.map((partner) => {
                const isSelected = selectedPartner?.id === partner.id;
                return (
                  <div
                    key={partner.id}
                    onClick={() => setSelectedPartner(partner)}
                    className={`cursor-pointer rounded-2xl p-3.5 border transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 shadow-sm ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-black text-slate-900">{partner.name}</p>
                          {isSelected && <span className="rounded bg-blue-600 px-2 py-0.2 text-[9px] font-bold text-white">SELECTED</span>}
                        </div>
                        <p className="text-[11px] font-mono text-blue-700 font-bold mt-0.5">Code: {partner.partnerCode}</p>
                      </div>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {partner.city}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-slate-400" />
                      {partner.territory} • Contact: {partner.contactPerson} ({partner.mobileNumber})
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Remarks input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Mapping Request Remarks (Optional)</label>
            <textarea
              rows={2}
              placeholder="e.g., Regularly purchasing white cement from this shop; requesting formal mapping on Birla White app."
              value={requestRemarks}
              onChange={(e) => setRequestRemarks(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
            />
          </div>

          {/* Prototype Validation Note Box */}
          <div className="rounded-xl bg-blue-50/80 p-3.5 border border-blue-200/80 text-[11px] text-blue-900 leading-relaxed space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-blue-950 uppercase text-[10px] tracking-wider">
              <FileText className="h-3.5 w-3.5 text-blue-600 shrink-0" />
              Process Validation Note
            </div>
            <p className="text-blue-900/90 italic">
              "The retailer registration, approval, dealer or distributor mapping, order-routing and fulfilment processes shown in this demonstration are based on the current understanding of Birla White’s requirements. Final mapping rules, approval workflows, pricing visibility, dealer or distributor responsibilities and order-fulfilment processes require validation."
            </p>
          </div>

          {/* Submit Action */}
          <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
            <button
              onClick={onClose}
              className="w-1/3 rounded-2xl bg-slate-100 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => handleSendMappingRequest(currentStatus === 'Mapped')}
              disabled={isSubmitting || !selectedPartner}
              className="w-2/3 flex items-center justify-center gap-2 rounded-2xl bg-[#0080FF] py-3 text-xs font-black text-white shadow-lg hover:bg-blue-600 disabled:opacity-50 transition-all"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Submitting Request...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  {currentStatus === 'Mapped' ? 'Request Mapping Change' : 'Submit Mapping Request'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
