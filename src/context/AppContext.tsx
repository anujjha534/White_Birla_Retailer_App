import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  ActiveTab, 
  ViewMode, 
  Language, 
  RetailerProfile, 
  Product, 
  CartItem, 
  Order, 
  SchemeOffer, 
  LoyaltyRewardItem, 
  QRScanHistory, 
  Complaint, 
  Survey, 
  NotificationItem, 
  LocationData, 
  CameraPhoto,
  ComplaintCategory
} from '../types';

import { 
  initialRetailerProfile, 
  initialProducts, 
  initialSchemes, 
  initialOrders, 
  initialLoyaltyRewards, 
  initialQRHistory, 
  initialComplaints, 
  initialSurveys, 
  initialNotifications 
} from '../data/mockData';
import { getTranslation, TranslationDictionary } from '../data/translations';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // Navigation & View
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isMobilePreview: boolean;
  isActualMobile: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;

  // Auth & Session
  isAuthenticated: boolean;
  login: (phone: string, otp: string) => boolean;
  logout: () => void;
  isSignOutModalOpen: boolean;
  setIsSignOutModalOpen: (open: boolean) => void;
  confirmSignOut: () => void;
  isRegisteringFromLogin: boolean;
  setIsRegisteringFromLogin: (registering: boolean) => void;

  // Offline & Session state
  isOnline: boolean;
  toggleOnlineStatus: () => void;
  isSessionExpired: boolean;
  setSessionExpired: (expired: boolean) => void;
  reAuthenticate: () => void;
  queuedSyncCount: number;

  // Retailer
  profile: RetailerProfile;
  updateProfile: (updated: Partial<RetailerProfile>) => void;

  // Catalog & Cart
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, packSize: string, qty: number) => void;
  updateCartQuantity: (skuCode: string, qty: number) => void;
  removeFromCart: (skuCode: string) => void;
  clearCart: () => void;
  cartTotalAmount: number;
  cartTotalPoints: number;

  // Orders
  orders: Order[];
  placeOrder: (paymentMethod: Order['paymentMethod'], deliveryAddress: string) => Order;
  reorder: (orderId: string) => void;
  selectedTrackingOrder: Order | null;
  setSelectedTrackingOrder: (order: Order | null) => void;

  // Schemes
  schemes: SchemeOffer[];

  // Loyalty & QR
  loyaltyPoints: number;
  qrHistory: QRScanHistory[];
  rewards: LoyaltyRewardItem[];
  processBagQRScan: (qrCode: string) => { success: boolean; message: string; points?: number };
  redeemReward: (rewardId: string) => { success: boolean; message: string };

  // Complaints
  complaints: Complaint[];
  lodgeComplaint: (data: {
    category: ComplaintCategory;
    productName: string;
    batchNumber: string;
    invoiceNumber: string;
    affectedQuantity: string;
    description: string;
    photos: CameraPhoto[];
    location?: LocationData;
  }) => Complaint;

  // Surveys
  surveys: Survey[];
  submitSurvey: (surveyId: string, answers: Record<string, any>) => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  unreadNotificationCount: number;

  // Modals & Tools
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isDealerMappingOpen: boolean;
  setIsDealerMappingOpen: (open: boolean) => void;

  isCameraOpen: boolean;
  openCamera: (onCapture: (photo: CameraPhoto) => void) => void;
  closeCamera: () => void;
  onPhotoCapturedCallback: ((photo: CameraPhoto) => void) | null;

  isLocationModalOpen: boolean;
  openLocationModal: (onAcquired: (loc: LocationData) => void) => void;
  closeLocationModal: () => void;
  onLocationAcquiredCallback: ((loc: LocationData) => void) | null;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  
  // Search state across app
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;

  // Selected Product Navigation State
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  navigateToProductDetails: (productId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<ActiveTab>('home');

  const setActiveTab = (tab: ActiveTab) => {
    setActiveTabState(tab);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      const mainContainers = document.querySelectorAll('.mobile-scroll-content');
      mainContainers.forEach((el) => {
        el.scrollTop = 0;
      });
    }
  };
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('birla_white_view_mode');
      if (saved === 'mobile' || saved === 'desktop' || saved === 'fluid' || saved === 'tablet') {
        return saved as ViewMode;
      }
    }
    return 'fluid';
  });

  const setViewMode = (mode: ViewMode) => {
    setViewModeState(mode);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('birla_white_view_mode', mode);
    }
  };

  const [isActualMobile, setIsActualMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsActualMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobilePreview = viewMode === 'mobile';
  const [language, setLanguage] = useState<Language>('EN');
  const t = getTranslation(language);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('birla_white_auth') === 'true';
    }
    return false;
  });

  const [isRegisteringFromLogin, setIsRegisteringFromLogin] = useState<boolean>(false);
  const [isSignOutModalOpen, setIsSignOutModalOpen] = useState<boolean>(false);

  const login = (phone: string, otp: string) => {
    // Validate or accept demo OTP
    setIsAuthenticated(true);
    setIsRegisteringFromLogin(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('birla_white_auth', 'true');
    }
    addToast('Welcome Back!', `Signed in as ${profile.firmName || profile.ownerName}`, 'success');
    return true;
  };

  const logout = () => {
    setIsSignOutModalOpen(true);
  };

  const confirmSignOut = () => {
    setIsAuthenticated(false);
    setIsSignOutModalOpen(false);
    setIsRegisteringFromLogin(false);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('birla_white_auth');
    }
    // Clear temporary cart & search state
    setCart([]);
    setGlobalSearchQuery('');
    setActiveTabState('home');
    addToast('Signed Out', 'You have been safely signed out of the Retailer Digital Platform.', 'info');
  };

  // Network & Session simulation
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [isSessionExpired, setSessionExpired] = useState<boolean>(false);
  const [queuedSyncCount, setQueuedSyncCount] = useState<number>(0);

  // App Data
  const [profile, setProfile] = useState<RetailerProfile>(initialRetailerProfile);
  const [products] = useState<Product[]>(initialProducts);
  const [schemes] = useState<SchemeOffer[]>(initialSchemes);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<Order | null>(null);
  
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(initialRetailerProfile.rewardPoints);
  const [qrHistory, setQrHistory] = useState<QRScanHistory[]>(initialQRHistory);
  const [rewards] = useState<LoyaltyRewardItem[]>(initialLoyaltyRewards);

  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [surveys, setSurveys] = useState<Survey[]>(initialSurveys);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // Selected Product Navigation State
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash.startsWith('#products/')) {
        return hash.replace('#products/', '');
      }
      if (hash.startsWith('#catalog/')) {
        return hash.replace('#catalog/', '');
      }
      const params = new URLSearchParams(window.location.search);
      if (params.get('productId')) {
        return params.get('productId');
      }
    }
    return null;
  });

  const navigateToProductDetails = (productId: string) => {
    setSelectedProductId(productId);
    setActiveTabState('catalog');
    if (typeof window !== 'undefined') {
      window.location.hash = `products/${productId}`;
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      if (typeof window !== 'undefined') {
        const hash = window.location.hash;
        if (hash.startsWith('#products/')) {
          const pId = hash.replace('#products/', '');
          setSelectedProductId(pId);
          setActiveTabState('catalog');
        } else if (hash.startsWith('#catalog/')) {
          const pId = hash.replace('#catalog/', '');
          setSelectedProductId(pId);
          setActiveTabState('catalog');
        } else if (hash === '#products' || hash === '#catalog') {
          setSelectedProductId(null);
          setActiveTabState('catalog');
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDealerMappingOpen, setIsDealerMappingOpen] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [onPhotoCapturedCallback, setOnPhotoCapturedCallback] = useState<((photo: CameraPhoto) => void) | null>(null);

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [onLocationAcquiredCallback, setOnLocationAcquiredCallback] = useState<((loc: LocationData) => void) | null>(null);

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, message: string, type: ToastMessage['type'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle online / offline with sync notice
  const toggleOnlineStatus = () => {
    setIsOnline((prev) => {
      const next = !prev;
      if (next) {
        if (queuedSyncCount > 0) {
          addToast('Network Reconnected', `Synced ${queuedSyncCount} offline transaction(s) to Birla White servers!`, 'success');
          setQueuedSyncCount(0);
        } else {
          addToast('Network Reconnected', 'You are now online.', 'info');
        }
      } else {
        addToast('Network Disconnected', 'Working in offline mode. Transactions will be queued locally.', 'warning');
      }
      return next;
    });
  };

  const reAuthenticate = () => {
    setSessionExpired(false);
    addToast('Session Restored', 'Welcome back! Your session has been extended.', 'success');
  };

  const updateProfile = (updated: Partial<RetailerProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
    addToast('Profile Updated', 'Your store profile information has been updated.', 'success');
  };

  // Cart Logic
  const addToCart = (product: Product, packSize: string, qty: number) => {
    const pack = product.packSizes.find((p) => p.size === packSize);
    if (!pack) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.skuCode === pack.skuCode);
      if (existing) {
        return prev.map((item) =>
          item.skuCode === pack.skuCode
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        return [
          ...prev,
          {
            productId: product.id,
            productName: product.name,
            productImage: product.image,
            skuCode: pack.skuCode,
            size: pack.size,
            dealerPrice: pack.dealerPrice,
            mrp: pack.mrp,
            quantity: qty,
            pointsPerPack: pack.pointsPerPack
          }
        ];
      }
    });

    addToast('Item Added to Stock Cart', `Added ${qty} bag(s) of ${product.name} (${packSize})`, 'success');
  };

  const updateCartQuantity = (skuCode: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(skuCode);
      return;
    }
    setCart((prev) => prev.map((item) => (item.skuCode === skuCode ? { ...item, quantity: qty } : item)));
  };

  const removeFromCart = (skuCode: string) => {
    setCart((prev) => prev.filter((item) => item.skuCode !== skuCode));
    addToast('Item Removed', 'Product removed from stock cart.', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalAmount = cart.reduce((sum, item) => sum + item.dealerPrice * item.quantity, 0);
  const cartTotalPoints = cart.reduce((sum, item) => sum + item.pointsPerPack * item.quantity, 0);

  // Orders Placement
  const placeOrder = (paymentMethod: Order['paymentMethod'], deliveryAddress: string): Order => {
    const newOrderNum = `BWO-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: newOrderNum,
      date: nowStr,
      items: [...cart],
      totalAmount: cartTotalAmount,
      totalPointsEarned: cartTotalPoints,
      status: 'Submitted to Dealer/Distributor',
      mappedDistributor: profile.mappedDistributor || {
        id: 'dist-001',
        name: 'Shree Balaji Building Materials & Cement Corp',
        partnerCode: 'DIST-DEL-8820',
        contactPerson: 'Rajesh Kumar Agarwal',
        mobileNumber: '+91 98110 44321',
        address: 'Plot 45, Industrial Area Phase II, Kirti Nagar',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110015',
        territory: 'West Delhi Division',
        mappingStatus: 'Mapped'
      },
      paymentMethod,
      paymentStatus: paymentMethod === 'Credit Terms' ? 'Pending Credit' : 'Paid',
      deliveryAddress: deliveryAddress || profile.address,
      estimatedDelivery: 'Tomorrow by 04:00 PM',
      transporterName: 'Birla White Direct Depot Fleet',
      truckNumber: 'DL 01 GC ' + Math.floor(1000 + Math.random() * 9000),
      eWayBillNo: `EWB-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      trackingHistory: [
        {
          status: 'Order Placed',
          location: 'Retailer App',
          timestamp: 'Just now',
          completed: true,
          notes: 'Received order at Regional C&F Depot'
        },
        {
          status: 'Depot Approval',
          location: profile.assignedDepot.name,
          timestamp: 'Pending',
          completed: false,
          notes: 'Credit verification & stock allocation in progress'
        },
        {
          status: 'Dispatched on Truck',
          location: 'Depot Yard',
          timestamp: 'Pending',
          completed: false
        },
        {
          status: 'Delivered to Store',
          location: profile.address,
          timestamp: 'Pending',
          completed: false
        }
      ]
    };

    if (!isOnline) {
      setQueuedSyncCount((prev) => prev + 1);
      addToast('Order Queued Offline', `Order ${newOrderNum} saved offline. Will sync when reconnected.`, 'warning');
    } else {
      addToast('Order Placed Successfully!', `Order ${newOrderNum} created. Depot will confirm dispatch shortly.`, 'success');
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    }

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    
    // Update profile credit balance if credit terms
    if (paymentMethod === 'Credit Terms') {
      setProfile((prev) => ({
        ...prev,
        availableCredit: Math.max(0, prev.availableCredit - cartTotalAmount),
        outstandingBalance: prev.outstandingBalance + cartTotalAmount
      }));
    }

    return newOrder;
  };

  const reorder = (orderId: string) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;
    
    setCart((prev) => {
      const updated = [...prev];
      target.items.forEach((item) => {
        const idx = updated.findIndex((u) => u.skuCode === item.skuCode);
        if (idx >= 0) {
          updated[idx].quantity += item.quantity;
        } else {
          updated.push({ ...item });
        }
      });
      return updated;
    });

    setActiveTab('catalog');
    addToast('Re-order Items Added', `Added items from ${target.orderNumber} to cart.`, 'success');
  };

  // Process Bag QR Scan
  const processBagQRScan = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) {
      return { success: false, message: 'Please enter or scan a valid bag QR code.' };
    }

    // Check if duplicate in history
    const existing = qrHistory.find((q) => q.bagQrCode === cleanCode && q.status === 'SUCCESS');
    if (existing) {
      const dupRecord: QRScanHistory = {
        id: `qr-${Date.now()}`,
        bagQrCode: cleanCode,
        productName: existing.productName,
        packSize: existing.packSize,
        scannedAt: 'Just now',
        pointsEarned: 0,
        status: 'DUPLICATE',
        locationCaptured: 'Mansarovar Garden Store'
      };
      setQrHistory((prev) => [dupRecord, ...prev]);
      addToast('Duplicate QR Code', 'This bag QR code has already been scanned and claimed!', 'error');
      return { success: false, message: 'Duplicate bag code! Points already credited previously.' };
    }

    // Calculate points based on code pattern or default 150
    const points = cleanCode.includes('40') ? 160 : cleanCode.includes('XCL') ? 180 : 150;
    const prodName = cleanCode.includes('XCL') ? 'Birla White Excel Putty 40kg' : 'Birla White WallCare Putty 40kg';

    const newScan: QRScanHistory = {
      id: `qr-${Date.now()}`,
      bagQrCode: cleanCode,
      productName: prodName,
      packSize: '40 kg',
      scannedAt: 'Just now',
      pointsEarned: points,
      status: 'SUCCESS',
      locationCaptured: `${profile.lat?.toFixed(4) || '28.6448'} N, ${profile.lng?.toFixed(4) || '77.1232'} E`
    };

    setQrHistory((prev) => [newScan, ...prev]);
    setLoyaltyPoints((prev) => prev + points);
    setProfile((prev) => ({ ...prev, rewardPoints: prev.rewardPoints + points }));

    if (!isOnline) {
      setQueuedSyncCount((prev) => prev + 1);
    } else {
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
    }

    addToast('Points Credited!', `+${points} Loyalty Points added to your wallet!`, 'success');
    return { success: true, message: `Scanned successfully! +${points} points earned.`, points };
  };

  // Redeem Rewards
  const redeemReward = (rewardId: string) => {
    const reward = rewards.find((r) => r.id === rewardId);
    if (!reward) return { success: false, message: 'Reward not found.' };

    if (loyaltyPoints < reward.pointsRequired) {
      addToast('Insufficient Points', `You need ${reward.pointsRequired - loyaltyPoints} more points to claim ${reward.title}.`, 'error');
      return { success: false, message: 'Insufficient points balance.' };
    }

    setLoyaltyPoints((prev) => prev - reward.pointsRequired);
    setProfile((prev) => ({ ...prev, rewardPoints: prev.rewardPoints - reward.pointsRequired }));

    if (reward.category === 'Ledger Credit') {
      setProfile((prev) => ({
        ...prev,
        outstandingBalance: Math.max(0, prev.outstandingBalance - 10000)
      }));
    }

    confetti({ particleCount: 120, spread: 100, origin: { y: 0.5 } });
    addToast('Reward Claimed!', `Successfully claimed ${reward.title}. Details sent to sales officer.`, 'success');

    return { success: true, message: `Congratulations! ${reward.title} claim registered.` };
  };

  // Lodge Complaint
  const lodgeComplaint = (data: {
    category: ComplaintCategory;
    productName: string;
    batchNumber: string;
    invoiceNumber: string;
    affectedQuantity: string;
    description: string;
    photos: CameraPhoto[];
    location?: LocationData;
  }): Complaint => {
    const ticketNo = `BW-TCK-${Math.floor(10000 + Math.random() * 90000)}`;
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const newComplaint: Complaint = {
      id: `cmp-${Date.now()}`,
      ticketNumber: ticketNo,
      category: data.category,
      productName: data.productName,
      batchNumber: data.batchNumber,
      invoiceNumber: data.invoiceNumber,
      affectedQuantity: data.affectedQuantity,
      description: data.description,
      status: 'Open',
      createdAt: nowStr,
      updatedAt: nowStr,
      photos: data.photos,
      location: data.location,
      assignedOfficer: `${profile.salesOfficer.name} (Sales Manager)`
    };

    setComplaints((prev) => [newComplaint, ...prev]);

    if (!isOnline) {
      setQueuedSyncCount((prev) => prev + 1);
      addToast('Complaint Saved Offline', `Ticket ${ticketNo} created offline. Will submit on reconnect.`, 'warning');
    } else {
      addToast('Complaint Registered', `Ticket ${ticketNo} filed. Sales Officer ${profile.salesOfficer.name} notified.`, 'success');
    }

    return newComplaint;
  };

  // Submit Survey
  const submitSurvey = (surveyId: string, answers: Record<string, any>) => {
    const target = surveys.find((s) => s.id === surveyId);
    if (!target || target.isCompleted) return;

    setSurveys((prev) =>
      prev.map((s) => (s.id === surveyId ? { ...s, isCompleted: true } : s))
    );

    const bonus = target.pointsReward;
    setLoyaltyPoints((prev) => prev + bonus);
    setProfile((prev) => ({ ...prev, rewardPoints: prev.rewardPoints + bonus }));

    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    addToast('Survey Completed!', `Thank you for feedback! +${bonus} Bonus Points credited.`, 'success');
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const unreadNotificationCount = notifications.filter((n) => !n.isRead).length;

  // Camera Helper
  const openCamera = (onCapture: (photo: CameraPhoto) => void) => {
    setOnPhotoCapturedCallback(() => onCapture);
    setIsCameraOpen(true);
  };

  const closeCamera = () => {
    setIsCameraOpen(false);
    setOnPhotoCapturedCallback(null);
  };

  // Location Helper
  const openLocationModal = (onAcquired: (loc: LocationData) => void) => {
    setOnLocationAcquiredCallback(() => onAcquired);
    setIsLocationModalOpen(true);
  };

  const closeLocationModal = () => {
    setIsLocationModalOpen(false);
    setOnLocationAcquiredCallback(null);
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        viewMode,
        setViewMode,
        isMobilePreview,
        isActualMobile,
        language,
        setLanguage,
        t,
        isAuthenticated,
        login,
        logout,
        isSignOutModalOpen,
        setIsSignOutModalOpen,
        confirmSignOut,
        isRegisteringFromLogin,
        setIsRegisteringFromLogin,
        isOnline,
        toggleOnlineStatus,
        isSessionExpired,
        setSessionExpired,
        reAuthenticate,
        queuedSyncCount,
        profile,
        updateProfile,
        products,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartTotalAmount,
        cartTotalPoints,
        orders,
        placeOrder,
        reorder,
        selectedTrackingOrder,
        setSelectedTrackingOrder,
        schemes,
        loyaltyPoints,
        qrHistory,
        rewards,
        processBagQRScan,
        redeemReward,
        complaints,
        lodgeComplaint,
        surveys,
        submitSurvey,
        notifications,
        markNotificationRead,
        unreadNotificationCount,
        isCartOpen,
        setIsCartOpen,
        isDealerMappingOpen,
        setIsDealerMappingOpen,
        isCameraOpen,
        openCamera,
        closeCamera,
        onPhotoCapturedCallback,
        isLocationModalOpen,
        openLocationModal,
        closeLocationModal,
        onLocationAcquiredCallback,
        toasts,
        addToast,
        removeToast,
        globalSearchQuery,
        setGlobalSearchQuery,
        selectedProductId,
        setSelectedProductId,
        navigateToProductDetails
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
