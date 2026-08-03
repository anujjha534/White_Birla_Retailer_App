import { Language } from '../types';

export interface TranslationDictionary {
  // Brand & Shell
  adityaBirlaGroup: string;
  officialB2bPlatform: string;
  online: string;
  offline: string;
  lockSession: string;
  searchPlaceholder: string;
  pointsWallet: string;
  creditLimit: string;
  notifications: string;
  new: string;
  additionalLangsNote: string;

  // Navigation Tabs
  home: string;
  catalog: string;
  orders: string;
  qr_loyalty: string;
  complaints: string;
  surveys: string;
  profile: string;
  locator: string;
  coverage_calculator: string;
  registration: string;
  more: string;

  // Dashboard
  welcomeBack: string;
  mappedDealer: string;
  changeDealer: string;
  activeScheme: string;
  quickOrderStock: string;
  placeNewOrder: string;
  frequentlyOrdered: string;
  recentOrders: string;
  viewAllOrders: string;
  pointsBalance: string;
  redeemGifts: string;
  scanBagQr: string;
  quickActions: string;
  lodgeQualityComplaint: string;
  locateDepot: string;
  calcCoverage: string;
  latestSurveys: string;
  learningHub: string;
  viewDetails: string;
  addToCart: string;
  viewCart: string;

  // Product Catalog
  searchCatalog: string;
  allCategories: string;
  selectPackSize: string;
  mrp: string;
  dealerPrice: string;
  rewardPointsPerPack: string;
  inStock: string;
  outOfStock: string;
  productDetails: string;
  coveragePerKg: string;
  waterMixingRatio: string;
  keyFeatures: string;
  close: string;

  // Cart & Checkout
  yourStockCart: string;
  emptyCart: string;
  addProductsToCart: string;
  orderSummary: string;
  subtotal: string;
  estimatedGst: string;
  totalPayable: string;
  totalEarnedPoints: string;
  deliveryAddress: string;
  selectPaymentMethod: string;
  creditLimitPay: string;
  onlineBankPay: string;
  payOnDelivery: string;
  placeOrderNow: string;
  mappedDistributorRequired: string;

  // Orders
  orderHistory: string;
  filterStatus: string;
  allOrders: string;
  pending: string;
  confirmed: string;
  dispatching: string;
  delivered: string;
  cancelled: string;
  orderNo: string;
  orderDate: string;
  items: string;
  total: string;
  reorderBtn: string;
  trackOrderBtn: string;
  downloadInvoice: string;

  // Complaints
  lodgeComplaintTitle: string;
  category: string;
  productName: string;
  batchNo: string;
  invoiceNo: string;
  affectedQty: string;
  description: string;
  attachPhoto: string;
  submitComplaint: string;
  recentTickets: string;

  // QR Loyalty & Surveys
  qrScannerTitle: string;
  enterQrCode: string;
  scanSubmit: string;
  scanHistory: string;
  rewardCatalog: string;
  redeem: string;
  insufficientPoints: string;
  surveysTitle: string;
  takeSurvey: string;
  earnPoints: string;
  completed: string;

  // Profile & System
  profileTitle: string;
  firmName: string;
  ownerName: string;
  retailerCode: string;
  gstin: string;
  pan: string;
  phone: string;
  email: string;
  address: string;
  saveChanges: string;
  depotLocatorTitle: string;
  coverageCalcTitle: string;
  offlineModeNotice: string;
}

export const languageOptions: { code: Language; name: string; nativeName: string; isSupported: boolean }[] = [
  { code: 'EN', name: 'English', nativeName: 'English', isSupported: true },
  { code: 'HI', name: 'Hindi', nativeName: 'हिन्दी', isSupported: true },
  { code: 'MR', name: 'Marathi', nativeName: 'मराठी', isSupported: true }
];

export const translations: Record<'EN' | 'HI' | 'MR', TranslationDictionary> = {
  EN: {
    // Brand & Shell
    adityaBirlaGroup: 'ADITYA BIRLA GROUP',
    officialB2bPlatform: 'Official B2B Retailer Digital Platform',
    online: 'Online',
    offline: 'Offline',
    lockSession: 'Lock Session',
    searchPlaceholder: 'Search products, orders, schemes...',
    pointsWallet: 'Points Wallet',
    creditLimit: 'Credit Limit',
    notifications: 'Notifications',
    new: 'New',
    additionalLangsNote: 'Additional languages subject to confirmation.',

    // Navigation Tabs
    home: 'Home',
    catalog: 'Products',
    orders: 'Orders',
    qr_loyalty: 'Scan & Rewards',
    complaints: 'Complaints',
    surveys: 'Surveys',
    profile: 'Profile & Account',
    locator: 'Depots',
    coverage_calculator: 'Calculator',
    registration: 'Registration',
    more: 'More',

    // Dashboard
    welcomeBack: 'Welcome Back,',
    mappedDealer: 'Mapped Distributor:',
    changeDealer: 'Change',
    activeScheme: 'Active Scheme:',
    quickOrderStock: 'Quick Stock Order',
    placeNewOrder: 'Place New Order',
    frequentlyOrdered: 'Frequently Ordered Products',
    recentOrders: 'Recent Orders & Status',
    viewAllOrders: 'View All Orders',
    pointsBalance: 'Total Points Balance',
    redeemGifts: 'Redeem Rewards',
    scanBagQr: 'Scan Bag QR Code',
    quickActions: 'Quick Services',
    lodgeQualityComplaint: 'Lodge Quality Complaint',
    locateDepot: 'Locate Nearby Depot',
    calcCoverage: 'Calculate Material Needs',
    latestSurveys: 'Feedback & Surveys',
    learningHub: 'Retailer Learning Hub',
    viewDetails: 'View Details',
    addToCart: 'Add to Cart',
    viewCart: 'View Cart',

    // Product Catalog
    searchCatalog: 'Search catalog by name, category, or code...',
    allCategories: 'All Categories',
    selectPackSize: 'Select Pack Size:',
    mrp: 'MRP:',
    dealerPrice: 'Dealer Price:',
    rewardPointsPerPack: 'Reward Points:',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    productDetails: 'Product Specifications & Guidelines',
    coveragePerKg: 'Coverage per Kg',
    waterMixingRatio: 'Water Mixing Ratio',
    keyFeatures: 'Key Application Features',
    close: 'Close',

    // Cart & Checkout
    yourStockCart: 'Your Stock Cart',
    emptyCart: 'Your cart is empty',
    addProductsToCart: 'Explore the product catalog to add stock items.',
    orderSummary: 'Order Summary',
    subtotal: 'Subtotal Amount',
    estimatedGst: 'Estimated GST (18%)',
    totalPayable: 'Total Amount Payable',
    totalEarnedPoints: 'Total Earned Points',
    deliveryAddress: 'Delivery Address',
    selectPaymentMethod: 'Select Payment Method',
    creditLimitPay: 'Pay via Dealer Credit',
    onlineBankPay: 'Net Banking / UPI',
    payOnDelivery: 'Pay on Delivery (Credit Approval)',
    placeOrderNow: 'Confirm & Place Order',
    mappedDistributorRequired: 'Dealer mapping required before checkout',

    // Orders
    orderHistory: 'Order History & Live Tracking',
    filterStatus: 'Filter Status',
    allOrders: 'All Orders',
    pending: 'Pending',
    confirmed: 'Confirmed',
    dispatching: 'Dispatching',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    orderNo: 'Order #',
    orderDate: 'Date',
    items: 'Items',
    total: 'Total',
    reorderBtn: 'Reorder Items',
    trackOrderBtn: 'Track Shipment',
    downloadInvoice: 'Invoice PDF',

    // Complaints
    lodgeComplaintTitle: 'Lodge Quality / Service Complaint',
    category: 'Complaint Category',
    productName: 'Product Name',
    batchNo: 'Batch Number',
    invoiceNo: 'Invoice Number',
    affectedQty: 'Affected Quantity (Bags/Kgs)',
    description: 'Detailed Description',
    attachPhoto: 'Attach Photo Evidence',
    submitComplaint: 'Submit Complaint Ticket',
    recentTickets: 'Recent Complaint Tickets',

    // QR Loyalty & Surveys
    qrScannerTitle: 'Bag QR Loyalty Scan',
    enterQrCode: 'Enter or Scan Bag QR Code',
    scanSubmit: 'Submit Code',
    scanHistory: 'Scan History',
    rewardCatalog: 'Rewards Catalogue',
    redeem: 'Redeem',
    insufficientPoints: 'Insufficient Points',
    surveysTitle: 'Feedback & Market Surveys',
    takeSurvey: 'Start Survey',
    earnPoints: 'Earn Points',
    completed: 'Completed',

    // Profile & System
    profileTitle: 'Retailer Profile & Account Vault',
    firmName: 'Firm / Business Name',
    ownerName: 'Owner Name',
    retailerCode: 'Retailer Code',
    gstin: 'GSTIN',
    pan: 'PAN',
    phone: 'Phone Number',
    email: 'Email Address',
    address: 'Shop Address',
    saveChanges: 'Save Changes',
    depotLocatorTitle: 'Birla White Depot & Sales Office Locator',
    coverageCalcTitle: 'Wall Putty & Plaster Material Calculator',
    offlineModeNotice: 'Working in Offline Mode. Actions will sync automatically when online.'
  },

  HI: {
    // Brand & Shell
    adityaBirlaGroup: 'आदित्य बिड़ला ग्रुप',
    officialB2bPlatform: 'आधिकारिक B2B रिटेलर डिजिटल प्लेटफॉर्म',
    online: 'ऑनलाइन',
    offline: 'ऑफलाइन',
    lockSession: 'सत्र लॉक करें',
    searchPlaceholder: 'उत्पाद, ऑर्डर, योजनाएं खोजें...',
    pointsWallet: 'पॉइंट्स वॉलेट',
    creditLimit: 'क्रेडिट सीमा',
    notifications: 'सूचनाएं',
    new: 'नया',
    additionalLangsNote: 'अतिरिक्त भाषाएं पुष्टि के अधीन हैं।',

    // Navigation Tabs
    home: 'होम',
    catalog: 'उत्पाद कैटलॉग',
    orders: 'ऑर्डर',
    qr_loyalty: 'स्कैन और पुरस्कार',
    complaints: 'शिकायतें',
    surveys: 'सर्वेक्षण',
    profile: 'प्रोफ़ाइल और खाता',
    locator: 'डिपो',
    coverage_calculator: 'कैलकुलेटर',
    registration: 'पंजीकरण',
    more: 'अधिक',

    // Dashboard
    welcomeBack: 'स्वागत है,',
    mappedDealer: 'मैप किया गया डिस्ट्रीब्यूटर:',
    changeDealer: 'बदलें',
    activeScheme: 'सक्रिय योजना:',
    quickOrderStock: 'त्वरित स्टॉक ऑर्डर',
    placeNewOrder: 'नया ऑर्डर दें',
    frequentlyOrdered: 'अक्सर ऑर्डर किए जाने वाले उत्पाद',
    recentOrders: 'हाल के ऑर्डर और स्थिति',
    viewAllOrders: 'सभी ऑर्डर देखें',
    pointsBalance: 'कुल पॉइंट्स बैलेंस',
    redeemGifts: 'पुरस्कार भुनाएं',
    scanBagQr: 'बैग QR कोड स्कैन करें',
    quickActions: 'त्वरित सेवाएं',
    lodgeQualityComplaint: 'गुणवत्ता शिकायत दर्ज करें',
    locateDepot: 'निकटतम डिपो खोजें',
    calcCoverage: 'सामग्री की आवश्यकता का अनुमान लगाएं',
    latestSurveys: 'प्रतिक्रिया और सर्वेक्षण',
    learningHub: 'रिटेलर लर्निंग हब',
    viewDetails: 'विवरण देखें',
    addToCart: 'कार्ट में जोड़ें',
    viewCart: 'कार्ट देखें',

    // Product Catalog
    searchCatalog: 'नाम, श्रेणी या कोड द्वारा कैटलॉग खोजें...',
    allCategories: 'सभी श्रेणियां',
    selectPackSize: 'पैक का आकार चुनें:',
    mrp: 'एमआरपी:',
    dealerPrice: 'डीलर मूल्य:',
    rewardPointsPerPack: 'पुरस्कार अंक:',
    inStock: 'स्टॉक में उपलब्ध',
    outOfStock: 'स्टॉक समाप्त',
    productDetails: 'उत्पाद विवरण और दिशा-निर्देश',
    coveragePerKg: 'प्रति किग्रा कवरेज',
    waterMixingRatio: 'पानी मिलाने का अनुपात',
    keyFeatures: 'मुख्य अनुप्रयोग विशेषताएं',
    close: 'बंद करें',

    // Cart & Checkout
    yourStockCart: 'आपकी स्टॉक कार्ट',
    emptyCart: 'आपकी कार्ट खाली है',
    addProductsToCart: 'स्टॉक आइटम जोड़ने के लिए उत्पाद कैटलॉग देखें।',
    orderSummary: 'ऑर्डर सारांश',
    subtotal: 'उप-कुल राशि',
    estimatedGst: 'अनुमानित जीएसटी (18%)',
    totalPayable: 'कुल देय राशि',
    totalEarnedPoints: 'कुल अर्जित अंक',
    deliveryAddress: 'वितरण का पता',
    selectPaymentMethod: 'भुगतान विधि चुनें',
    creditLimitPay: 'डीलर क्रेडिट के माध्यम से भुगतान करें',
    onlineBankPay: 'नेट बैंकिंग / यूपीआई',
    payOnDelivery: 'डिलीवरी पर भुगतान (क्रेडिट स्वीकृति)',
    placeOrderNow: 'ऑर्डर की पुष्टि करें और ऑर्डर दें',
    mappedDistributorRequired: 'चेकआउट से पहले डीलर मैपिंग आवश्यक है',

    // Orders
    orderHistory: 'ऑर्डर इतिहास और लाइव ट्रैकिंग',
    filterStatus: 'स्थिति द्वारा फ़िल्टर करें',
    allOrders: 'सभी ऑर्डर',
    pending: 'लंबित',
    confirmed: 'पुष्टि की गई',
    dispatching: 'रवाना हो रहा है',
    delivered: 'वितरित',
    cancelled: 'रद्द',
    orderNo: 'ऑर्डर #',
    orderDate: 'दिनांक',
    items: 'सामग्री',
    total: 'कुल',
    reorderBtn: 'पुनः ऑर्डर करें',
    trackOrderBtn: 'शिपमेंट ट्रैक करें',
    downloadInvoice: 'चालान पीडीएफ',

    // Complaints
    lodgeComplaintTitle: 'गुणवत्ता / सेवा शिकायत दर्ज करें',
    category: 'शिकायत श्रेणी',
    productName: 'उत्पाद का नाम',
    batchNo: 'बैच नंबर',
    invoiceNo: 'चालान संख्या',
    affectedQty: 'प्रभावित मात्रा (बैग/किग्रा)',
    description: 'विस्तृत विवरण',
    attachPhoto: 'फोटो प्रमाण संलग्न करें',
    submitComplaint: 'शिकायत टिकट जमा करें',
    recentTickets: 'हाल के शिकायत टिकट',

    // QR Loyalty & Surveys
    qrScannerTitle: 'बैग QR वफादारी स्कैन',
    enterQrCode: 'बैग QR कोड दर्ज या स्कैन करें',
    scanSubmit: 'कोड जमा करें',
    scanHistory: 'स्कैन इतिहास',
    rewardCatalog: 'पुरस्कार कैटलॉग',
    redeem: 'भुनाएं',
    insufficientPoints: 'अपर्याप्त अंक',
    surveysTitle: 'प्रतिक्रिया और बाजार सर्वेक्षण',
    takeSurvey: 'सर्वेक्षण शुरू करें',
    earnPoints: 'अंक अर्जित करें',
    completed: 'पूरा हुआ',

    // Profile & System
    profileTitle: 'रिटेलर प्रोफ़ाइल और खाता विवरण',
    firmName: 'फर्म / व्यवसाय का नाम',
    ownerName: 'मालिक का नाम',
    retailerCode: 'रिटेलर कोड',
    gstin: 'जीएसटीIN',
    pan: 'पैन',
    phone: 'फोन नंबर',
    email: 'ईमेल पता',
    address: 'दुकान का पता',
    saveChanges: 'परिवर्तन सहेजें',
    depotLocatorTitle: 'बिरला व्हाइट डिपो और बिक्री कार्यालय खोजक',
    coverageCalcTitle: 'वॉल पुट्टी और प्लास्टर सामग्री कैलकुलेटर',
    offlineModeNotice: 'ऑफ़लाइन मोड में काम कर रहे हैं। ऑनलाइन होने पर कार्य अपने आप सिंक हो जाएंगे।'
  },

  MR: {
    // Brand & Shell
    adityaBirlaGroup: 'आदित्य बिर्ला ग्रुप',
    officialB2bPlatform: 'अधिकृत B2B रिटेलर डिजिटल प्लॅटफॉर्म',
    online: 'ऑनलाइन',
    offline: 'ऑफलाइन',
    lockSession: 'सत्राचे कुलूप लावा',
    searchPlaceholder: 'उत्पादने, ऑर्डर, योजना शोधा...',
    pointsWallet: 'पॉइंट्स वॉलेट',
    creditLimit: 'क्रेडिट मर्यादा',
    notifications: 'सूचना',
    new: 'नवीन',
    additionalLangsNote: 'अतिरिक्त भाषांच्या उपलब्धतेनुसार बदल.',

    // Navigation Tabs
    home: 'होम',
    catalog: 'उत्पादने',
    orders: 'ऑर्डर्स',
    qr_loyalty: 'स्कॅन आणि रिवॉर्ड्स',
    complaints: 'तक्रारी',
    surveys: 'सर्व्हेक्षणे',
    profile: 'प्रोफाइल आणि खाते',
    locator: 'डिपो',
    coverage_calculator: 'कॅल्क्युलेटर',
    registration: 'नोंदणी',
    more: 'अधिक',

    // Dashboard
    welcomeBack: 'पुन्हा स्वागत आहे,',
    mappedDealer: 'मॅप केलेला डिस्ट्रीब्युटर:',
    changeDealer: 'बदला',
    activeScheme: 'सक्रिय योजना:',
    quickOrderStock: 'जलद स्टॉक ऑर्डर',
    placeNewOrder: 'नवीन ऑर्डर द्या',
    frequentlyOrdered: 'वारंवार ऑर्डर केलेली उत्पादने',
    recentOrders: 'अलीकडील ऑर्डर्स व स्थिती',
    viewAllOrders: 'सर्व ऑर्डर्स पहा',
    pointsBalance: 'एकूण पॉइंट्स शिल्लक',
    redeemGifts: 'रिवॉर्ड्स मिळवा',
    scanBagQr: 'बॅग QR कोड स्कॅन करा',
    quickActions: 'जलद सेवा',
    lodgeQualityComplaint: 'गुणवत्ता तक्रार नोंदवा',
    locateDepot: 'जवळचे डिपो शोधा',
    calcCoverage: 'साहित्याची आवश्यकता मोजा',
    latestSurveys: 'प्रतिसाद व सर्व्हेक्षण',
    learningHub: 'रिटेलर लर्निंग हब',
    viewDetails: 'तपशील पहा',
    addToCart: 'कार्टमध्ये जोडा',
    viewCart: 'कार्ट पहा',

    // Product Catalog
    searchCatalog: 'नाव, वर्ग किंवा कोडद्वारे शोधा...',
    allCategories: 'सर्व श्रेणी',
    selectPackSize: 'पॅक आकार निवडा:',
    mrp: 'एमआरपी:',
    dealerPrice: 'डीलर किंमत:',
    rewardPointsPerPack: 'रिवॉर्ड पॉइंट्स:',
    inStock: 'स्टॉकमध्ये उपलब्ध',
    outOfStock: 'स्टॉक संपला',
    productDetails: 'उत्पादन तपशील व मार्गदर्शक तत्वे',
    coveragePerKg: 'प्रति किलो कव्हरेज',
    waterMixingRatio: 'पाणी मिसळण्याचे प्रमाण',
    keyFeatures: 'मुख्य वैशिष्ट्ये',
    close: 'बंद करा',

    // Cart & Checkout
    yourStockCart: 'तुमची स्टॉक कार्ट',
    emptyCart: 'तुमची कार्ट रिकामी आहे',
    addProductsToCart: 'स्टॉक जोडण्यासाठी उत्पादन कॅटलॉग पहा.',
    orderSummary: 'ऑर्डर सारांश',
    subtotal: 'उप-एकूण रक्कम',
    estimatedGst: 'अंदाजित जीएसटी (18%)',
    totalPayable: 'एकूण देय रक्कम',
    totalEarnedPoints: 'मिळवलेले एकूण पॉइंट्स',
    deliveryAddress: 'डिलिव्हरीचा पत्ता',
    selectPaymentMethod: 'पेमेंट पद्धत निवडा',
    creditLimitPay: 'डीलर क्रेडिटद्वारे पेमेंट करा',
    onlineBankPay: 'नेट बँकिंग / यूपीआय',
    payOnDelivery: 'डिलिव्हरीच्या वेळी पेमेंट (क्रेडिट मंजुरी)',
    placeOrderNow: 'ऑर्डरची पुष्टी करा आणि ऑर्डर द्या',
    mappedDistributorRequired: 'चेकआउटपूर्वी डिस्ट्रीब्युटर मॅपिंग आवश्यक आहे',

    // Orders
    orderHistory: 'ऑर्डर इतिहास आणि थेट ट्रॅकिंग',
    filterStatus: 'स्थितीनुसार फिल्टर करा',
    allOrders: 'सर्व ऑर्डर्स',
    pending: 'प्रलंबित',
    confirmed: 'पुष्टी झाली',
    dispatching: 'रवाना होत आहे',
    delivered: 'पोहोचवले',
    cancelled: 'रद्द',
    orderNo: 'ऑर्डर #',
    orderDate: 'दिनांक',
    items: 'वस्तू',
    total: 'एकूण',
    reorderBtn: 'पुन्हा ऑर्डर करा',
    trackOrderBtn: 'शिपमेंट ट्रॅक करा',
    downloadInvoice: 'इनव्हॉइस पीडीएफ',

    // Complaints
    lodgeComplaintTitle: 'गुणवत्ता / सेवा तक्रार नोंदवा',
    category: 'तक्रार श्रेणी',
    productName: 'उत्पादनाचे नाव',
    batchNo: 'बॅच नंबर',
    invoiceNo: 'इनव्हॉइस नंबर',
    affectedQty: 'प्रभावित प्रमाण (बॅग्ज/किलो)',
    description: 'सविस्तर वर्णन',
    attachPhoto: 'फोटो पुरावा जोडा',
    submitComplaint: 'तक्रार सबमिट करा',
    recentTickets: 'अलीकडील तक्रारी',

    // QR Loyalty & Surveys
    qrScannerTitle: 'बॅग QR लॉयल्टी स्कॅन',
    enterQrCode: 'बॅग QR कोड टाका किंवा स्कॅन करा',
    scanSubmit: 'कोड सबमिट करा',
    scanHistory: 'स्कॅन इतिहास',
    rewardCatalog: 'रिवॉर्ड्स कॅटलॉग',
    redeem: 'रिवॉर्ड मिळवा',
    insufficientPoints: 'अपुरे पॉइंट्स',
    surveysTitle: 'प्रतिसाद व सर्व्हेक्षणे',
    takeSurvey: 'सर्व्हेक्षण सुरू करा',
    earnPoints: 'पॉइंट्स मिळवा',
    completed: 'पूर्ण झाले',

    // Profile & System
    profileTitle: 'रिटेलर प्रोफाइल व खाते तपशील',
    firmName: 'फर्मचे / दुकानाचे नाव',
    ownerName: 'मालकाचे नाव',
    retailerCode: 'रिटेलर कोड',
    gstin: 'जीएसटी',
    pan: 'पॅन',
    phone: 'फोन नंबर',
    email: 'ईमेल पत्ता',
    address: 'दुकानाचा पत्ता',
    saveChanges: 'बदल जतन करा',
    depotLocatorTitle: 'बिरला व्हाईट डिपो व विक्री कार्यालय शोधा',
    coverageCalcTitle: 'वॉल पुट्टी आणि प्लास्टर साहित्य कॅल्क्युलेटर',
    offlineModeNotice: 'ऑफलाइन मोडमध्ये कार्यरत. ऑनलाइन आल्यावर माहिती आपोआप सिंक होईल.'
  }
};

export function getTranslation(lang: Language): TranslationDictionary {
  if (lang === 'HI') {
    return translations.HI;
  }
  if (lang === 'MR') {
    return translations.MR;
  }
  return translations.EN;
}
