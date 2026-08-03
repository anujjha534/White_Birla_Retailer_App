import React, { useState, useEffect } from 'react';
import { MapPin, X, Compass, Check, AlertTriangle, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LocationData } from '../types';

export const LocationModal: React.FC = () => {
  const { isLocationModalOpen, closeLocationModal, onLocationAcquiredCallback, profile, addToast } = useApp();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number; accuracy: number } | null>(null);
  const [address, setAddress] = useState<string>('');

  useEffect(() => {
    if (!isLocationModalOpen) {
      setCoords(null);
      setError(null);
      setAddress('');
      return;
    }

    fetchLocation();
  }, [isLocationModalOpen]);

  const fetchLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      fallbackLocation();
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const accuracy = Math.round(pos.coords.accuracy || 12);
        setCoords({ lat, lng, accuracy });
        setAddress(`${profile.firmName}, ${profile.address}, ${profile.city}`);
        setLoading(false);
      },
      (err) => {
        console.warn('Geolocation error:', err.message);
        setError('Location permission denied or timeout. Using store registered GPS pin.');
        fallbackLocation();
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  const fallbackLocation = () => {
    const lat = profile.lat || 28.6448;
    const lng = profile.lng || 77.1232;
    setCoords({ lat, lng, accuracy: 15 });
    setAddress(`${profile.firmName}, ${profile.address}, ${profile.city} - ${profile.pincode}`);
  };

  const confirmLocation = () => {
    if (coords && onLocationAcquiredCallback) {
      const locData: LocationData = {
        latitude: coords.lat,
        longitude: coords.lng,
        accuracy: coords.accuracy,
        addressText: address || profile.address,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onLocationAcquiredCallback(locData);
      addToast('Location Attached', `GPS Coordinates (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}) recorded.`, 'success');
      closeLocationModal();
    }
  };

  if (!isLocationModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">GPS Location Verification</h3>
              <p className="text-xs text-slate-500">Record site coordinates for complaint or order</p>
            </div>
          </div>
          <button
            onClick={closeLocationModal}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Compass className="mb-3 h-10 w-10 animate-spin text-blue-600" />
              <p className="font-semibold text-slate-800">Acquiring High-Precision GPS Fix...</p>
              <p className="text-xs text-slate-500 mt-1">Please ensure location permissions are allowed</p>
            </div>
          ) : (
            <div className="space-y-4">
              {error && (
                <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 border border-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                  <div>
                    <p className="font-semibold">{error}</p>
                    <p className="text-amber-700 mt-0.5">Using verified store registration coordinates.</p>
                  </div>
                </div>
              )}

              {/* Coordinates Preview Box */}
              {coords && (
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">GPS Signal Status</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Accurate to ±{coords.accuracy}m
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                    <div className="rounded-lg bg-white p-2.5 shadow-sm border border-slate-100">
                      <p className="text-[10px] text-slate-400 uppercase font-medium">Latitude</p>
                      <p className="font-mono text-sm font-bold text-slate-800">{coords.lat.toFixed(6)}° N</p>
                    </div>
                    <div className="rounded-lg bg-white p-2.5 shadow-sm border border-slate-100">
                      <p className="text-[10px] text-slate-400 uppercase font-medium">Longitude</p>
                      <p className="font-mono text-sm font-bold text-slate-800">{coords.lng.toFixed(6)}° E</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <p className="text-[11px] font-medium text-slate-500">Address Location:</p>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                      rows={2}
                    />
                  </div>
                </div>
              )}

              {/* Map Illustration preview */}
              <div className="relative h-32 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#003366_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg animate-bounce">
                    <Navigation className="h-5 w-5" />
                  </div>
                  <span className="mt-1 font-mono text-[10px] font-bold text-slate-700 bg-white/90 px-2 py-0.5 rounded shadow-xs">
                    Birla White GPS Pin
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3">
          <button
            onClick={fetchLocation}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900"
          >
            <Compass className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Recalibrate GPS
          </button>

          <button
            onClick={confirmLocation}
            disabled={loading || !coords}
            className="flex items-center gap-2 rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-800 disabled:opacity-50 transition-all"
          >
            <Check className="h-4 w-4" />
            Attach Location
          </button>
        </div>
      </div>
    </div>
  );
};
