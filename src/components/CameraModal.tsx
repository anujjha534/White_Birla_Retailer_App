import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, RefreshCw, Upload, Check, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CameraPhoto } from '../types';

export const CameraModal: React.FC = () => {
  const { isCameraOpen, closeCamera, onPhotoCapturedCallback, addToast } = useApp();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedDataUrl, setCapturedDataUrl] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  useEffect(() => {
    if (!isCameraOpen) {
      stopStream();
      setCapturedDataUrl(null);
      setCameraError(null);
      return;
    }

    startCamera();

    return () => {
      stopStream();
    };
  }, [isCameraOpen, facingMode]);

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API not available on this device');
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.warn('Camera access error:', err);
      setCameraError('Camera access unavailable or permission denied. You can select a photo file instead.');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCapturedDataUrl(dataUrl);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCapturedDataUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleFacingMode = () => {
    stopStream();
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  const confirmPhoto = () => {
    if (capturedDataUrl && onPhotoCapturedCallback) {
      const photoObj: CameraPhoto = {
        id: `photo-${Date.now()}`,
        dataUrl: capturedDataUrl,
        capturedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        fileName: `complaint_photo_${Date.now().toString().slice(-4)}.jpg`
      };
      onPhotoCapturedCallback(photoObj);
      addToast('Photo Attached', 'Document / damage photo attached to request.', 'success');
      closeCamera();
    }
  };

  if (!isCameraOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/30 text-blue-400">
              <Camera className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Capture Proof / Photograph</h3>
              <p className="text-xs text-slate-400">Take a photo of damaged bag, batch code or invoice</p>
            </div>
          </div>
          <button
            onClick={closeCamera}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Camera Stage */}
        <div className="relative flex min-h-[320px] items-center justify-center bg-black">
          {capturedDataUrl ? (
            <div className="relative h-full w-full">
              <img
                src={capturedDataUrl}
                alt="Captured Proof"
                className="max-h-[380px] w-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 rounded-md bg-emerald-500/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                Photo Captured Ready
              </div>
            </div>
          ) : cameraError ? (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <AlertCircle className="mb-3 h-12 w-12 text-amber-400" />
              <p className="mb-2 text-sm text-slate-300">{cameraError}</p>
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg hover:bg-blue-500 transition-all">
                <Upload className="h-4 w-4" />
                Select Photo from Gallery
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          ) : (
            <div className="relative h-full w-full flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="max-h-[380px] w-full object-cover"
              />
              {/* Overlay target frame */}
              <div className="pointer-events-none absolute inset-8 border-2 border-dashed border-amber-400/70 rounded-xl flex items-center justify-center">
                <span className="bg-black/60 px-3 py-1 text-xs font-medium text-amber-300 rounded-full backdrop-blur-sm">
                  Align Bag / Batch Code inside box
                </span>
              </div>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-900/90 p-4">
          {capturedDataUrl ? (
            <>
              <button
                onClick={() => setCapturedDataUrl(null)}
                className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                Retake
              </button>
              <button
                onClick={confirmPhoto}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-emerald-500 transition-all"
              >
                <Check className="h-4 w-4" />
                Attach Photo
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800">
                  <Upload className="h-4 w-4 text-blue-400" />
                  Gallery
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                {stream && (
                  <button
                    onClick={toggleFacingMode}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800"
                    title="Switch Camera"
                  >
                    <RefreshCw className="h-4 w-4 text-amber-400" />
                    Flip
                  </button>
                )}
              </div>

              {!cameraError && (
                <button
                  onClick={capturePhoto}
                  className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xl hover:bg-blue-500 active:scale-95 transition-all"
                >
                  <Camera className="h-5 w-5" />
                  Snap Photo
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
