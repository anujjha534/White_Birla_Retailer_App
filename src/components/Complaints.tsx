import React, { useState } from 'react';
import { 
  AlertCircle, 
  Camera, 
  MapPin, 
  Upload, 
  CheckCircle2, 
  Clock, 
  Plus, 
  X, 
  FileText, 
  ShieldAlert,
  UserCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ComplaintCategory, CameraPhoto, LocationData } from '../types';

export const Complaints: React.FC = () => {
  const { 
    complaints, 
    lodgeComplaint, 
    openCamera, 
    openLocationModal, 
    products, 
    profile, 
    addToast,
    t
  } = useApp();

  const [showNewForm, setShowNewForm] = useState<boolean>(false);

  // Form State
  const [category, setCategory] = useState<ComplaintCategory>('Transit Damage / Bag Rupture');
  const [productName, setProductName] = useState<string>(products[0]?.name || 'Birla White WallCare Putty');
  const [batchNumber, setBatchNumber] = useState<string>('BATCH-WCP-2026-08B');
  const [invoiceNumber, setInvoiceNumber] = useState<string>('INV-2026-8812');
  const [affectedQuantity, setAffectedQuantity] = useState<string>('10 Bags');
  const [description, setDescription] = useState<string>('');
  
  const [photos, setPhotos] = useState<CameraPhoto[]>([]);
  const [location, setLocation] = useState<LocationData | undefined>(undefined);

  const categories: ComplaintCategory[] = [
    'Transit Damage / Bag Rupture',
    'Product Quality Issue',
    'Shortage in Delivery',
    'Wrong Product Delivered',
    'Packaging Defect',
    'Billing / Invoice Dispute'
  ];

  const handleCaptureCamera = () => {
    openCamera((photo) => {
      setPhotos((prev) => [...prev, photo]);
    });
  };

  const handleGrabLocation = () => {
    openLocationModal((loc) => {
      setLocation(loc);
    });
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      addToast('Description Required', 'Please provide a brief description of the issue.', 'error');
      return;
    }

    lodgeComplaint({
      category,
      productName,
      batchNumber,
      invoiceNumber,
      affectedQuantity,
      description,
      photos,
      location
    });

    setShowNewForm(false);
    // Reset form
    setDescription('');
    setPhotos([]);
    setLocation(undefined);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-black text-rose-300 border border-rose-500/30 uppercase">
              QUALITY & LOGISTICS HELPDESK
            </span>
            <span className="text-xs text-slate-400 font-mono">Assigned Engineer: {profile.salesOfficer.name}</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl tracking-tight mt-1">
            Service Complaints & Proof Vault
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Report transit bag damage, batch clumping or quantity discrepancies with camera photos & GPS coordinates
          </p>
        </div>

        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-xs font-black text-slate-950 shadow-lg hover:bg-amber-300 transition-all self-start md:self-auto"
        >
          {showNewForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showNewForm ? 'Cancel Request' : 'Lodge New Complaint'}
        </button>
      </div>

      {/* New Complaint Form */}
      {showNewForm && (
        <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-xl border border-slate-200 space-y-4 animate-slide-down">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">File Quality / Logistics Complaint Ticket</h2>
            <span className="text-xs text-slate-400 font-mono">Retailer: {profile.retailerCode}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-extrabold uppercase text-slate-500">Issue Category:</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-800 focus:border-blue-600 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase text-slate-500">Product Name:</label>
              <select
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-800 focus:border-blue-600 focus:outline-none"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase text-slate-500">Batch Code (Stamped on Bag):</label>
              <input
                type="text"
                value={batchNumber}
                onChange={(e) => setBatchNumber(e.target.value)}
                placeholder="e.g. BATCH-WCP-2026-08B"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase text-slate-500">Depot Tax Invoice No:</label>
              <input
                type="text"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                placeholder="e.g. INV-2026-8812"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase text-slate-500">Affected Bags / Quantity:</label>
              <input
                type="text"
                value={affectedQuantity}
                onChange={(e) => setAffectedQuantity(e.target.value)}
                placeholder="e.g. 15 Bags (40kg each)"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase text-slate-500">Detailed Description:</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain damage, clumping or shortage details..."
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Photo & GPS Tools Bar */}
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-3">
            <h4 className="font-extrabold text-xs text-slate-900 uppercase">Attach Physical Proof & Location</h4>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCaptureCamera}
                className="flex items-center gap-2 rounded-xl bg-blue-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-800 shadow-sm transition-all"
              >
                <Camera className="h-4 w-4 text-amber-300" />
                Capture Photo with Camera
              </button>

              <button
                type="button"
                onClick={handleGrabLocation}
                className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100 shadow-xs transition-all"
              >
                <MapPin className="h-4 w-4 text-rose-500" />
                {location ? 'GPS Location Locked' : 'Acquire GPS Pin'}
              </button>
            </div>

            {/* GPS Summary pill */}
            {location && (
              <div className="rounded-xl bg-emerald-50 p-2.5 text-xs text-emerald-800 border border-emerald-200 flex items-center justify-between">
                <span>
                  <strong>GPS Pin Attached:</strong> {location.latitude.toFixed(4)}°N, {location.longitude.toFixed(4)}°E ({location.addressText})
                </span>
                <button type="button" onClick={() => setLocation(undefined)} className="text-emerald-900 hover:underline text-[10px]">Remove</button>
              </div>
            )}

            {/* Attached Photos Preview */}
            {photos.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {photos.map((ph) => (
                  <div key={ph.id} className="relative h-20 w-20 overflow-hidden rounded-xl border border-slate-300 shadow-xs">
                    <img src={ph.dataUrl} alt="Proof" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(ph.id)}
                      className="absolute top-1 right-1 rounded-full bg-slate-950/80 p-1 text-white hover:bg-rose-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-xs font-black text-slate-950 shadow-xl hover:bg-amber-300 transition-all"
            >
              <CheckCircle2 className="h-4 w-4" />
              Submit Ticket to Birla White Technical Team
            </button>
          </div>
        </form>
      )}

      {/* Complaints List */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 tracking-tight">Your Registered Service Tickets</h2>

        {complaints.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center border border-slate-200">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400 mb-2" />
            <p className="font-bold text-slate-800">No Open Complaints</p>
            <p className="text-xs text-slate-500 mt-1">All dispatches and stock quality in healthy status</p>
          </div>
        ) : (
          complaints.map((c) => (
            <div
              key={c.id}
              className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200 space-y-4 hover:border-blue-300 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-black text-slate-900">{c.ticketNumber}</span>
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-black text-blue-800">
                        {c.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">Filed on: {c.createdAt}</p>
                  </div>
                </div>

                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 self-start sm:self-auto">
                  Status: {c.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Product & Batch</span>
                  <p className="font-bold text-slate-800 mt-0.5">{c.productName}</p>
                  <p className="font-mono text-slate-500 text-[11px]">{c.batchNumber}</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Invoice & Affected Qty</span>
                  <p className="font-bold text-slate-800 mt-0.5">{c.invoiceNumber}</p>
                  <p className="text-slate-500 font-semibold text-[11px]">{c.affectedQuantity}</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Assigned Technical Engineer</span>
                  <p className="font-bold text-slate-800 mt-0.5">{c.assignedOfficer}</p>
                </div>
              </div>

              <p className="text-xs text-slate-700 bg-amber-50/50 p-3 rounded-xl border border-amber-100 leading-relaxed">
                <strong className="text-slate-900">Description:</strong> {c.description}
              </p>

              {/* Photos & Resolution */}
              {c.photos.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Attached Proof Photos:</span>
                  <div className="flex gap-2">
                    {c.photos.map((p, idx) => (
                      <img key={idx} src={p.dataUrl} alt="Proof" className="h-12 w-12 rounded-lg object-cover border border-slate-200" />
                    ))}
                  </div>
                </div>
              )}

              {c.resolutionNotes && (
                <div className="rounded-2xl bg-emerald-50 p-3 text-xs text-emerald-900 border border-emerald-200">
                  <strong className="font-bold text-emerald-950">Technical Resolution Update:</strong> {c.resolutionNotes}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
