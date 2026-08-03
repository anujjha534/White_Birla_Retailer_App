export type ViewMode = 'fluid' | 'desktop' | 'tablet' | 'mobile';

export type ActiveTab = 
  | 'home'
  | 'catalog'
  | 'orders'
  | 'qr_loyalty'
  | 'complaints'
  | 'surveys'
  | 'profile'
  | 'locator'
  | 'coverage_calculator'
  | 'registration'
  | 'more'
  | 'language'
  | 'learning'
  | 'influencers'
  | 'notifications'
  | 'help';

export type Language = 'EN' | 'HI' | 'MR';

export type TierLevel = 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export type MappingStatus = 
  | 'Not Mapped' 
  | 'Mapping Requested' 
  | 'Under Review' 
  | 'Mapped' 
  | 'Mapping Change Requested' 
  | 'Rejected';

export interface DealerDistributor {
  id: string;
  name: string;
  partnerCode: string;
  contactPerson: string;
  mobileNumber: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  territory: string;
  mappingStatus: MappingStatus;
  mappingRequestedAt?: string;
  approvedAt?: string;
  remarks?: string;
}

export type RegistrationStatus = 
  | 'Draft' 
  | 'Submitted' 
  | 'Under Review' 
  | 'Additional Information Required' 
  | 'Approved' 
  | 'Rejected' 
  | 'Activated';

export interface RetailerRegistrationApplication {
  applicationRefNo: string;
  status: RegistrationStatus;
  submittedAt?: string;
  lastUpdatedAt?: string;
  step: number;
  basicInfo: {
    firmName: string;
    ownerName: string;
    phone: string;
    email: string;
    gstin: string;
    pan: string;
    businessType: string;
  };
  addressInfo: {
    shopAddress: string;
    city: string;
    state: string;
    pincode: string;
    territory: string;
  };
  otpVerified: boolean;
  selectedDistributorCode: string;
  selectedDistributorName: string;
  documents: {
    gstCertificate?: string;
    panCard?: string;
    storePhoto?: string;
    tradeLicense?: string;
  };
  additionalInfoRequestedReason?: string;
  reviewRemarks?: string;
}

export interface RetailerProfile {
  id: string;
  firmName: string;
  ownerName: string;
  retailerCode: string;
  gstin: string;
  tier: TierLevel;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  lat?: number;
  lng?: number;
  creditLimit: number;
  availableCredit: number;
  outstandingBalance: number;
  rewardPoints: number;
  monthlyTargetMT: number;
  achievedTargetMT: number;
  mappedDistributor?: DealerDistributor;
  salesOfficer: {
    name: string;
    phone: string;
    email: string;
    designation: string;
    photo: string;
  };
  assignedDepot: {
    name: string;
    code: string;
    city: string;
    phone: string;
  };
  kycDocuments: {
    gstCertificate: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'NOT_UPLOADED';
    tradeLicense: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'NOT_UPLOADED';
    panCard: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'NOT_UPLOADED';
    storePhoto: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'NOT_UPLOADED';
  };
}

export type ProductCategory = 
  | 'Wall Putty' 
  | 'Textures & Finishes' 
  | 'Primers & Paints' 
  | 'Tile Adhesives & Grouts' 
  | 'Waterproofing' 
  | 'White Cement';

export interface ProductPackSize {
  size: string; // e.g., '1kg', '5kg', '20kg', '40kg'
  mrp: number; // Maximum Retail Price in INR
  dealerPrice: number; // Wholesale Price to Retailer
  pointsPerPack: number;
  inStock: boolean;
  skuCode: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  description: string;
  image: string;
  badge?: string;
  packSizes: ProductPackSize[];
  features: string[];
  coveragePerKg: string; // e.g. "18 - 22 sq. ft. / kg for 2 coats"
  mixingRatio: string;
  dryingTime: string;
  tdsUrl?: string;
  applicationVideoUrl?: string;
  popularFor: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  skuCode: string;
  size: string;
  dealerPrice: number;
  mrp: number;
  quantity: number;
  pointsPerPack: number;
}

export type OrderStatus = 
  | 'Draft' 
  | 'Submitted to Dealer/Distributor' 
  | 'Accepted' 
  | 'Rejected' 
  | 'Processing' 
  | 'Partially Fulfilled' 
  | 'Completed' 
  | 'Cancelled';

export interface TrackingStep {
  status: string;
  location: string;
  timestamp: string;
  completed: boolean;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  totalPointsEarned: number;
  status: OrderStatus;
  mappedDistributor: {
    id?: string;
    name: string;
    partnerCode: string;
    contactPerson: string;
    mobileNumber: string;
    address: string;
  };
  paymentMethod: 'Credit Terms' | 'UPI' | 'Net Banking' | 'NEFT / RTGS';
  paymentStatus: 'Paid' | 'Pending Credit' | 'Overdue';
  deliveryAddress: string;
  estimatedDelivery: string;
  orderRemarks?: string;
  dealerRemarks?: string;
  rejectionReason?: string;
  transporterName?: string;
  truckNumber?: string;
  driverPhone?: string;
  eWayBillNo?: string;
  trackingHistory: TrackingStep[];
  currentLocationLat?: number;
  currentLocationLng?: number;
}

export interface SchemeOffer {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  validity: string;
  targetRequirement: string;
  rewardDescription: string;
  bannerBg: string;
  terms: string[];
  progressPercent: number;
}

export interface QRScanHistory {
  id: string;
  bagQrCode: string;
  productName: string;
  packSize: string;
  scannedAt: string;
  pointsEarned: number;
  status: 'SUCCESS' | 'DUPLICATE' | 'INVALID';
  locationCaptured?: string;
}

export interface LoyaltyRewardItem {
  id: string;
  title: string;
  category: 'Vouchers' | 'Electronics' | 'Gold & Silver' | 'Appliances' | 'Ledger Credit';
  pointsRequired: number;
  image: string;
  mrpValue: string;
  inStock: boolean;
  description: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  addressText: string;
  timestamp: string;
}

export interface CameraPhoto {
  id: string;
  dataUrl: string; // base64 photo
  capturedAt: string;
  fileName: string;
}

export type ComplaintCategory = 
  | 'Product Quality Issue' 
  | 'Transit Damage / Bag Rupture' 
  | 'Shortage in Delivery' 
  | 'Wrong Product Delivered' 
  | 'Packaging Defect' 
  | 'Billing / Invoice Dispute';

export type ComplaintStatus = 'Open' | 'Under Technical Review' | 'Inspection Scheduled' | 'Resolved' | 'Closed';

export interface Complaint {
  id: string;
  ticketNumber: string;
  category: ComplaintCategory;
  productName: string;
  batchNumber: string;
  invoiceNumber: string;
  affectedQuantity: string;
  description: string;
  status: ComplaintStatus;
  createdAt: string;
  updatedAt: string;
  photos: CameraPhoto[];
  location?: LocationData;
  assignedOfficer: string;
  resolutionNotes?: string;
}

export interface SurveyQuestion {
  id: string;
  type: 'rating' | 'single_choice' | 'text' | 'checkbox';
  question: string;
  options?: string[];
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  pointsReward: number;
  estimatedMinutes: number;
  expiresAt: string;
  isCompleted: boolean;
  questions: SurveyQuestion[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'order' | 'scheme' | 'loyalty' | 'complaint';
  isRead: boolean;
  actionTab?: ActiveTab;
}
