import { 
  RetailerProfile, 
  Product, 
  SchemeOffer, 
  Order, 
  LoyaltyRewardItem, 
  QRScanHistory, 
  Complaint, 
  Survey, 
  NotificationItem,
  DealerDistributor,
  RetailerRegistrationApplication
} from '../types';
import {
  wallcarePuttyBagImage,
  excelPuttyBagImage,
  levelplastBagImage,
  texturesBagImage,
  primacoatBucketImage,
  gripmaxBagImage,
  sealsmartCanImage,
  whiteCementBagImage
} from './productAssets';

export const availableDistributors: DealerDistributor[] = [
  {
    id: 'DIST-DEL-8820',
    name: 'Shree Balaji Building Materials & Cement Corp',
    partnerCode: 'DIST-DEL-8820',
    contactPerson: 'Mahesh Balaji',
    mobileNumber: '+91 98111 22334',
    email: 'balaji.materials@gmail.com',
    address: 'Plot 12, Industrial Area Phase 1, Okhla',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110020',
    territory: 'South Delhi & Okhla Division',
    mappingStatus: 'Mapped'
  },
  {
    id: 'DIST-DEL-4410',
    name: 'North India Cement Agencies Pvt Ltd',
    partnerCode: 'DIST-DEL-4410',
    contactPerson: 'Harpreet Singh',
    mobileNumber: '+91 98711 00221',
    email: 'northindia.cement@gmail.com',
    address: 'Building 8, Main Rohtak Road, West Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110026',
    territory: 'West Delhi & Rohtak Road Corridor',
    mappingStatus: 'Not Mapped'
  },
  {
    id: 'DIST-DEL-9931',
    name: 'Jai Durga Traders & Wholesale Distributors',
    partnerCode: 'DIST-DEL-9931',
    contactPerson: 'Rameshwar Gupta',
    mobileNumber: '+91 98102 99881',
    email: 'jaidurga.traders@gmail.com',
    address: 'Block C-14, Mayapuri Industrial Area Phase II',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110064',
    territory: 'Mayapuri & Central Delhi Division',
    mappingStatus: 'Not Mapped'
  },
  {
    id: 'DIST-DEL-1102',
    name: 'Capital Building Supplies Pvt Ltd',
    partnerCode: 'DIST-DEL-1102',
    contactPerson: 'Anil Tyagi',
    mobileNumber: '+91 99100 44332',
    email: 'capital.supplies@gmail.com',
    address: 'Plot 44, Kirti Nagar Timber Market',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110015',
    territory: 'Kirti Nagar & West Delhi',
    mappingStatus: 'Not Mapped'
  }
];

export const initialRegistrationApplication: RetailerRegistrationApplication = {
  applicationRefNo: '',
  status: 'Draft',
  submittedAt: '',
  lastUpdatedAt: '',
  step: 1,
  basicInfo: {
    firmName: '',
    ownerName: '',
    phone: '',
    email: '',
    gstin: '',
    pan: '',
    businessType: ''
  },
  addressInfo: {
    shopAddress: '',
    city: '',
    state: '',
    pincode: '',
    territory: ''
  },
  otpVerified: false,
  selectedDistributorCode: '',
  selectedDistributorName: '',
  documents: {},
  reviewRemarks: ''
};

export const initialRetailerProfile: RetailerProfile = {
  id: 'RET-88421',
  firmName: 'Shree Radhey Building Materials',
  ownerName: 'Rajesh Kumar Agarwal',
  retailerCode: 'BW-DEL-8842',
  gstin: '07AAAAA0000A1Z5',
  tier: 'Platinum',
  phone: '+91 98102 34567',
  email: 'radhey.materials@gmail.com',
  address: 'Plot No. 42, Marble Market, Near Ring Road Flyover, Mansarovar Garden',
  city: 'New Delhi',
  state: 'Delhi',
  pincode: '110015',
  lat: 28.6448,
  lng: 77.1232,
  creditLimit: 1000000,
  availableCredit: 340000,
  outstandingBalance: 660000,
  rewardPoints: 14850,
  monthlyTargetMT: 50,
  achievedTargetMT: 41.5,
  mappedDistributor: availableDistributors[0],
  salesOfficer: {
    name: 'Vikram Singh Shekhawat',
    phone: '+91 98765 43210',
    email: 'vikram.shekhawat@adityabirla.com',
    designation: 'Senior Area Sales Manager',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  assignedDepot: {
    name: 'Birla White Regional C&F Depot - Okhla',
    code: 'DEP-DEL-01',
    city: 'New Delhi',
    phone: '+91 11 2681 4092'
  },
  kycDocuments: {
    gstCertificate: 'VERIFIED',
    tradeLicense: 'VERIFIED',
    panCard: 'VERIFIED',
    storePhoto: 'VERIFIED'
  }
};

export const initialProducts: Product[] = [
  {
    id: 'prod-wallcare-putty',
    name: 'Birla White WallCare Putty',
    tagline: 'India\'s No. 1 White Cement Based Wall Putty with Extra HP Polymer',
    category: 'Wall Putty',
    description: 'Birla White WallCare Putty is a white cement-based wall putty formulated with extra HP polymers to prevent flaking, resist moisture, and impart superior surface smoothness for luxury interior and exterior walls.',
    image: wallcarePuttyBagImage,
    badge: 'BESTSELLER',
    packSizes: [
      { size: '1 kg', mrp: 75, dealerPrice: 58, pointsPerPack: 5, inStock: true, skuCode: 'WCP-01K' },
      { size: '5 kg', mrp: 320, dealerPrice: 245, pointsPerPack: 20, inStock: true, skuCode: 'WCP-05K' },
      { size: '20 kg', mrp: 1150, dealerPrice: 890, pointsPerPack: 80, inStock: true, skuCode: 'WCP-20K' },
      { size: '40 kg', mrp: 1980, dealerPrice: 1540, pointsPerPack: 160, inStock: true, skuCode: 'WCP-40K' }
    ],
    features: [
      'Superior tensile adhesion strength',
      'Anti-flaking polymer technology',
      'High water repellency and moisture barrier',
      'Pure whiteness rating over 93% Hunter Whiteness'
    ],
    coveragePerKg: '18 - 22 sq. ft. / kg for 2 coats',
    mixingRatio: '35 - 40% water by weight of putty',
    dryingTime: '4 - 6 hours before sanding',
    popularFor: 'Interior and Exterior Wall Levelling before premium painting'
  },
  {
    id: 'prod-excel-putty',
    name: 'Birla White Excel Wall Putty',
    tagline: 'Water Resistant Putty with Active Germ & Fungus Shield',
    category: 'Wall Putty',
    description: 'Advanced White Cement Putty with active anti-fungal additives designed specifically for high humidity zones, coastal areas, and damp-prone exterior facades.',
    image: excelPuttyBagImage,
    badge: 'NEW FORMULA',
    packSizes: [
      { size: '20 kg', mrp: 1280, dealerPrice: 990, pointsPerPack: 95, inStock: true, skuCode: 'XCL-20K' },
      { size: '40 kg', mrp: 2150, dealerPrice: 1680, pointsPerPack: 180, inStock: true, skuCode: 'XCL-40K' }
    ],
    features: [
      'Active Anti-Microbial & Anti-Fungal shield',
      'Hydrophobic lotus effect water resistance',
      'Ultra smooth glossy base for silk emulsion paints',
      'Eliminates hairline cracks on plaster'
    ],
    coveragePerKg: '20 - 24 sq. ft. / kg for 2 coats',
    mixingRatio: '38 - 42% water by weight',
    dryingTime: '3 - 5 hours',
    popularFor: 'Damp walls, kitchens, bathrooms & coastal elevation rendering'
  },
  {
    id: 'prod-levelplast',
    name: 'Birla White Levelplast',
    tagline: 'White Cement Based Water Resistant Levelling Plaster',
    category: 'Textures & Finishes',
    description: 'Formulated to smooth out uneven concrete surfaces, brickwork undulations, and damaged plaster up to 10mm thickness in a single application.',
    image: levelplastBagImage,
    packSizes: [
      { size: '25 kg', mrp: 980, dealerPrice: 760, pointsPerPack: 70, inStock: true, skuCode: 'LVP-25K' },
      { size: '40 kg', mrp: 1490, dealerPrice: 1140, pointsPerPack: 110, inStock: true, skuCode: 'LVP-40K' }
    ],
    features: [
      'Can be applied in thick coats up to 10mm',
      'High bond strength on concrete & AAC blocks',
      'Saves primer & paint consumption by 25%',
      'No curing required post application'
    ],
    coveragePerKg: '8 - 10 sq. ft. / kg for 3mm thickness',
    mixingRatio: '25 - 30% clean water',
    dryingTime: '12 - 16 hours',
    popularFor: 'AAC Block plastering, ceiling smoothing & brick wall levelling'
  },
  {
    id: 'prod-allprotect-texture',
    name: 'Birla White AllProtect Textures',
    tagline: 'Architectural Textured Wall Finish with Designer Grain Effects',
    category: 'Textures & Finishes',
    description: 'Designer white cement textured coating offering rustic, roller, and spray patterns with high weather durability.',
    image: texturesBagImage,
    badge: 'ARCHITECT CHOICE',
    packSizes: [
      { size: '25 kg', mrp: 1650, dealerPrice: 1280, pointsPerPack: 130, inStock: true, skuCode: 'TEX-25K' }
    ],
    features: [
      'Creates Scratch, Matt, Bubble & Spray textures',
      'UV resistant non-yellowing pigments',
      'Breathes moisture without cracking',
      'Over 100+ tinted color shade options'
    ],
    coveragePerKg: '3.5 - 5 sq. ft. / kg depending on texture depth',
    mixingRatio: '30% water by weight',
    dryingTime: '24 hours full cure',
    popularFor: 'Commercial facade elevations, hotel lobbies & exterior accents'
  },
  {
    id: 'prod-primacoat-primer',
    name: 'Birla White PrimaCoat Primer',
    tagline: 'Cementitious Water-Based Primer with Anti-Alkaline Guard',
    category: 'Primers & Paints',
    description: 'Premium white cement based primer that bonds chemically with plaster and cement putty to stop alkali efflorescence.',
    image: primacoatBucketImage,
    packSizes: [
      { size: '1 Ltr', mrp: 210, dealerPrice: 165, pointsPerPack: 15, inStock: true, skuCode: 'PMC-01L' },
      { size: '4 Ltr', mrp: 780, dealerPrice: 610, pointsPerPack: 50, inStock: true, skuCode: 'PMC-04L' },
      { size: '10 Ltr', mrp: 1850, dealerPrice: 1420, pointsPerPack: 120, inStock: true, skuCode: 'PMC-10L' },
      { size: '20 Ltr', mrp: 3400, dealerPrice: 2650, pointsPerPack: 240, inStock: true, skuCode: 'PMC-20L' }
    ],
    features: [
      'Protects top coat paint from efflorescence chalking',
      'High opacity hiding power',
      'Fast 30-minute touch dry time',
      'Low VOC eco-certified formulation'
    ],
    coveragePerKg: '120 - 140 sq. ft. / Ltr per coat',
    mixingRatio: 'Dilute with up to 40% clean water',
    dryingTime: '30 mins touch dry, 4 hours recoat',
    popularFor: 'Undercoat for exterior acrylic emulsions & interior paints'
  },
  {
    id: 'prod-gripmax-adhesive',
    name: 'Birla White GripMax Tile Adhesive',
    tagline: 'High Performance White Polymer Modified Tile & Marble Adhesive',
    category: 'Tile Adhesives & Grouts',
    description: 'White cement polymer-modified adhesive for fixing ceramic, vitrified, glass mosaic tiles and large format marble slabs on floors and walls.',
    image: gripmaxBagImage,
    packSizes: [
      { size: '20 kg', mrp: 920, dealerPrice: 710, pointsPerPack: 65, inStock: true, skuCode: 'GMX-20K' }
    ],
    features: [
      'No vertical tile slip property',
      'Ideal for heavy vitrified & translucent white marble',
      'Water resistant & flexible bonding',
      'C1T / C2TE European standard compliant'
    ],
    coveragePerKg: '45 - 55 sq. ft. / 20kg bag at 3mm notch trowel',
    mixingRatio: '5.5 - 6.0 Ltr water per 20kg bag',
    dryingTime: '24 hours traffic ready',
    popularFor: 'Swimming pools, bathroom tiling, white Italian marble floor laying'
  },
  {
    id: 'prod-sealsmart-waterproof',
    name: 'Birla White SealSmart Waterproofing Additive',
    tagline: '3-in-1 Acrylic Polymer Latex Liquid for Cement Coatings & Slurry',
    category: 'Waterproofing',
    description: 'High solids acrylic polymer modifying latex liquid designed to enhance waterproofing, adhesion, and flexural strength of white cement & putty slurries.',
    image: sealsmartCanImage,
    packSizes: [
      { size: '1 Ltr', mrp: 380, dealerPrice: 290, pointsPerPack: 25, inStock: true, skuCode: 'SSM-01L' },
      { size: '5 Ltr', mrp: 1750, dealerPrice: 1350, pointsPerPack: 110, inStock: true, skuCode: 'SSM-05L' },
      { size: '20 Ltr', mrp: 6500, dealerPrice: 4950, pointsPerPack: 420, inStock: true, skuCode: 'SSM-20L' }
    ],
    features: [
      'Improves tensile & flexural bond strength by 300%',
      'Eliminates water seepage in parapet walls & terraces',
      'Fights saltpetre efflorescence',
      'Non-corrosive to reinforcing steel'
    ],
    coveragePerKg: '40 - 50 sq. ft. / Ltr for 2 slurry coats',
    mixingRatio: '1 Ltr SealSmart + 2kg White Cement + 500ml water',
    dryingTime: '4 - 6 hours between coats',
    popularFor: 'Roof terrace waterproofing, parapets, basements & water tanks'
  },
  {
    id: 'prod-everwhite-cement',
    name: 'Birla White Decorative White Cement',
    tagline: 'The Gold Standard White Cement with 89%+ Whiteness Rating',
    category: 'White Cement',
    description: 'Pure white Portland cement manufactured with advanced Japanese technology for terrazzo flooring, tile grouting, wall cladding, and architectural casts.',
    image: whiteCementBagImage,
    packSizes: [
      { size: '1 kg', mrp: 55, dealerPrice: 42, pointsPerPack: 4, inStock: true, skuCode: 'BWC-01K' },
      { size: '5 kg', mrp: 240, dealerPrice: 185, pointsPerPack: 16, inStock: true, skuCode: 'BWC-05K' },
      { size: '25 kg', mrp: 950, dealerPrice: 720, pointsPerPack: 65, inStock: true, skuCode: 'BWC-25K' },
      { size: '50 kg', mrp: 1750, dealerPrice: 1360, pointsPerPack: 130, inStock: true, skuCode: 'BWC-50K' }
    ],
    features: [
      'High compressive strength exceeding 60 MPa',
      'Ultra fine particle size distribution',
      'Perfect color fastness when blended with inorganic pigments',
      'Resists harsh weather condition wear'
    ],
    coveragePerKg: '15 - 18 sq. ft. / kg for cement wash',
    mixingRatio: '40 - 50% water by weight',
    dryingTime: 'Curing with water recommended for 3-5 days',
    popularFor: 'Mosaic tiles, garden sculptures, white cement wash & marble grouting'
  }
];

export const initialSchemes: SchemeOffer[] = [
  {
    id: 'sch-monsoon-dhamaka',
    title: 'Monsoon Dhamaka Scheme 2026',
    subtitle: 'Earn 2X Loyalty Points + Guaranteed Gold Coin Coupon',
    category: 'Volume Bonus',
    badge: 'EXPIRING IN 12 DAYS',
    validity: '01 Aug 2026 - 31 Aug 2026',
    targetRequirement: 'Lift 15 MT of Birla White WallCare Putty 40kg',
    rewardDescription: 'Double Loyalty Points on every bag + 1 Assured Scratch Card containing up to 2g Gold Coin voucher',
    bannerBg: 'from-blue-900 via-indigo-900 to-slate-900',
    terms: [
      'Applicable only on 40kg WallCare Putty and 40kg Excel Putty bags.',
      'Invoices generated between Aug 1 and Aug 31 will be automatically counted.',
      'Reward scratch cards will be unlocked in the app within 24 hours of invoice delivery.'
    ],
    progressPercent: 78
  },
  {
    id: 'sch-level-up-league',
    title: 'LevelUp Platinum Retailer League Q3',
    subtitle: 'Qualify for European Foreign Tour or Cash Bonus of ₹2,50,000',
    category: 'Quarterly Milestone',
    badge: 'EXCLUSIVE PLATINUM',
    validity: '01 Jul 2026 - 30 Sep 2026',
    targetRequirement: '60 MT Total White Cement Solutions dispatch',
    rewardDescription: 'Fully paid 5-Day Switzerland trip or direct credit of ₹2,50,000 to retailer ledger account',
    bannerBg: 'from-amber-700 via-yellow-800 to-stone-900',
    terms: [
      'Minimum 10% contribution from Textures or Waterproofing portfolio required.',
      'Overdue outstanding balances exceeding 45 days will disqualify final rewards.'
    ],
    progressPercent: 69
  },
  {
    id: 'sch-early-bird-cash',
    title: '7-Day Early Settlement Discount',
    subtitle: 'Get Additional 2.5% Cash Discount on Invoice Amount',
    category: 'Payment Discount',
    badge: 'ALWAYS ACTIVE',
    validity: 'Round the Year',
    targetRequirement: 'Clear Depot Invoices within 7 calendar days of delivery',
    rewardDescription: 'Direct credit note issued on your ledger balance instantly upon payment realization via UPI/NEFT',
    bannerBg: 'from-emerald-900 via-teal-900 to-slate-900',
    terms: [
      'Valid for payments processed through online UPI / Net Banking in Birla White App or RTGS to designated account.',
      'Discount reflected in next monthly ledger statement.'
    ],
    progressPercent: 100
  }
];

export const initialOrders: Order[] = [
  {
    id: 'ord-993101',
    orderNumber: 'BWO-2026-993101',
    date: '2026-07-30 14:22',
    items: [
      {
        productId: 'prod-wallcare-putty',
        productName: 'Birla White WallCare Putty',
        productImage: wallcarePuttyBagImage,
        skuCode: 'WCP-40K',
        size: '40 kg',
        dealerPrice: 1540,
        mrp: 1980,
        quantity: 150,
        pointsPerPack: 160
      },
      {
        productId: 'prod-excel-putty',
        productName: 'Birla White Excel Wall Putty',
        productImage: excelPuttyBagImage,
        skuCode: 'XCL-40K',
        size: '40 kg',
        dealerPrice: 1680,
        mrp: 2150,
        quantity: 50,
        pointsPerPack: 180
      }
    ],
    totalAmount: 315000,
    totalPointsEarned: 33000,
    status: 'Processing',
    mappedDistributor: {
      id: 'DIST-DEL-8820',
      name: 'Shree Balaji Building Materials & Cement Corp',
      partnerCode: 'DIST-DEL-8820',
      contactPerson: 'Mahesh Balaji',
      mobileNumber: '+91 98111 22334',
      address: 'Plot 12, Industrial Area Phase 1, Okhla, New Delhi'
    },
    paymentMethod: 'Credit Terms',
    paymentStatus: 'Pending Credit',
    deliveryAddress: 'Shree Radhey Building Materials Warehouse, Plot 42 Mansarovar Garden, New Delhi',
    estimatedDelivery: 'Today, 05:30 PM',
    orderRemarks: 'Please deliver before 6 PM for site unloading',
    dealerRemarks: 'Order accepted by Distributor Mahesh Balaji. Truck dispatched from warehouse.',
    transporterName: 'Surya Logistics & Heavy Carriers',
    truckNumber: 'DL 01 GC 8842',
    driverPhone: '+91 98112 99011',
    eWayBillNo: 'EWB-8829-1092-4410',
    currentLocationLat: 28.6210,
    currentLocationLng: 77.1080,
    trackingHistory: [
      { status: 'Submitted to Dealer/Distributor', location: 'Retailer App', timestamp: '30 Jul, 02:22 PM', completed: true, notes: 'Routed to Shree Balaji Building Materials' },
      { status: 'Accepted by Dealer/Distributor', location: 'Okhla Partner Warehouse', timestamp: '30 Jul, 03:45 PM', completed: true, notes: 'Accepted by Mahesh Balaji. Allocated from stock.' },
      { status: 'Processing & Invoicing', location: 'Distributor Loading Bay', timestamp: '30 Jul, 06:10 PM', completed: true, notes: 'Tax Invoice #INV-2026-8812 printed' },
      { status: 'Out for Delivery', location: 'Moti Nagar Outer Ring Road', timestamp: '01 Aug, 09:15 AM', completed: true, notes: 'Truck DL 01 GC 8842 on route to store' },
      { status: 'Completed', location: 'Mansarovar Store', timestamp: 'Pending', completed: false, notes: 'Awaiting store manager POD confirmation' }
    ]
  },
  {
    id: 'ord-992850',
    orderNumber: 'BWO-2026-992850',
    date: '2026-07-20 11:05',
    items: [
      {
        productId: 'prod-levelplast',
        productName: 'Birla White Levelplast',
        productImage: levelplastBagImage,
        skuCode: 'LVP-40K',
        size: '40 kg',
        dealerPrice: 1140,
        mrp: 1490,
        quantity: 80,
        pointsPerPack: 110
      },
      {
        productId: 'prod-primacoat-primer',
        productName: 'Birla White PrimaCoat Primer',
        productImage: primacoatBucketImage,
        skuCode: 'PMC-20L',
        size: '20 Ltr',
        dealerPrice: 2650,
        mrp: 3400,
        quantity: 10,
        pointsPerPack: 240
      }
    ],
    totalAmount: 117700,
    totalPointsEarned: 11200,
    status: 'Completed',
    mappedDistributor: {
      id: 'DIST-DEL-8820',
      name: 'Shree Balaji Building Materials & Cement Corp',
      partnerCode: 'DIST-DEL-8820',
      contactPerson: 'Mahesh Balaji',
      mobileNumber: '+91 98111 22334',
      address: 'Plot 12, Industrial Area Phase 1, Okhla, New Delhi'
    },
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    deliveryAddress: 'Shree Radhey Building Materials Warehouse, Plot 42 Mansarovar Garden, New Delhi',
    estimatedDelivery: '21 Jul 2026',
    dealerRemarks: 'Order fulfilled in full. Payment received via UPI.',
    transporterName: 'North India Express Cargo',
    truckNumber: 'HR 55 AB 4912',
    eWayBillNo: 'EWB-7710-9921-3320',
    trackingHistory: [
      { status: 'Submitted to Dealer/Distributor', location: 'Retailer App', timestamp: '20 Jul, 11:05 AM', completed: true },
      { status: 'Accepted', location: 'Distributor Office', timestamp: '20 Jul, 12:00 PM', completed: true },
      { status: 'Processing', location: 'Distributor Yard', timestamp: '21 Jul, 07:00 AM', completed: true },
      { status: 'Completed', location: 'Mansarovar Store', timestamp: '21 Jul, 02:40 PM', completed: true, notes: 'POD signed by STORE MANAGER' }
    ]
  }
];

export const initialQRHistory: QRScanHistory[] = [
  {
    id: 'qr-1001',
    bagQrCode: 'BW-2026-99120-WCP40',
    productName: 'Birla White WallCare Putty 40kg',
    packSize: '40 kg',
    scannedAt: '01 Aug 2026, 10:14 AM',
    pointsEarned: 160,
    status: 'SUCCESS',
    locationCaptured: '28.6448 N, 77.1232 E (Mansarovar Store)'
  },
  {
    id: 'qr-1002',
    bagQrCode: 'BW-2026-99121-WCP40',
    productName: 'Birla White WallCare Putty 40kg',
    packSize: '40 kg',
    scannedAt: '01 Aug 2026, 10:16 AM',
    pointsEarned: 160,
    status: 'SUCCESS',
    locationCaptured: '28.6448 N, 77.1232 E'
  },
  {
    id: 'qr-1003',
    bagQrCode: 'BW-2026-88019-XCL40',
    productName: 'Birla White Excel Putty 40kg',
    packSize: '40 kg',
    scannedAt: '31 Jul 2026, 04:20 PM',
    pointsEarned: 180,
    status: 'SUCCESS'
  },
  {
    id: 'qr-1004',
    bagQrCode: 'BW-2026-99120-WCP40',
    productName: 'Birla White WallCare Putty 40kg',
    packSize: '40 kg',
    scannedAt: '31 Jul 2026, 04:22 PM',
    pointsEarned: 0,
    status: 'DUPLICATE'
  }
];

export const initialLoyaltyRewards: LoyaltyRewardItem[] = [
  {
    id: 'rew-paytm-5000',
    title: '₹5,000 Paytm Cash / UPI Wallet Transfer',
    category: 'Vouchers',
    pointsRequired: 10000,
    image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=600',
    mrpValue: '₹5,000',
    inStock: true,
    description: 'Direct instant cash transfer to your registered Paytm phone number or bank UPI VPA.'
  },
  {
    id: 'rew-samsung-tab',
    title: 'Samsung Galaxy Tab A9+ (8GB / 128GB Wi-Fi)',
    category: 'Electronics',
    pointsRequired: 28000,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400',
    mrpValue: '₹20,999',
    inStock: true,
    description: '11-inch 90Hz Display, Quad Speakers, ideal for managing store billing and stock entries.'
  },
  {
    id: 'rew-gold-coin-5g',
    title: '24K 999 Purity 5 Gram Gold Coin (Custom Birla Engraved)',
    category: 'Gold & Silver',
    pointsRequired: 65000,
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&q=80&w=400',
    mrpValue: '₹39,500',
    inStock: true,
    description: 'Certified 24 Karat gold coin with tamper-proof blister packing delivered to store.'
  },
  {
    id: 'rew-air-fryer',
    title: 'Philips Digital Air Fryer HD9252/90 4.1L',
    category: 'Appliances',
    pointsRequired: 16000,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=400',
    mrpValue: '₹11,990',
    inStock: true,
    description: 'Rapid Air technology with 7 preset touch controls.'
  },
  {
    id: 'rew-ledger-credit-10k',
    title: '₹10,000 Direct Balance Credit to Ledger Account',
    category: 'Ledger Credit',
    pointsRequired: 18000,
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400',
    mrpValue: '₹10,000',
    inStock: true,
    description: 'Redeem points directly to reduce your pending outstanding balance with Birla White depot.'
  }
];

export const initialComplaints: Complaint[] = [
  {
    id: 'cmp-2026-881',
    ticketNumber: 'BW-TCK-99812',
    category: 'Transit Damage / Bag Rupture',
    productName: 'Birla White WallCare Putty 40kg',
    batchNumber: 'BATCH-WCP-2026-07A',
    invoiceNumber: 'INV-2026-8812',
    affectedQuantity: '12 Bags',
    description: 'During truck unloading, 12 bags were found burst open at the bottom seam due to rough pallet handling by lorry staff.',
    status: 'Inspection Scheduled',
    createdAt: '2026-07-28 16:10',
    updatedAt: '2026-07-29 11:30',
    photos: [
      {
        id: 'pic-01',
        dataUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=500',
        capturedAt: '2026-07-28 16:05',
        fileName: 'bag_damage_photo1.jpg'
      }
    ],
    location: {
      latitude: 28.6448,
      longitude: 77.1232,
      accuracy: 8,
      addressText: 'Shree Radhey Building Materials, Mansarovar Garden, New Delhi',
      timestamp: '2026-07-28 16:05'
    },
    assignedOfficer: 'Rajesh Sharma (Technical Service Engineer)',
    resolutionNotes: 'Technical officer scheduled for on-site verification on 2nd August. Replacement credit note initiated.'
  }
];

export const initialSurveys: Survey[] = [
  {
    id: 'sur-monsoon-packaging',
    title: 'Monsoon Bag Moisture Protection & Handling Survey',
    description: 'Help us evaluate bag durability and moisture resistance during heavy rain dispatches.',
    pointsReward: 500,
    estimatedMinutes: 3,
    expiresAt: '2026-08-15',
    isCompleted: false,
    questions: [
      {
        id: 'q1',
        type: 'rating',
        question: 'How would you rate the moisture resistance of Birla White HDPE Laminated 40kg bags during monsoon?'
      },
      {
        id: 'q2',
        type: 'single_choice',
        question: 'Have painters or contractors reported any lumps or clumping in WallCare Putty this season?',
        options: ['No clumping reported (100% smooth)', 'Minor clumping in rare bags', 'Frequent clumping issue', 'Not sure']
      },
      {
        id: 'q3',
        type: 'text',
        question: 'What packaging improvement would you like to see for Birla White Putty bags?'
      }
    ]
  },
  {
    id: 'sur-painter-preference',
    title: 'Painter & Contractor Brand Preference Pulse',
    description: 'Share insights on top criteria painters use when selecting white putty and primers.',
    pointsReward: 350,
    estimatedMinutes: 2,
    expiresAt: '2026-08-20',
    isCompleted: false,
    questions: [
      {
        id: 'p1',
        type: 'single_choice',
        question: 'What is the primary factor driving painter preference for WallCare Putty in your town?',
        options: ['Whiteness & Finish', 'Coverage per kg', 'Ease of sanding', 'Loyalty Scheme points per bag', 'Price & Margin']
      },
      {
        id: 'p2',
        type: 'rating',
        question: 'Rate your satisfaction with Birla White Sales Officer visit frequency and support.'
      }
    ]
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-01',
    title: 'Truck DL 01 GC 8842 Dispatched!',
    message: 'Your order BWO-2026-993101 containing 200 bags has departed Okhla Depot and is on route.',
    timestamp: 'Today, 08:30 AM',
    type: 'order',
    isRead: false,
    actionTab: 'orders'
  },
  {
    id: 'notif-02',
    title: 'Monsoon Scheme Bonus Unlocked',
    message: 'You are just 3.5 MT away from unlocking the Guaranteed Gold Scratch Card reward.',
    timestamp: 'Yesterday',
    type: 'scheme',
    isRead: false,
    actionTab: 'home'
  },
  {
    id: 'notif-03',
    title: '+320 Loyalty Points Added',
    message: '2 Bag QR scans confirmed successfully. Current points balance: 14,850.',
    timestamp: '2 days ago',
    type: 'loyalty',
    isRead: true,
    actionTab: 'qr_loyalty'
  }
];

export const nearbyDepotsList = [
  {
    name: 'Birla White Regional C&F Depot - Okhla Industrial Area',
    code: 'DEP-DEL-01',
    address: 'Phase-I, Okhla Industrial Area, Near Metro Station, New Delhi - 110020',
    distance: '12.4 km',
    phone: '+91 11 2681 4092',
    manager: 'Suraj Prakash (Depot Incharge)',
    stockStatus: 'High Stock Available (All SKUs)',
    lat: 28.5355,
    lng: 77.2610
  },
  {
    name: 'Birla White Mother Depot & Logistics Hub - Gurugram',
    code: 'DEP-HR-02',
    address: 'Pataudi Road Industrial Zone, Sector 37, Gurugram, Haryana - 122004',
    distance: '24.8 km',
    phone: '+91 124 402 8810',
    manager: 'Harish Chandra',
    stockStatus: 'High Stock Available',
    lat: 28.4595,
    lng: 77.0266
  },
  {
    name: 'Birla White Super Stockist Depot - Ghaziabad',
    code: 'DEP-UP-03',
    address: 'Site-4 Industrial Area, Sahibabad, Ghaziabad, UP - 201010',
    distance: '31.2 km',
    phone: '+91 120 411 9900',
    manager: 'Anil Tyagi',
    stockStatus: 'Sufficient Stock',
    lat: 28.6692,
    lng: 77.3820
  }
];
