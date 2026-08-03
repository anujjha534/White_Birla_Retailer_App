import React, { useState } from 'react';
import { 
  Building2, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  FileText, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  ArrowRight, 
  Search, 
  Clock, 
  RefreshCw,
  HelpCircle,
  FileCheck,
  Store,
  KeyRound,
  Check,
  Info,
  Trash2,
  Eye,
  Save,
  CheckSquare,
  Compass
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RetailerRegistrationApplication, RegistrationStatus, DealerDistributor } from '../types';
import { availableDistributors } from '../data/mockData';
import { BirlaWhiteLogo } from './BirlaWhiteLogo';

export const RetailerRegistrationView: React.FC<{ onBackToLogin?: () => void }> = ({ onBackToLogin }) => {
  const { setActiveTab, addToast, setIsRegisteringFromLogin } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [draftRefNo, setDraftRefNo] = useState<string>('');
  const [appStatus, setAppStatus] = useState<RegistrationStatus>('Draft');

  // Step 1: Mobile Verification State
  const [mobileForVerification, setMobileForVerification] = useState<string>('');
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [isOtpSent, setIsOtpSent] = useState<boolean>(false);
  const [isMobileVerified, setIsMobileVerified] = useState<boolean>(false);

  // Step 2: Basic Details State (All empty by default)
  const [firmName, setFirmName] = useState<string>('');
  const [ownerName, setOwnerName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [preferredLanguage, setPreferredLanguage] = useState<string>('English');
  const [businessType, setBusinessType] = useState<string>('');

  // Step 3: Address State
  const [addressLine1, setAddressLine1] = useState<string>('');
  const [addressLine2, setAddressLine2] = useState<string>('');
  const [landmark, setLandmark] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [district, setDistrict] = useState<string>('');
  const [state, setState] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  const [locationCaptured, setLocationCaptured] = useState<string>('');

  // Step 4: Statutory Info State
  const [gstin, setGstin] = useState<string>('');
  const [pan, setPan] = useState<string>('');
  const [regNo, setRegNo] = useState<string>('');
  const [retailerCategory, setRetailerCategory] = useState<string>('');
  const [yearsInBusiness, setYearsInBusiness] = useState<string>('');
  const [productCategories, setProductCategories] = useState<string[]>([]);

  // Step 5: Mapping State
  const [selectedDistributor, setSelectedDistributor] = useState<DealerDistributor | null>(null);
  const [manualDistributorCode, setManualDistributorCode] = useState<string>('');
  const [distributorSearch, setDistributorSearch] = useState<string>('');
  const [mappingRemarks, setMappingRemarks] = useState<string>('');

  // Step 6: Documents Upload State
  const [uploadedFiles, setUploadedFiles] = useState<{
    shopPhoto?: string;
    gstCertificate?: string;
    panCard?: string;
    addressProof?: string;
    tradeLicense?: string;
    otherDoc?: string;
  }>({});

  // Step 7: Review & Submission
  const [consentConfirmed, setConsentConfirmed] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Preview Document Modal
  const [previewDoc, setPreviewDoc] = useState<{ title: string; filename: string } | null>(null);

  // Validation Error Messages State
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Form Validation Handlers
  const validateStep1 = () => {
    const errs: { [key: string]: string } = {};
    const cleanMobile = mobileForVerification.replace(/\D/g, '');
    if (!cleanMobile || cleanMobile.length !== 10) {
      errs.mobile = 'Enter a valid 10-digit mobile number.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSendOtp = () => {
    if (!validateStep1()) {
      addToast('Validation Error', 'Enter a valid 10-digit mobile number.', 'warning');
      return;
    }
    setIsOtpSent(true);
    addToast('OTP Sent', `Security OTP 884201 sent to +91 ${mobileForVerification}`, 'info');
  };

  const handleVerifyOtp = () => {
    if (enteredOtp === '884201' || enteredOtp.length === 6) {
      setIsMobileVerified(true);
      addToast('Mobile Verified!', 'Mobile number verified successfully via OTP.', 'success');
      setCurrentStep(2);
    } else {
      addToast('Invalid OTP', 'Enter demo verification code 884201 to proceed.', 'error');
    }
  };

  const validateStep2 = () => {
    const errs: { [key: string]: string } = {};
    if (!firmName.trim()) errs.firmName = 'Retailer / Shop name is required';
    if (!ownerName.trim()) errs.ownerName = 'Owner / Contact person name is required';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!businessType.trim()) errs.businessType = 'Please select or enter business structure';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs: { [key: string]: string } = {};
    if (!addressLine1.trim()) errs.addressLine1 = 'Address line 1 is required';
    if (!city.trim()) errs.city = 'City / Town is required';
    if (!district.trim()) errs.district = 'District is required';
    if (!state.trim()) errs.state = 'State is required';
    if (!pincode.trim() || !/^\d{6}$/.test(pincode.trim())) {
      errs.pincode = 'Valid 6-digit postal code (pincode) is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep4 = () => {
    const errs: { [key: string]: string } = {};
    if (gstin.trim() && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i.test(gstin.trim())) {
      errs.gstin = 'GSTIN format is invalid (e.g. 07AAAAA0000A1Z5)';
    }
    if (pan.trim() && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i.test(pan.trim())) {
      errs.pan = 'PAN format is invalid (e.g. ABCDE1234F)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCaptureGpsLocation = () => {
    const mockLat = (26.9124 + (Math.random() - 0.5) * 0.1).toFixed(4);
    const mockLng = (75.7873 + (Math.random() - 0.5) * 0.1).toFixed(4);
    const gpsString = `${mockLat}° N, ${mockLng}° E (Captured via GPS - Validated)`;
    setLocationCaptured(gpsString);
    addToast('GPS Location Captured', `Coordinates: ${gpsString}`, 'success');
  };

  const handleFileUploadSim = (docType: keyof typeof uploadedFiles) => {
    const filename = `${String(docType)}_${firmName.replace(/\s+/g, '') || 'Retailer'}_${Math.floor(100 + Math.random() * 900)}.pdf`;
    setUploadedFiles(prev => ({ ...prev, [docType]: filename }));
    addToast('Document Attached', `${filename} attached successfully.`, 'success');
  };

  const handleRemoveFile = (docType: keyof typeof uploadedFiles) => {
    setUploadedFiles(prev => {
      const copy = { ...prev };
      delete copy[docType];
      return copy;
    });
    addToast('Document Removed', 'Attached file removed.', 'info');
  };

  const handleSaveAsDraft = () => {
    const ref = draftRefNo || `BW-REG-2026-DRAFT${Math.floor(1000 + Math.random() * 9000)}`;
    setDraftRefNo(ref);
    setAppStatus('Draft');
    addToast('Saved as Draft', `Registration application saved as Draft. Reference: ${ref}`, 'success');
  };

  const handleSubmitRegistration = () => {
    if (!consentConfirmed) {
      addToast('Consent Required', 'Please accept the consent checkbox before submitting.', 'warning');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const refNo = `BW-REG-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      setDraftRefNo(refNo);
      setAppStatus('Submitted');
      setIsSubmitting(false);
      setCurrentStep(8); // Move to Step 8: Application Status Page
      addToast('Application Submitted!', `Reference No: ${refNo}. Submitted for internal review.`, 'success');
    }, 1200);
  };

  const filteredDistributorsList = availableDistributors.filter(d => 
    d.name.toLowerCase().includes(distributorSearch.toLowerCase()) ||
    d.partnerCode.toLowerCase().includes(distributorSearch.toLowerCase()) ||
    d.city.toLowerCase().includes(distributorSearch.toLowerCase())
  );

  const stepsList = [
    '1. Mobile Verification',
    '2. Basic Details',
    '3. Address',
    '4. Statutory Details',
    '5. Partner Mapping',
    '6. Document Upload',
    '7. Review & Submit',
    '8. Application Status'
  ];

  const handleReturnToLogin = () => {
    setIsRegisteringFromLogin(false);
    if (onBackToLogin) onBackToLogin();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-fade-in text-slate-900 w-full">
      
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#002244] via-[#003366] to-[#0080FF] p-5 sm:p-6 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <BirlaWhiteLogo variant="stacked" size="lg" className="bg-white/10 p-2 rounded-2xl border border-white/20 shrink-0" />
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-amber-400 px-2 py-0.5 text-[9px] font-black text-slate-950 uppercase">
                NEW RETAILER REGISTRATION
              </span>
              <span className="text-xs text-blue-200">Aditya Birla Group</span>
            </div>
            <h1 className="text-xl font-black text-white sm:text-2xl tracking-tight mt-1">
              New Retailer Onboarding (DMS)
            </h1>
            <p className="text-xs text-blue-100 mt-0.5">
              Enter shop & business details to register as an authorized Birla White stockist
            </p>
          </div>
        </div>

        <button
          onClick={handleReturnToLogin}
          className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 border border-white/20 transition-all shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Login</span>
        </button>
      </div>

      {/* Information Ready Checklist */}
      <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200 space-y-2">
        <div className="flex items-center gap-2 text-amber-950 font-black text-xs uppercase tracking-wider">
          <Info className="h-4 w-4 text-amber-600 shrink-0" />
          <span>Keep the Following Information Ready</span>
        </div>
        <p className="text-[11px] text-amber-900 leading-relaxed">
          • Shop Name • Owner / Contact Name • Mobile Number • Business Address • GST & PAN Numbers • Shop Photo • Business Proof • Mapped Dealer Code
        </p>
        <p className="text-[10px] text-amber-800 italic font-semibold">
          Note: Mandatory documents and details will be verified during Area Sales Manager internal verification.
        </p>
      </div>

      {/* Process Stepper Navigation Bar */}
      <div className="rounded-2xl bg-white p-3.5 shadow-xs border border-slate-200 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[700px] px-1">
          {stepsList.map((stLabel, idx) => {
            const stepNum = idx + 1;
            const isCompleted = currentStep > stepNum;
            const isCurrent = currentStep === stepNum;

            return (
              <div key={stLabel} className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    if (isCompleted || currentStep === 8 || stepNum < currentStep) {
                      setCurrentStep(stepNum);
                    }
                  }}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-black transition-all ${
                    isCurrent
                      ? 'bg-[#0080FF] text-white shadow-md ring-4 ring-blue-100'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : stepNum}
                </button>
                <div className="flex flex-col">
                  <span className={`text-[10px] font-bold tracking-tight whitespace-nowrap ${
                    isCurrent ? 'text-blue-700 font-extrabold' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}>
                    {stLabel}
                  </span>
                </div>
                {idx < stepsList.length - 1 && (
                  <div className={`h-0.5 w-3 ${isCompleted ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Mobile Verification */}
      {currentStep === 1 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Step 1: Mobile Verification</h2>
              <p className="text-xs text-slate-500">Verify mobile number via OTP before beginning manual details entry</p>
            </div>
            <KeyRound className="h-6 w-6 text-[#0080FF]" />
          </div>

          <div className="max-w-md mx-auto space-y-4 py-2">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Mobile Number for Registration *</label>
              <div className="flex items-center rounded-2xl border border-slate-300 bg-slate-50 overflow-hidden focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                <span className="bg-slate-200 px-3 py-3 text-xs font-black text-slate-700 border-r border-slate-300">+91</span>
                <input
                  type="text"
                  maxLength={10}
                  placeholder="Enter 10-digit mobile number"
                  value={mobileForVerification}
                  onChange={(e) => {
                    setMobileForVerification(e.target.value.replace(/\D/g, ''));
                    if (errors.mobile) setErrors(prev => ({ ...prev, mobile: '' }));
                  }}
                  onBlur={() => {
                    if (mobileForVerification) {
                      validateStep1();
                    }
                  }}
                  className="w-full bg-transparent px-3 py-3 text-sm font-bold text-slate-900 focus:outline-none"
                />
              </div>
              {errors.mobile && <p className="text-xs text-rose-600 font-semibold">{errors.mobile}</p>}
            </div>

            {!isOtpSent ? (
              <button
                onClick={handleSendOtp}
                className="w-full rounded-2xl bg-[#0080FF] py-3.5 text-xs font-black text-white shadow-lg hover:bg-blue-600 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Phone className="h-4 w-4" />
                <span>Send Verification OTP</span>
              </button>
            ) : (
              <div className="space-y-3 pt-2">
                <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
                  <span className="text-[10px] font-bold text-blue-700 uppercase">OTP Sent To:</span>
                  <p className="text-sm font-black text-slate-900">+91 {mobileForVerification}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 text-center block">Enter 6-Digit Verification Code *</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="884201"
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value)}
                    className="w-48 mx-auto text-center font-mono text-xl tracking-widest font-black rounded-2xl border border-slate-300 p-3 text-slate-900 focus:border-blue-600 focus:outline-none block"
                  />
                  <p className="text-[11px] text-slate-500 text-center">
                    Demo Code: <code className="font-mono bg-slate-100 px-1 font-bold text-slate-800">884201</code>
                  </p>
                </div>

                <button
                  onClick={handleVerifyOtp}
                  className="w-full rounded-2xl bg-emerald-600 py-3.5 text-xs font-black text-white shadow-md hover:bg-emerald-700 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Verify OTP & Continue</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 2: Basic Details */}
      {currentStep === 2 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Step 2: Basic Details</h2>
              <p className="text-xs text-slate-500">Enter shop name, proprietor / contact person details, email, and business type</p>
            </div>
            <Store className="h-6 w-6 text-[#0080FF]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Retailer or Shop Name *</label>
              <input
                type="text"
                placeholder="e.g. Mahavir Paints & Hardware Store"
                value={firmName}
                onChange={(e) => {
                  setFirmName(e.target.value);
                  if (errors.firmName) setErrors(prev => ({ ...prev, firmName: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.firmName ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.firmName && <p className="text-xs text-rose-600 font-semibold">{errors.firmName}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Owner or Authorized Contact Person Name *</label>
              <input
                type="text"
                placeholder="e.g. Rajesh Kumar Sharma"
                value={ownerName}
                onChange={(e) => {
                  setOwnerName(e.target.value);
                  if (errors.ownerName) setErrors(prev => ({ ...prev, ownerName: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.ownerName ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.ownerName && <p className="text-xs text-rose-600 font-semibold">{errors.ownerName}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Email Address (Optional)</label>
              <input
                type="email"
                placeholder="e.g. owner@mahavirpaints.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.email ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.email && <p className="text-xs text-rose-600 font-semibold">{errors.email}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Preferred Language</label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi / हिन्दी</option>
                <option value="Marathi">Marathi / मराठी</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Business Type / Structure *</label>
              <select
                value={businessType}
                onChange={(e) => {
                  setBusinessType(e.target.value);
                  if (errors.businessType) setErrors(prev => ({ ...prev, businessType: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.businessType ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <option value="">-- Select Business Type --</option>
                <option value="Proprietorship Hardware & Paint Retailer">Proprietorship Hardware & Paint Retailer</option>
                <option value="Partnership Firm Building Materials">Partnership Firm Building Materials</option>
                <option value="Private Limited Cement & Putty Stockist">Private Limited Cement & Putty Stockist</option>
                <option value="Exclusive Paint & Putty Gallery">Exclusive Paint & Putty Gallery</option>
                <option value="General Hardware & Electricals">General Hardware & Electricals</option>
              </select>
              {errors.businessType && <p className="text-xs text-rose-600 font-semibold">{errors.businessType}</p>}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-100 gap-2">
            <button
              onClick={() => setCurrentStep(1)}
              className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAsDraft}
                className="flex items-center gap-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 px-4 py-3 text-xs font-bold text-amber-900 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-600" />
                <span>Save as Draft</span>
              </button>

              <button
                onClick={() => {
                  if (validateStep2()) setCurrentStep(3);
                }}
                className="flex items-center gap-2 rounded-2xl bg-[#0080FF] px-6 py-3 text-xs font-black text-white shadow-lg hover:bg-blue-600 cursor-pointer"
              >
                <span>Next: Business Address</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Business Address */}
      {currentStep === 3 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Step 3: Business Address</h2>
              <p className="text-xs text-slate-500">Shop address, landmark, city, district, state, pincode, and GPS location capture</p>
            </div>
            <MapPin className="h-6 w-6 text-[#0080FF]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Address Line 1 (Shop No. / Building / Street) *</label>
              <input
                type="text"
                placeholder="e.g. Shop No 12, Marble Market, Ring Road Corridor"
                value={addressLine1}
                onChange={(e) => {
                  setAddressLine1(e.target.value);
                  if (errors.addressLine1) setErrors(prev => ({ ...prev, addressLine1: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.addressLine1 ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.addressLine1 && <p className="text-xs text-rose-600 font-semibold">{errors.addressLine1}</p>}
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Address Line 2 (Area / Locality / Sector)</label>
              <input
                type="text"
                placeholder="e.g. Opposite Central Bus Depot"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Landmark</label>
              <input
                type="text"
                placeholder="e.g. Near Indian Oil Petrol Pump"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">City / Town *</label>
              <input
                type="text"
                placeholder="e.g. Jaipur"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (errors.city) setErrors(prev => ({ ...prev, city: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.city ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.city && <p className="text-xs text-rose-600 font-semibold">{errors.city}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">District *</label>
              <input
                type="text"
                placeholder="e.g. Jaipur Urban"
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  if (errors.district) setErrors(prev => ({ ...prev, district: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.district ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.district && <p className="text-xs text-rose-600 font-semibold">{errors.district}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">State *</label>
              <input
                type="text"
                placeholder="e.g. Rajasthan"
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  if (errors.state) setErrors(prev => ({ ...prev, state: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.state ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.state && <p className="text-xs text-rose-600 font-semibold">{errors.state}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Postal Code (Pincode) *</label>
              <input
                type="text"
                maxLength={6}
                placeholder="e.g. 302001"
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value.replace(/\D/g, ''));
                  if (errors.pincode) setErrors(prev => ({ ...prev, pincode: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-mono font-bold text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.pincode ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.pincode && <p className="text-xs text-rose-600 font-semibold">{errors.pincode}</p>}
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Location Capture (Subject to Validation)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  placeholder="Click Capture GPS Location button"
                  value={locationCaptured}
                  className="flex-1 rounded-2xl border border-slate-200 bg-slate-100 p-3 text-xs font-mono font-bold text-slate-700"
                />
                <button
                  type="button"
                  onClick={handleCaptureGpsLocation}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-3 rounded-2xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Compass className="h-4 w-4" />
                  <span>Capture GPS Location</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-100 gap-2">
            <button
              onClick={() => setCurrentStep(2)}
              className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAsDraft}
                className="flex items-center gap-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 px-4 py-3 text-xs font-bold text-amber-900 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-600" />
                <span>Save as Draft</span>
              </button>

              <button
                onClick={() => {
                  if (validateStep3()) setCurrentStep(4);
                }}
                className="flex items-center gap-2 rounded-2xl bg-[#0080FF] px-6 py-3 text-xs font-black text-white shadow-lg hover:bg-blue-600 cursor-pointer"
              >
                <span>Next: Statutory Details</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Business and Statutory Information */}
      {currentStep === 4 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Step 4: Business and Statutory Information</h2>
              <p className="text-xs text-slate-500">Enter GSTIN, PAN, trade license, category, years in business, and products handled</p>
            </div>
            <FileText className="h-6 w-6 text-[#0080FF]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">GST Number (where applicable)</label>
              <input
                type="text"
                placeholder="e.g. 08ABCDE1234F1Z5"
                value={gstin}
                onChange={(e) => {
                  setGstin(e.target.value.toUpperCase());
                  if (errors.gstin) setErrors(prev => ({ ...prev, gstin: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-mono font-bold uppercase text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.gstin ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.gstin && <p className="text-xs text-rose-600 font-semibold">{errors.gstin}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">PAN Number (where applicable)</label>
              <input
                type="text"
                placeholder="e.g. ABCDE1234F"
                value={pan}
                onChange={(e) => {
                  setPan(e.target.value.toUpperCase());
                  if (errors.pan) setErrors(prev => ({ ...prev, pan: '' }));
                }}
                className={`w-full rounded-2xl border p-3 text-xs font-mono font-bold uppercase text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none ${
                  errors.pan ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-slate-50'
                }`}
              />
              {errors.pan && <p className="text-xs text-rose-600 font-semibold">{errors.pan}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Business Registration / Trade License Number</label>
              <input
                type="text"
                placeholder="e.g. RJ-TRADE-2026-10293"
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Retailer Category</label>
              <select
                value={retailerCategory}
                onChange={(e) => setRetailerCategory(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              >
                <option value="">-- Select Retailer Category --</option>
                <option value="A Category Building Material Stockist">A Category Building Material Stockist</option>
                <option value="Exclusive Paint & Finishing Outlet">Exclusive Paint & Finishing Outlet</option>
                <option value="Cement & Masonry Supplier">Cement & Masonry Supplier</option>
                <option value="General Hardware & Sanitary Store">General Hardware & Sanitary Store</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Years in Business</label>
              <select
                value={yearsInBusiness}
                onChange={(e) => setYearsInBusiness(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              >
                <option value="">-- Select Experience --</option>
                <option value="New Store (< 1 Year)">New Store (&lt; 1 Year)</option>
                <option value="1 to 3 Years">1 to 3 Years</option>
                <option value="3 to 5 Years">3 to 5 Years</option>
                <option value="5+ Years Established">5+ Years Established</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Product Categories Handled</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                {['Wall Putty', 'Textures & Finishes', 'Primers & Paints', 'Tile Adhesives & Grouts', 'Waterproofing', 'White Cement'].map((cat) => {
                  const isChecked = productCategories.includes(cat);
                  return (
                    <label key={cat} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold cursor-pointer hover:bg-slate-100">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          if (e.target.checked) setProductCategories([...productCategories, cat]);
                          else setProductCategories(productCategories.filter(c => c !== cat));
                        }}
                        className="rounded border-slate-300 text-blue-600"
                      />
                      <span>{cat}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-100 gap-2">
            <button
              onClick={() => setCurrentStep(3)}
              className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAsDraft}
                className="flex items-center gap-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 px-4 py-3 text-xs font-bold text-amber-900 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-600" />
                <span>Save as Draft</span>
              </button>

              <button
                onClick={() => {
                  if (validateStep4()) setCurrentStep(5);
                }}
                className="flex items-center gap-2 rounded-2xl bg-[#0080FF] px-6 py-3 text-xs font-black text-white shadow-lg hover:bg-blue-600 cursor-pointer"
              >
                <span>Next: Dealer / Distributor Mapping</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: Dealer or Distributor Mapping */}
      {currentStep === 5 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Step 5: Dealer or Distributor Mapping</h2>
              <p className="text-xs text-slate-500">Search and select preferred distributor partner or enter distributor code for supply mapping</p>
            </div>
            <Building2 className="h-6 w-6 text-[#0080FF]" />
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Enter Dealer / Distributor Code Manually</label>
                <input
                  type="text"
                  placeholder="e.g. DIST-DEL-8820"
                  value={manualDistributorCode}
                  onChange={(e) => setManualDistributorCode(e.target.value.toUpperCase())}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-mono font-bold uppercase text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Search Partner Directory</label>
                <div className="relative">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search distributor name, code, or city..."
                    value={distributorSearch}
                    onChange={(e) => setDistributorSearch(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <p className="text-xs font-bold text-slate-800 pt-2">Suggested Distributor Partners:</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
              {filteredDistributorsList.map((dist) => {
                const isSelected = selectedDistributor?.id === dist.id;
                return (
                  <div
                    key={dist.id}
                    onClick={() => {
                      setSelectedDistributor(dist);
                      setManualDistributorCode(dist.partnerCode);
                    }}
                    className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xs font-black text-slate-900">{dist.name}</h4>
                        <p className="text-[11px] font-mono text-blue-700 font-bold">Code: {dist.partnerCode}</p>
                      </div>
                      {isSelected && (
                        <span className="rounded bg-blue-600 px-2 py-0.5 text-[9px] font-black text-white uppercase">
                          SELECTED
                        </span>
                      )}
                    </div>
                    <div className="mt-2 text-[11px] text-slate-600 space-y-0.5">
                      <p>Territory: <strong>{dist.territory}</strong></p>
                      <p>Contact: {dist.contactPerson} ({dist.mobileNumber})</p>
                      <p className="text-slate-500">{dist.address}, {dist.city}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-bold text-slate-700">Mapping Remarks / Special Instructions</label>
              <textarea
                rows={2}
                placeholder="e.g. Existing retailer of WallCare Putty in local market"
                value={mappingRemarks}
                onChange={(e) => setMappingRemarks(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-100 gap-2">
            <button
              onClick={() => setCurrentStep(4)}
              className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAsDraft}
                className="flex items-center gap-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 px-4 py-3 text-xs font-bold text-amber-900 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-600" />
                <span>Save as Draft</span>
              </button>

              <button
                onClick={() => setCurrentStep(6)}
                className="flex items-center gap-2 rounded-2xl bg-[#0080FF] px-6 py-3 text-xs font-black text-white shadow-lg hover:bg-blue-600 cursor-pointer"
              >
                <span>Next: Document Upload</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 6: Document Upload */}
      {currentStep === 6 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Step 6: Document Upload</h2>
              <p className="text-xs text-slate-500">Upload shop photograph, GST, PAN, address proof, and business registration documents</p>
            </div>
            <Upload className="h-6 w-6 text-[#0080FF]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { id: 'shopPhoto', label: 'Shop Photograph (Front Elevation) *' },
              { id: 'gstCertificate', label: 'GST Certificate (where applicable)' },
              { id: 'panCard', label: 'PAN Document' },
              { id: 'addressProof', label: 'Address Proof Document' },
              { id: 'tradeLicense', label: 'Business-Registration Document' },
              { id: 'otherDoc', label: 'Other Approved Supporting Document' }
            ].map((doc) => {
              const fileAttached = uploadedFiles[doc.id as keyof typeof uploadedFiles];
              return (
                <div key={doc.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{doc.label}</span>
                    {fileAttached ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" /> Attached
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        Not Uploaded
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] font-mono text-slate-600 truncate">
                    {fileAttached || 'No file chosen'}
                  </p>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleFileUploadSim(doc.id as keyof typeof uploadedFiles)}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-300 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#0080FF]" />
                      <span>{fileAttached ? 'Replace' : 'Upload File'}</span>
                    </button>

                    {fileAttached && (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewDoc({ title: doc.label, filename: fileAttached })}
                          className="flex items-center justify-center rounded-xl bg-blue-50 border border-blue-200 p-2 text-blue-700 hover:bg-blue-100 cursor-pointer"
                          title="Preview document"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleRemoveFile(doc.id as keyof typeof uploadedFiles)}
                          className="flex items-center justify-center rounded-xl bg-rose-50 border border-rose-200 p-2 text-rose-600 hover:bg-rose-100 cursor-pointer"
                          title="Remove document"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-100 gap-2">
            <button
              onClick={() => setCurrentStep(5)}
              className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAsDraft}
                className="flex items-center gap-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 px-4 py-3 text-xs font-bold text-amber-900 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-600" />
                <span>Save as Draft</span>
              </button>

              <button
                onClick={() => setCurrentStep(7)}
                className="flex items-center gap-2 rounded-2xl bg-[#0080FF] px-6 py-3 text-xs font-black text-white shadow-lg hover:bg-blue-600 cursor-pointer"
              >
                <span>Next: Review & Submit</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 7: Review and Submit */}
      {currentStep === 7 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Step 7: Review and Submit</h2>
              <p className="text-xs text-slate-500">Review all entered information. Edit any section if needed before final submission.</p>
            </div>
            <ShieldCheck className="h-6 w-6 text-[#0080FF]" />
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Section 1: Basic Details */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">1. Basic Details</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  Edit Section
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                <p>Retailer / Shop Name: <strong className="text-slate-900">{firmName || 'Not Entered'}</strong></p>
                <p>Owner / Authorized Contact: <strong className="text-slate-900">{ownerName || 'Not Entered'}</strong></p>
                <p>Mobile Number: <strong className="text-slate-900">+91 {mobileForVerification || 'Not Verified'}</strong></p>
                <p>Email Address: <strong className="text-slate-900">{email || 'Not Provided'}</strong></p>
                <p>Preferred Language: <strong className="text-slate-900">{preferredLanguage}</strong></p>
                <p>Business Structure: <strong className="text-slate-900">{businessType || 'Not Provided'}</strong></p>
              </div>
            </div>

            {/* Section 2: Address */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">2. Business Address</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  Edit Section
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                <p>Address Line 1: <strong className="text-slate-900">{addressLine1 || 'Not Entered'}</strong></p>
                <p>Address Line 2: <strong className="text-slate-900">{addressLine2 || 'N/A'}</strong></p>
                <p>Landmark: <strong className="text-slate-900">{landmark || 'N/A'}</strong></p>
                <p>City / Town: <strong className="text-slate-900">{city || 'Not Entered'}</strong></p>
                <p>District: <strong className="text-slate-900">{district || 'Not Entered'}</strong></p>
                <p>State & Pincode: <strong className="text-slate-900">{state} {pincode ? `- ${pincode}` : ''}</strong></p>
                <p className="sm:col-span-2">GPS Location: <strong className="font-mono text-slate-900">{locationCaptured || 'Not Captured'}</strong></p>
              </div>
            </div>

            {/* Section 3: Statutory Details */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">3. Business & Statutory Details</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  Edit Section
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                <p>GST Number: <strong className="font-mono text-slate-900">{gstin || 'Exempted / Not Provided'}</strong></p>
                <p>PAN Number: <strong className="font-mono text-slate-900">{pan || 'Not Provided'}</strong></p>
                <p>Trade License No: <strong className="text-slate-900">{regNo || 'Not Provided'}</strong></p>
                <p>Retailer Category: <strong className="text-slate-900">{retailerCategory || 'Not Provided'}</strong></p>
                <p>Years in Business: <strong className="text-slate-900">{yearsInBusiness || 'Not Selected'}</strong></p>
                <p>Product Categories: <strong className="text-slate-900">{productCategories.length > 0 ? productCategories.join(', ') : 'None Selected'}</strong></p>
              </div>
            </div>

            {/* Section 4: Distributor Mapping */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">4. Mapped Distributor Partner</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(5)}
                  className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  Edit Section
                </button>
              </div>
              <p className="text-slate-800 font-bold">
                Mapped Partner: {selectedDistributor ? `${selectedDistributor.name} (${selectedDistributor.partnerCode})` : manualDistributorCode ? `Manual Code: ${manualDistributorCode}` : 'None Selected'}
              </p>
              {mappingRemarks && <p className="text-slate-600">Remarks: {mappingRemarks}</p>}
            </div>

            {/* Section 5: Uploaded Documents */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">5. Attached Documents</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(6)}
                  className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  Edit Section
                </button>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {Object.entries(uploadedFiles).length > 0 ? (
                  Object.entries(uploadedFiles).map(([key, filename]) => (
                    <span key={key} className="bg-white border border-slate-300 px-3 py-1 rounded-xl font-mono text-[11px] text-slate-800">
                      📄 {filename}
                    </span>
                  ))
                ) : (
                  <p className="text-slate-500 italic">No documents attached.</p>
                )}
              </div>
            </div>

            {/* Consent Checkbox */}
            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-200 space-y-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentConfirmed}
                  onChange={(e) => setConsentConfirmed(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs text-blue-950 font-medium leading-relaxed">
                  I hereby declare that all retailer information and documents provided above are genuine and accurate. I consent to Birla White internal verification and dealer mapping validation by Area Sales Managers.
                </span>
              </label>
            </div>

          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(6)}
              className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleSubmitRegistration}
              disabled={isSubmitting || !consentConfirmed}
              className="flex items-center gap-2 rounded-2xl bg-[#0080FF] px-8 py-3.5 text-xs font-black text-white shadow-xl hover:bg-blue-600 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Submitting Application...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Submit Application</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 8: Application Status Tracking Page */}
      {currentStep === 8 && (
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-blue-950 p-6 text-white space-y-3 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-amber-400 font-bold">
                Application Reference No: {draftRefNo}
              </span>
              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-black uppercase text-white animate-pulse">
                Current Status: {appStatus}
              </span>
            </div>

            <div>
              <h2 className="text-xl font-black text-white">{firmName || 'Retailer Application'}</h2>
              <p className="text-xs text-slate-300">Submitted on {new Date().toLocaleDateString()}</p>
            </div>

            <div className="rounded-xl bg-white/10 p-3 text-xs text-blue-100 border border-white/10">
              <strong>Internal Verification Note:</strong> Application submitted successfully. Assigned to Area Sales Manager for physical store and document verification.
            </div>
          </div>

          {/* Status Timeline */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider">
              Registration Lifecycle Tracker
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {['Draft', 'Submitted', 'Under Review', 'Additional Information Required', 'Approved', 'Rejected', 'Activated'].map((st) => {
                const isActive = appStatus === st || (appStatus === 'Submitted' && (st === 'Submitted' || st === 'Draft'));
                return (
                  <div key={st} className={`p-2.5 rounded-xl border text-center font-bold text-[11px] ${
                    isActive ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}>
                    {st}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-950 text-xs space-y-2">
            <p className="font-bold flex items-center gap-1.5">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <span>Important Activation Note</span>
            </p>
            <p className="text-[11px] text-amber-900 leading-relaxed">
              New retailer applications are NOT automatically approved or activated. Your application is under internal review by the Area Sales Officer. You will receive an SMS notification once verified.
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={handleReturnToLogin}
              className="flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-xs font-black text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Login Page</span>
            </button>
          </div>
        </div>
      )}

      {/* Document Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 text-slate-900 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-sm text-slate-900">{previewDoc.title} - Preview</h3>
              <button onClick={() => setPreviewDoc(null)} className="text-slate-400 font-bold hover:text-slate-600 cursor-pointer">✕</button>
            </div>

            <div className="p-8 bg-slate-100 rounded-2xl text-center space-y-3 border border-slate-200">
              <FileCheck className="h-12 w-12 text-[#0080FF] mx-auto" />
              <p className="font-mono text-xs font-bold text-slate-800">{previewDoc.filename}</p>
              <p className="text-[11px] text-slate-500">Document preview verified and ready for Area Sales Officer review.</p>
            </div>

            <button
              onClick={() => setPreviewDoc(null)}
              className="w-full bg-slate-900 text-white font-bold py-3 rounded-2xl text-xs cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
