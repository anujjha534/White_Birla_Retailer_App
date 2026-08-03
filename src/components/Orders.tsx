import React, { useState } from 'react';
import { 
  Truck, 
  Package, 
  MapPin, 
  Phone, 
  FileText, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  Download,
  X,
  Navigation,
  ShieldCheck,
  Search
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order, OrderStatus } from '../types';

export const Orders: React.FC = () => {
  const { orders, reorder, addToast, selectedTrackingOrder, setSelectedTrackingOrder, t } = useApp();
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const statuses = ['All', 'Dispatched', 'Delivered', 'Placed', 'Confirmed'];

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = selectedStatusFilter === 'All' || o.status === selectedStatusFilter;
    const matchesSearch = 
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.items.some((i) => i.productName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const downloadInvoice = (orderNum: string) => {
    addToast('Tax Invoice Generated', `Downloaded official e-Invoice PDF for ${orderNum}`, 'success');
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Page Header */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase">
              DEPOT DISPATCH TRACKING
            </span>
            <span className="text-xs text-slate-400 font-mono">Live GPS Telematics</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl tracking-tight mt-1">
            Stock Orders & Invoices
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Monitor truck dispatches, download e-Way bills, and re-order stock in 1-click
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => downloadInvoice('BW-ALL-STATEMENT')}
            className="flex items-center gap-2 rounded-2xl bg-blue-900/80 px-4 py-2.5 text-xs font-bold text-amber-300 hover:bg-blue-800 border border-blue-700/60 transition-all"
          >
            <Download className="h-4 w-4" />
            Download Ledger Statement
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatusFilter(st)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                selectedStatusFilter === st
                  ? 'bg-blue-900 text-amber-300 shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search order no. or item..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center border border-slate-200">
            <Truck className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <h3 className="font-bold text-slate-800">No Orders Found</h3>
            <p className="text-xs text-slate-500 mt-1">Try clearing your filters or create a new stock order</p>
          </div>
        ) : (
          filteredOrders.map((ord) => (
            <div
              key={ord.id}
              className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200 hover:border-blue-300 transition-all space-y-4"
            >
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#0080FF]">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-black text-slate-900">{ord.orderNumber}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${
                        ord.status === 'Dispatched' ? 'bg-amber-100 text-amber-800' :
                        ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {ord.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">Order Date: {ord.date}</p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-mono text-base font-black text-[#0080FF]">₹{ord.totalAmount.toLocaleString()}</p>
                  <p className="text-[11px] font-bold text-amber-600">+{ord.totalPointsEarned} Loyalty Points</p>
                </div>
              </div>

              {/* Mapped Distributor Routing Card */}
              {ord.mappedDistributor && (
                <div className="rounded-xl bg-blue-50/80 p-3 border border-blue-100 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-blue-900 tracking-wider">
                      Fulfilled via Mapped Distributor
                    </span>
                    <p className="font-bold text-slate-900">{ord.mappedDistributor.name}</p>
                  </div>
                  <div className="text-left sm:text-right font-mono text-[11px] text-blue-800 font-bold">
                    Partner Code: {ord.mappedDistributor.partnerCode}
                  </div>
                </div>
              )}

              {/* Items Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {ord.items.map((it) => (
                  <div key={it.skuCode} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <img
                      src={it.productImage}
                      alt={it.productName}
                      className="h-12 w-12 rounded-lg object-contain bg-white p-1 border border-slate-200 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-slate-900 leading-snug">{it.productName}</p>
                      <p className="text-[11px] text-slate-500">
                        {it.quantity} bags ({it.size}) @ ₹{it.dealerPrice}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions & Tracking trigger */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="font-semibold">Payment:</span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-800">
                    {ord.paymentMethod} ({ord.paymentStatus})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => downloadInvoice(ord.orderNumber)}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <FileText className="h-3.5 w-3.5 text-blue-600" />
                    Invoice PDF
                  </button>

                  <button
                    onClick={() => reorder(ord.id)}
                    className="flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800 hover:bg-blue-100"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Re-Order
                  </button>

                  <button
                    onClick={() => setSelectedTrackingOrder(ord)}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-900 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-800"
                  >
                    <Truck className="h-3.5 w-3.5 text-amber-300" />
                    Track GPS Progress
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Process Validation Note */}
      <div className="rounded-2xl bg-blue-50/80 p-4 border border-blue-200 text-xs text-blue-900 leading-relaxed space-y-1">
        <p className="font-extrabold text-blue-950 uppercase text-[10px] tracking-wider flex items-center gap-1.5">
          <FileText className="h-4 w-4 text-blue-600" />
          Process Validation Note
        </p>
        <p className="text-[11px] text-blue-900/90 italic">
          "The retailer registration, approval, dealer or distributor mapping, order-routing and fulfilment processes shown in this demonstration are based on the current understanding of Birla White’s requirements. Final mapping rules, approval workflows, pricing visibility, dealer or distributor responsibilities and order-fulfilment processes require validation."
        </p>
      </div>

      {/* Interactive Order Live GPS Tracking Modal Drawer */}
      {selectedTrackingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 font-black">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Order Live Tracking</h3>
                  <p className="text-xs text-slate-500 font-mono">{selectedTrackingOrder.orderNumber}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTrackingOrder(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Truck & Driver Telematics Box */}
            <div className="mt-4 rounded-2xl bg-slate-900 p-4 text-white shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase">Transporter Partner</span>
                  <p className="font-bold text-sm text-white">{selectedTrackingOrder.transporterName || 'Birla White Direct Fleet'}</p>
                </div>
                {selectedTrackingOrder.truckNumber && (
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-blue-300 uppercase">Vehicle No.</span>
                    <p className="font-mono text-sm font-black text-amber-300">{selectedTrackingOrder.truckNumber}</p>
                  </div>
                )}
              </div>

              {selectedTrackingOrder.driverPhone && (
                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                  <span className="text-slate-400">Truck Driver Phone:</span>
                  <a
                    href={`tel:${selectedTrackingOrder.driverPhone}`}
                    className="flex items-center gap-1 font-bold text-emerald-400 hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" /> {selectedTrackingOrder.driverPhone}
                  </a>
                </div>
              )}
            </div>

            {/* Step-by-step Timeline */}
            <div className="mt-6 space-y-4">
              <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">Dispatch Progress Milestones</h4>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {selectedTrackingOrder.trackingHistory.map((step, idx) => (
                  <div key={idx} className="relative flex items-start gap-3">
                    <div className={`absolute -left-6 top-0.5 flex h-5 w-5 items-center justify-center rounded-full text-xs text-white ${
                      step.completed ? 'bg-emerald-600 ring-4 ring-emerald-100' : 'bg-slate-300'
                    }`}>
                      {step.completed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3 w-3" />}
                    </div>

                    <div>
                      <h5 className={`text-xs font-bold ${step.completed ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.status}
                      </h5>
                      <p className="text-[11px] text-slate-500 mt-0.5">{step.location} • {step.timestamp}</p>
                      {step.notes && <p className="text-[10px] text-slate-400 italic mt-0.5">{step.notes}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => downloadInvoice(selectedTrackingOrder.orderNumber)}
                className="flex items-center gap-2 text-xs font-bold text-blue-800 hover:underline"
              >
                <Download className="h-4 w-4" /> e-Way Bill PDF
              </button>

              <button
                onClick={() => setSelectedTrackingOrder(null)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                Close Tracking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
