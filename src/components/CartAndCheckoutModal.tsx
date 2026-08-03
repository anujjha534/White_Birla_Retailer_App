import React, { useState } from 'react';
import { 
  X, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  Building2, 
  MapPin, 
  CreditCard, 
  QrCode, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  FileText, 
  Download, 
  Sparkles, 
  Smartphone, 
  Building, 
  Send, 
  RefreshCw, 
  HelpCircle,
  Truck,
  Award
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';

export const CartAndCheckoutModal: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart,
    cartTotalAmount, 
    cartTotalPoints, 
    profile, 
    placeOrder, 
    setActiveTab,
    setIsDealerMappingOpen,
    addToast,
    t
  } = useApp();

  // Journey steps: 'cart' | 'payment' | 'confirmation'
  const [step, setStep] = useState<'cart' | 'payment' | 'confirmation'>('cart');

  // Delivery details state
  const [deliveryAddress, setDeliveryAddress] = useState(profile.address);
  const [orderNotes, setOrderNotes] = useState('');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Net Banking' | 'Payment Link' | 'Credit Terms' | 'NEFT / RTGS'>('UPI');
  
  // UPI details
  const [upiId, setUpiId] = useState('retailer.store@upi');
  const [showUpiQr, setShowUpiQr] = useState(true);

  // Card details
  const [cardName, setCardName] = useState('BALAJI HARDWARE');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('•••');

  // Net banking details
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Payment Link details
  const [linkMobile, setLinkMobile] = useState(profile.mobileNumber || '+91 98765 43210');
  const [linkStatus, setLinkStatus] = useState<'idle' | 'generated'>('idle');

  // Simulated Payment Processing & Statuses
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'successful' | 'failed' | 'pending'>('idle');
  const [simulatedMode, setSimulatedMode] = useState<'Success' | 'Fail' | 'Pending'>('Success');
  const [paymentErrorReason, setPaymentErrorReason] = useState('');

  // Created Order Result
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isCartOpen) return null;

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalBags = cart.reduce((sum, item) => sum + item.quantity, 0);
  const estGst = cartTotalAmount * 0.18;
  const grandTotal = cartTotalAmount + estGst;

  const handleProceedToPayment = () => {
    if (cart.length === 0) {
      addToast('Cart Empty', 'Please add products to your stock cart before checkout.', 'error');
      return;
    }
    if (!profile.mappedDistributor || profile.mappedDistributor.mappingStatus !== 'Mapped') {
      addToast('Distributor Mapping Required', 'Please select or confirm your mapped dealer or distributor before ordering.', 'warning');
      setIsDealerMappingOpen(true);
      return;
    }
    setStep('payment');
  };

  const handleSimulatePayment = () => {
    setPaymentStatus('processing');

    setTimeout(() => {
      if (simulatedMode === 'Success') {
        const order = placeOrder(
          paymentMethod === 'Credit Terms' ? 'Credit Terms' : paymentMethod === 'UPI' ? 'UPI' : 'Net Banking',
          deliveryAddress
        );
        setCompletedOrder(order);
        setPaymentStatus('successful');
        setStep('confirmation');
      } else if (simulatedMode === 'Fail') {
        setPaymentStatus('failed');
        setPaymentErrorReason('Transaction declined by bank authorization server. (Error: ERR_PAY_GATEWAY_TIMEOUT)');
        addToast('Payment Failed', 'Transaction could not be processed. You can retry safely.', 'error');
      } else {
        setPaymentStatus('pending');
        setPaymentErrorReason('Payment status pending verification from bank. Ref: TXN-PEND-88391');
        addToast('Payment Pending', 'Awaiting clearance from mapped dealer bank portal.', 'warning');
      }
    }, 1800);
  };

  const handleDownloadReceipt = () => {
    addToast('Downloading Invoice', 'Birla White Tax Invoice & Receipt PDF generated.', 'success');
  };

  const isDistributorMapped = profile.mappedDistributor && profile.mappedDistributor.mappingStatus === 'Mapped';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-2 sm:p-4 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-3.5 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0080FF] text-white">
              <ShoppingCart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white tracking-tight">
                {step === 'cart' && `${t.cart} & Review`}
                {step === 'payment' && `${t.payment} & Dealer Routing`}
                {step === 'confirmation' && 'Order & Payment Receipt'}
              </h3>
              <p className="text-xs text-blue-200/90">
                {step === 'cart' && `${cartItemCount} item(s) • Total ${totalBags} Bag(s)`}
                {step === 'payment' && `Routed via ${profile.mappedDistributor?.name || 'Mapped Distributor'}`}
                {step === 'confirmation' && `Ref: ${completedOrder?.orderNumber || 'BWO-2026-98124'}`}
              </p>
            </div>
          </div>

          {/* Stepper Badges */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-bold">
            <span className={`px-3 py-1 rounded-full ${step === 'cart' ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-800 text-slate-300'}`}>
              1. {t.cart}
            </span>
            <span className="text-slate-600">→</span>
            <span className={`px-3 py-1 rounded-full ${step === 'payment' ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-800 text-slate-300'}`}>
              2. {t.payment}
            </span>
            <span className="text-slate-600">→</span>
            <span className={`px-3 py-1 rounded-full ${step === 'confirmation' ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-800 text-slate-300'}`}>
              3. Receipt
            </span>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="rounded-full bg-slate-800 p-2 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 no-scrollbar pb-24 sm:pb-6">

          {/* STEP 1: CART REVIEW */}
          {step === 'cart' && (
            <div className="space-y-6">
              
              {/* Mapped Distributor Banner */}
              <div className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isDistributorMapped ? 'bg-blue-50/80 border-blue-200' : 'bg-amber-50 border-amber-200'
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold ${
                    isDistributorMapped ? 'bg-blue-600 text-white' : 'bg-amber-500 text-slate-950'
                  }`}>
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase text-slate-900 tracking-wider">
                        Mapped Dealer / Distributor Partner
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${
                        isDistributorMapped ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {profile.mappedDistributor?.mappingStatus || 'UNMAPPED'}
                      </span>
                    </div>
                    {profile.mappedDistributor ? (
                      <p className="text-xs font-bold text-slate-800 mt-0.5">
                        {profile.mappedDistributor.name} • <span className="font-mono text-blue-700">Code: {profile.mappedDistributor.partnerCode}</span> ({profile.mappedDistributor.city})
                      </p>
                    ) : (
                      <p className="text-xs text-amber-900 mt-0.5 font-medium">
                        No distributor mapped. Please select a mapped partner to receive and dispatch your stock orders.
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setIsDealerMappingOpen(true)}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-colors shrink-0 shadow-xs"
                >
                  {isDistributorMapped ? 'Change Partner' : 'Map Distributor Now'}
                </button>
              </div>

              {/* Cart Items List */}
              {cart.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center bg-slate-50">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                    <ShoppingCart className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 text-base font-bold text-slate-900">Your Stock Cart is Empty</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Select WallCare Putty, Excel Putty, or Primer bags from the product catalogue to place your stock order.
                  </p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setActiveTab('catalog');
                    }}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0080FF] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-600 shadow-md transition-all"
                  >
                    <span>Browse Product Catalogue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                      Selected Stock Products ({cart.length})
                    </h4>
                    <button
                      onClick={clearCart}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Clear All</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cart.map((item) => {
                      const lineTotal = item.dealerPrice * item.quantity;
                      const linePoints = item.pointsPerPack * item.quantity;

                      return (
                        <div
                          key={item.skuCode}
                          className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={item.productImage}
                              alt={item.productName}
                              className="h-14 w-14 rounded-xl object-contain bg-slate-100 p-1 border border-slate-200 shrink-0"
                            />
                            <div>
                              <h5 className="font-extrabold text-xs sm:text-sm text-slate-900">{item.productName}</h5>
                              <p className="text-[11px] text-slate-500">
                                Pack: <span className="font-bold text-slate-800">{item.size}</span> • SKU: <span className="font-mono text-blue-700 font-bold">{item.skuCode}</span>
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-black text-slate-900">₹{item.dealerPrice.toLocaleString()} / bag</span>
                                <span className="text-[10px] text-slate-400 line-through">MRP ₹{item.mrp}</span>
                                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-black text-amber-800">
                                  +{linePoints} PTS
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Quantity Controls & Line Total */}
                          <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
                              <button
                                onClick={() => updateCartQuantity(item.skuCode, item.quantity - 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-slate-700 shadow-xs hover:bg-slate-200"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-10 text-center font-mono text-xs font-black text-slate-900">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(item.skuCode, item.quantity + 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-slate-700 shadow-xs hover:bg-slate-200"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="font-mono text-sm font-black text-slate-900">₹{lineTotal.toLocaleString()}</p>
                              <p className="text-[10px] text-slate-500">Excl. GST</p>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.skuCode)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                              title="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Delivery Address & Order Notes */}
              {cart.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <label className="block text-xs font-extrabold uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#0080FF]" />
                      <span>Confirm Delivery Address</span>
                    </label>
                    <textarea
                      rows={2}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-[#0080FF] focus:outline-none"
                      placeholder="Enter full store delivery address..."
                    />
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <label className="block text-xs font-extrabold uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1.5">
                      <FileText className="h-4 w-4 text-[#0080FF]" />
                      <span>Special Delivery Remarks</span>
                    </label>
                    <input
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-[#0080FF] focus:outline-none"
                      placeholder="e.g. Unload at godown gate #2, call before arrival"
                    />
                  </div>
                </div>
              )}

              {/* Order Cost Breakdown */}
              {cart.length > 0 && (
                <div className="rounded-2xl bg-slate-900 p-5 text-white space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-300 border-b border-slate-800 pb-2">
                    <span>Subtotal ({totalBags} Bags)</span>
                    <span className="font-mono text-sm font-bold text-white">₹{cartTotalAmount.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-300 border-b border-slate-800 pb-2">
                    <span>Indicative GST @ 18%</span>
                    <span className="font-mono text-xs font-bold text-slate-300">₹{estGst.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-amber-300 border-b border-slate-800 pb-2">
                    <span className="flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5" />
                      Total Loyalty Points to Earn
                    </span>
                    <span className="font-mono text-xs font-black">+{cartTotalPoints.toLocaleString()} PTS</span>
                  </div>

                  <div className="pt-2 border-t border-slate-800 space-y-4">
                    <div>
                      <p className="text-xs text-slate-400">Total Indicative Order Value</p>
                      <p className="font-mono text-2xl font-black text-amber-400 mt-0.5">₹{grandTotal.toLocaleString()}</p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 w-full pt-1">
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="w-full sm:w-auto min-h-[48px] rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-xs font-bold text-slate-200 hover:bg-slate-700 transition-colors flex items-center justify-center text-center cursor-pointer"
                      >
                        Continue Shopping
                      </button>
                      <button
                        onClick={handleProceedToPayment}
                        className="w-full sm:w-auto min-h-[48px] rounded-xl bg-[#0080FF] px-6 py-3 text-xs font-black text-white hover:bg-blue-600 shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Proceed to Payment</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: PAYMENT INTEGRATION DEMONSTRATION */}
          {step === 'payment' && (
            <div className="space-y-6">

              {/* MANDATORY DISCLAIMER BANNER (Requirement 7) */}
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 text-slate-900 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-black text-slate-950 uppercase tracking-wider block mb-0.5">
                    Demonstration Notice:
                  </span>
                  “The payment journey shown in this demonstration is illustrative and subject to confirmation. The final payment provider, payment methods, settlement process, reconciliation, order confirmation, refund process, and responsibility of Birla White or the mapped dealer or distributor will be finalized during requirement validation and detailed solution design.”
                </div>
              </div>

              {/* Payment Method Selector Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Left Col: Payment Method Options (1 column on mobile, 1 on desktop) */}
                <div className="md:col-span-1 space-y-2">
                  <p className="text-xs font-extrabold uppercase text-slate-700 tracking-wider mb-2">
                    Select Payment Method
                  </p>

                  {[
                    { id: 'UPI', label: 'UPI / QR Code', icon: <QrCode className="h-4 w-4 text-emerald-600" />, badge: 'Instant' },
                    { id: 'Credit Card', label: 'Credit / Debit Card', icon: <CreditCard className="h-4 w-4 text-blue-600" />, badge: 'Cards' },
                    { id: 'Net Banking', label: 'Net Banking', icon: <Building className="h-4 w-4 text-purple-600" />, badge: 'All Banks' },
                    { id: 'Payment Link', label: 'Payment Link (Dealer)', icon: <Send className="h-4 w-4 text-amber-600" />, badge: 'SMS/WA' },
                    { id: 'Credit Terms', label: 'Approved Credit Terms', icon: <ShieldCheck className="h-4 w-4 text-indigo-600" />, badge: `${profile.paymentTermsDays || 45} Days` },
                    { id: 'NEFT / RTGS', label: 'Cash / Bank RTGS', icon: <Building2 className="h-4 w-4 text-slate-600" />, badge: 'Offline' }
                  ].map((method) => {
                    const isSelected = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id as any)}
                        className={`w-full flex items-center justify-between rounded-2xl p-3 text-left border transition-all ${
                          isSelected 
                            ? 'border-[#0080FF] bg-blue-50/80 ring-2 ring-blue-500/20 shadow-xs' 
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {method.icon}
                          <span className={`text-xs font-bold ${isSelected ? 'text-blue-900 font-extrabold' : 'text-slate-800'}`}>
                            {method.label}
                          </span>
                        </div>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-slate-600">
                          {method.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Col: Payment Method Inputs & QR (2 columns on desktop, 1 on mobile) */}
                <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
                  
                  {/* UPI METHOD */}
                  {paymentMethod === 'UPI' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <QrCode className="h-5 w-5 text-emerald-600" />
                          <span>UPI & Instant QR Payment</span>
                        </h4>
                        <span className="text-xs text-emerald-700 font-bold bg-emerald-100 px-2.5 py-0.5 rounded-full">
                          Zero Convenience Fee
                        </span>
                      </div>

                      {/* QR Display */}
                      <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200">
                        <div className="flex flex-col items-center shrink-0">
                          <div className="p-3 bg-white border-2 border-slate-900 rounded-2xl shadow-sm flex flex-col items-center">
                            {/* Stylized QR representation */}
                            <div className="h-32 w-32 bg-slate-900 rounded-lg p-2 text-white flex flex-col justify-between items-center relative overflow-hidden">
                              <div className="grid grid-cols-4 gap-1 w-full h-full">
                                {Array.from({ length: 16 }).map((_, i) => (
                                  <div key={i} className={`rounded-xs ${i % 3 === 0 ? 'bg-amber-400' : i % 2 === 0 ? 'bg-white' : 'bg-blue-500'}`} />
                                ))}
                              </div>
                              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60">
                                <span className="bg-amber-400 text-slate-950 font-black text-[9px] px-1.5 py-0.5 rounded">
                                  BW-UPI
                                </span>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono text-slate-500 mt-2">Scan with GPay / PhonePe</span>
                          </div>
                        </div>

                        <div className="space-y-3 flex-1">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              Or Enter Retailer VPA / UPI ID
                            </label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:border-[#0080FF] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => addToast('VPA Verified', `UPI ID ${upiId} verified.`, 'success')}
                                className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-bold text-white hover:bg-slate-700"
                              >
                                Verify
                              </button>
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-500 leading-tight">
                            Payment request will be routed to your UPI app. Once approved, order notification is dispatched to mapped dealer {profile.mappedDistributor?.name}.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CREDIT CARD METHOD */}
                  {paymentMethod === 'Credit Card' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <CreditCard className="h-5 w-5 text-blue-600" />
                          <span>Business Credit / Debit Card</span>
                        </h4>
                        <span className="text-xs text-blue-700 font-bold bg-blue-100 px-2.5 py-0.5 rounded-full">
                          PCI-DSS 256-bit Encrypted
                        </span>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Cardholder Name</label>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 font-bold focus:border-[#0080FF] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Card Number</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:border-[#0080FF] focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Expiry Date</label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:border-[#0080FF] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">CVV</label>
                            <input
                              type="password"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:border-[#0080FF] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* NET BANKING METHOD */}
                  {paymentMethod === 'Net Banking' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <Building className="h-5 w-5 text-purple-600" />
                          <span>Internet Banking</span>
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Punjab National Bank', 'Bank of Baroda'].map((bank) => (
                          <button
                            key={bank}
                            onClick={() => setSelectedBank(bank)}
                            className={`rounded-xl border p-2.5 text-xs font-bold text-center transition-all ${
                              selectedBank === bank 
                                ? 'border-[#0080FF] bg-blue-100/60 text-blue-900 font-extrabold shadow-xs' 
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {bank}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PAYMENT LINK METHOD */}
                  {paymentMethod === 'Payment Link' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <Send className="h-5 w-5 text-amber-600" />
                          <span>Distributor Payment Link Request</span>
                        </h4>
                      </div>

                      <p className="text-xs text-slate-600">
                        Send a payment link via WhatsApp and SMS to your store partner or mapped distributor manager for authorization.
                      </p>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={linkMobile}
                          onChange={(e) => setLinkMobile(e.target.value)}
                          className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono font-bold text-slate-900"
                        />
                        <button
                          onClick={() => {
                            setLinkStatus('generated');
                            addToast('Payment Link Dispatched', `Link sent to ${linkMobile} via SMS & WhatsApp.`, 'success');
                          }}
                          className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-400"
                        >
                          Send Link
                        </button>
                      </div>

                      {linkStatus === 'generated' && (
                        <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200 text-xs text-emerald-900 font-bold flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span>Payment link created! Valid for 24 hours.</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* CREDIT TERMS METHOD */}
                  {paymentMethod === 'Credit Terms' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <ShieldCheck className="h-5 w-5 text-indigo-600" />
                          <span>Approved Retailer Credit Facility</span>
                        </h4>
                        <span className="text-xs font-bold text-indigo-800 bg-indigo-100 px-2.5 py-0.5 rounded-full">
                          Approved Tier Limit
                        </span>
                      </div>

                      <div className="rounded-xl bg-white p-4 border border-slate-200 space-y-2">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Sanctioned Credit Limit:</span>
                          <span className="font-mono font-bold text-slate-900">₹{(profile.availableCredit / 100000).toFixed(2)} Lakhs</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Approved Credit Period:</span>
                          <span className="font-bold text-emerald-700">{profile.paymentTermsDays || 45} Days Interest-Free</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-600 border-t pt-2">
                          <span>Mapped Distributor Clearance:</span>
                          <span className="font-bold text-blue-700">{profile.mappedDistributor?.name}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* NEFT / RTGS METHOD */}
                  {paymentMethod === 'NEFT / RTGS' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <Building2 className="h-5 w-5 text-slate-700" />
                          <span>Bank RTGS / Offline Deposit Confirmation</span>
                        </h4>
                      </div>

                      <div className="rounded-xl bg-white p-3 border border-slate-200 text-xs text-slate-700 space-y-1">
                        <p><span className="font-bold">Bank Name:</span> HDFC Bank Ltd - Industrial Branch</p>
                        <p><span className="font-bold">A/C Name:</span> Birla White Direct Collection Account</p>
                        <p><span className="font-bold">IFSC Code:</span> HDFC0000124</p>
                      </div>
                    </div>
                  )}

                  {/* SIMULATION TEST CONTROLS */}
                  <div className="border-t border-slate-200 pt-3">
                    <p className="text-[11px] font-black uppercase text-slate-500 tracking-wider mb-1">
                      Prototype Testing Mode (Simulate Bank Response)
                    </p>
                    <div className="flex gap-2 text-xs">
                      {(['Success', 'Fail', 'Pending'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setSimulatedMode(m)}
                          className={`rounded-lg px-2.5 py-1 font-bold border transition-all ${
                            simulatedMode === m 
                              ? 'bg-slate-900 text-white border-slate-900' 
                              : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          Simulate {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment Error / Failed Alert */}
                  {paymentStatus === 'failed' && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-900 space-y-2">
                      <div className="flex items-center gap-2 font-bold">
                        <AlertCircle className="h-4 w-4 text-rose-600" />
                        <span>Payment Processing Failed</span>
                      </div>
                      <p>{paymentErrorReason}</p>
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={handleSimulatePayment}
                          className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 flex items-center gap-1"
                        >
                          <RefreshCw className="h-3 w-3" />
                          <span>Retry Payment</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                    <button
                      onClick={() => setStep('cart')}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-1.5"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back to Cart</span>
                    </button>

                    <button
                      onClick={handleSimulatePayment}
                      disabled={paymentStatus === 'processing'}
                      className="rounded-xl bg-[#0080FF] px-6 py-2.5 text-xs font-black text-white hover:bg-blue-600 shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {paymentStatus === 'processing' ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>Authorizing Payment...</span>
                        </>
                      ) : (
                        <>
                          <span>Pay & Submit Order (₹{grandTotal.toLocaleString()})</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* STEP 3: ORDER CONFIRMATION & RECEIPT */}
          {step === 'confirmation' && completedOrder && (
            <div className="space-y-6 text-center animate-scale-up py-4">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50">
                <CheckCircle2 className="h-10 w-10" />
              </div>

              <div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Order Successfully Submitted
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-2">
                  Thank You, {profile.firmName}!
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Your stock order has been routed to mapped distributor <span className="font-bold text-slate-900">{completedOrder.mappedDistributor?.name}</span> for fulfillment.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="max-w-xl mx-auto rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-500">Order Reference No:</span>
                  <span className="font-mono text-sm font-black text-blue-700">{completedOrder.orderNumber}</span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-500">Transaction ID:</span>
                  <span className="font-mono text-xs font-bold text-slate-800">TXN-BW-{Date.now().toString().slice(-6)}</span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-500">Payment Method:</span>
                  <span className="text-xs font-extrabold text-slate-800">{paymentMethod} ({completedOrder.paymentStatus})</span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-500">Total Order Amount:</span>
                  <span className="font-mono text-base font-black text-slate-900">₹{(completedOrder.totalAmount * 1.18).toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-500">Loyalty Points Earned:</span>
                  <span className="font-mono text-xs font-black text-amber-600">+{completedOrder.totalPointsEarned} PTS</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Mapped Partner Code:</span>
                  <span className="font-mono text-xs font-bold text-blue-900">{completedOrder.mappedDistributor?.partnerCode}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleDownloadReceipt}
                  className="w-full sm:w-auto min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-800 hover:bg-slate-100 flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <Download className="h-4 w-4 text-blue-600" />
                  <span>Download Receipt (PDF)</span>
                </button>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setActiveTab('orders');
                  }}
                  className="w-full sm:w-auto min-h-[48px] rounded-xl bg-[#0080FF] px-5 py-3 text-xs font-black text-white hover:bg-blue-600 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Truck className="h-4 w-4" />
                  <span>View Order & Live Tracking</span>
                </button>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setActiveTab('home');
                  }}
                  className="w-full sm:w-auto min-h-[48px] rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white hover:bg-slate-800 flex items-center justify-center text-center cursor-pointer"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
