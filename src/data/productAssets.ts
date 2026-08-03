// Official-style SVG Data URIs for Birla White Product Packaging
// Designed with authentic branding, Aditya Birla Group emblem, signature colors, and crisp packaging typography

const createSvgDataUrl = (svgContent: string) => {
  const encoded = encodeURIComponent(svgContent.trim())
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
};

// 1. Birla White WallCare Putty (Signature Green & White Bag)
export const wallcarePuttyBagImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="wcpBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#F2F5F8"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="greenHeader" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#006837"/>
      <stop offset="50%" stop-color="#00875A"/>
      <stop offset="100%" stop-color="#00522B"/>
    </linearGradient>
    <linearGradient id="goldAccent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
    <filter id="bagShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.15"/>
    </filter>
  </defs>
  
  <!-- Outer Neutral Background -->
  <rect width="300" height="400" fill="#F8FAFC"/>
  
  <!-- Bag Container with realistic seam contours -->
  <g filter="url(#bagShadow)">
    <path d="M 45 35 Q 150 25 255 35 L 265 370 Q 150 380 35 370 Z" fill="url(#wcpBg)" stroke="#CBD5E1" stroke-width="2"/>
    <!-- Top Stitching Line -->
    <path d="M 40 42 Q 150 32 260 42" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4,3"/>
    
    <!-- Top Brand Header Block (Aditya Birla Group Red & Gold) -->
    <path d="M 46 45 L 254 45 L 252 85 Q 150 82 48 85 Z" fill="#990000"/>
    
    <!-- Aditya Birla Sunburst Emblem -->
    <circle cx="150" cy="58" r="10" fill="#FFC000"/>
    <path d="M 150 45 L 150 71 M 137 58 L 163 58 M 141 49 L 159 67 M 141 67 L 159 49" stroke="#990000" stroke-width="1.5"/>
    <text x="150" y="79" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">ADITYA BIRLA GROUP</text>
    
    <!-- Main Green Product Panel -->
    <path d="M 48 88 Q 150 85 252 88 L 256 220 Q 150 225 44 220 Z" fill="url(#greenHeader)"/>
    
    <!-- Brand Name "BIRLA WHITE" -->
    <text x="150" y="118" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">BIRLA WHITE</text>
    
    <!-- Product Name "WallCare Putty" -->
    <rect x="65" y="128" width="170" height="34" rx="6" fill="#FFFFFF"/>
    <text x="150" y="151" font-family="sans-serif" font-weight="900" font-size="18" fill="#006837" text-anchor="middle">WallCare Putty</text>
    
    <!-- Tagline & Features -->
    <text x="150" y="176" font-family="sans-serif" font-weight="800" font-size="10" fill="#FFD700" text-anchor="middle">EXTRA HP POLYMER FORMULA</text>
    <text x="150" y="193" font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFFFF" text-anchor="middle">India's No. 1 White Cement Based Putty</text>
    <text x="150" y="208" font-family="sans-serif" font-weight="600" font-size="8" fill="#E2E8F0" text-anchor="middle">Superior Whiteness &amp; Water Resistance</text>
    
    <!-- Gold Quality Seal Badge -->
    <circle cx="225" cy="255" r="22" fill="url(#goldAccent)" stroke="#D97706" stroke-width="2"/>
    <text x="225" y="252" font-family="sans-serif" font-weight="900" font-size="8" fill="#78350F" text-anchor="middle">100%</text>
    <text x="225" y="261" font-family="sans-serif" font-weight="900" font-size="7" fill="#78350F" text-anchor="middle">ORIGINAL</text>
    
    <!-- Lower Bag Details -->
    <text x="80" y="255" font-family="sans-serif" font-weight="800" font-size="11" fill="#1E293B">Net Weight: 40 kg</text>
    <text x="80" y="272" font-family="sans-serif" font-weight="600" font-size="9" fill="#64748B">For Interior &amp; Exterior Walls</text>
    
    <!-- ISO / Certification Badges -->
    <rect x="75" y="285" width="150" height="28" rx="4" fill="#E2E8F0"/>
    <text x="150" y="303" font-family="sans-serif" font-weight="700" font-size="8" fill="#334155" text-anchor="middle">ISO 9001 &amp; ISO 14001 CERTIFIED</text>
    
    <!-- Bottom Bag Crease -->
    <path d="M 40 355 Q 150 365 260 355" fill="none" stroke="#CBD5E1" stroke-width="2"/>
  </g>
</svg>
`);

// 2. Birla White Excel Wall Putty (Blue & White Bag)
export const excelPuttyBagImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="excelBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="blueHeader" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="50%" stop-color="#0080FF"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>
    <filter id="bagShadow2" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.15"/>
    </filter>
  </defs>
  
  <rect width="300" height="400" fill="#F8FAFC"/>
  
  <g filter="url(#bagShadow2)">
    <path d="M 45 35 Q 150 25 255 35 L 265 370 Q 150 380 35 370 Z" fill="url(#excelBg)" stroke="#BAE6FD" stroke-width="2"/>
    <path d="M 40 42 Q 150 32 260 42" fill="none" stroke="#7DD3FC" stroke-width="2" stroke-dasharray="4,3"/>
    
    <!-- Aditya Birla Header -->
    <path d="M 46 45 L 254 45 L 252 85 Q 150 82 48 85 Z" fill="#990000"/>
    <circle cx="150" cy="58" r="10" fill="#FFC000"/>
    <text x="150" y="79" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">ADITYA BIRLA GROUP</text>
    
    <!-- Main Blue Panel -->
    <path d="M 48 88 Q 150 85 252 88 L 256 220 Q 150 225 44 220 Z" fill="url(#blueHeader)"/>
    
    <text x="150" y="118" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">BIRLA WHITE</text>
    
    <rect x="55" y="128" width="190" height="34" rx="6" fill="#FFFFFF"/>
    <text x="150" y="151" font-family="sans-serif" font-weight="900" font-size="18" fill="#0284C7" text-anchor="middle">Excel Wall Putty</text>
    
    <text x="150" y="176" font-family="sans-serif" font-weight="800" font-size="10" fill="#BAE6FD" text-anchor="middle">ACTIVE GERM &amp; FUNGUS SHIELD</text>
    <text x="150" y="193" font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFFFF" text-anchor="middle">Water Resistant Anti-Algae Formula</text>
    
    <!-- Water droplet shield icon -->
    <circle cx="225" cy="255" r="22" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
    <text x="225" y="258" font-family="sans-serif" font-weight="900" font-size="8" fill="#FFFFFF" text-anchor="middle">WATER</text>
    <text x="225" y="267" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle">PROOF</text>
    
    <text x="80" y="255" font-family="sans-serif" font-weight="800" font-size="11" fill="#0F172A">Net Weight: 40 kg</text>
    <text x="80" y="272" font-family="sans-serif" font-weight="600" font-size="9" fill="#0369A1">For High Humidity &amp; Coastal Walls</text>
  </g>
</svg>
`);

// 3. Birla White Levelplast (Teal & Orange Bag)
export const levelplastBagImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="tealHeader" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0F766E"/>
      <stop offset="100%" stop-color="#0D9488"/>
    </linearGradient>
  </defs>
  <rect width="300" height="400" fill="#F8FAFC"/>
  <g filter="url(#bagShadow2)">
    <path d="M 45 35 Q 150 25 255 35 L 265 370 Q 150 380 35 370 Z" fill="#F0FDFA" stroke="#99F6E4" stroke-width="2"/>
    <path d="M 46 45 L 254 45 L 252 85 Q 150 82 48 85 Z" fill="#990000"/>
    <circle cx="150" cy="58" r="10" fill="#FFC000"/>
    <text x="150" y="79" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle">ADITYA BIRLA GROUP</text>
    
    <path d="M 48 88 Q 150 85 252 88 L 256 220 Q 150 225 44 220 Z" fill="url(#tealHeader)"/>
    <text x="150" y="118" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle">BIRLA WHITE</text>
    
    <rect x="60" y="128" width="180" height="34" rx="6" fill="#FF6B00"/>
    <text x="150" y="151" font-family="sans-serif" font-weight="900" font-size="18" fill="#FFFFFF" text-anchor="middle">Levelplast</text>
    
    <text x="150" y="176" font-family="sans-serif" font-weight="800" font-size="10" fill="#CCFBF1" text-anchor="middle">WHITE CEMENT LEVELLING PLASTER</text>
    <text x="150" y="193" font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFFFF" text-anchor="middle">Covers Undulations Up to 10mm</text>
    
    <text x="80" y="255" font-family="sans-serif" font-weight="800" font-size="11" fill="#0F172A">Net Weight: 40 kg</text>
    <text x="80" y="272" font-family="sans-serif" font-weight="600" font-size="9" fill="#0F766E">No Water Curing Required</text>
  </g>
</svg>
`);

// 4. Birla White AllProtect Textures (Gold / Purple Bag)
export const texturesBagImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="purpHeader" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4C1D95"/>
      <stop offset="100%" stop-color="#6D28D9"/>
    </linearGradient>
  </defs>
  <rect width="300" height="400" fill="#F8FAFC"/>
  <g filter="url(#bagShadow2)">
    <path d="M 45 35 Q 150 25 255 35 L 265 370 Q 150 380 35 370 Z" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
    <path d="M 46 45 L 254 45 L 252 85 Q 150 82 48 85 Z" fill="#990000"/>
    <circle cx="150" cy="58" r="10" fill="#FFC000"/>
    <text x="150" y="79" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle">ADITYA BIRLA GROUP</text>
    
    <path d="M 48 88 Q 150 85 252 88 L 256 220 Q 150 225 44 220 Z" fill="url(#purpHeader)"/>
    <text x="150" y="118" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle">BIRLA WHITE</text>
    
    <rect x="50" y="128" width="200" height="34" rx="6" fill="#F59E0B"/>
    <text x="150" y="151" font-family="sans-serif" font-weight="900" font-size="16" fill="#0F172A" text-anchor="middle">AllProtect Textures</text>
    
    <text x="150" y="176" font-family="sans-serif" font-weight="800" font-size="10" fill="#FDE68A" text-anchor="middle">ARCHITECTURAL TEXTURED COATING</text>
    <text x="150" y="193" font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFFFF" text-anchor="middle">100+ Custom Grain Patterns</text>
    
    <text x="80" y="255" font-family="sans-serif" font-weight="800" font-size="11" fill="#0F172A">Net Weight: 25 kg</text>
    <text x="80" y="272" font-family="sans-serif" font-weight="600" font-size="9" fill="#5B21B6">UV Weatherproof Facade Finish</text>
  </g>
</svg>
`);

// 5. Birla White PrimaCoat Primer (Bucket Packaging)
export const primacoatBucketImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="bucketGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="80%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="purpleLabel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#581C87"/>
      <stop offset="100%" stop-color="#7E22CE"/>
    </linearGradient>
  </defs>
  <rect width="300" height="400" fill="#F8FAFC"/>
  
  <!-- Bucket Handle -->
  <path d="M 60 110 Q 150 40 240 110" fill="none" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
  
  <!-- Bucket Body -->
  <g filter="url(#bagShadow2)">
    <!-- Lid -->
    <ellipse cx="150" cy="115" rx="100" ry="20" fill="#0F172A"/>
    <ellipse cx="150" cy="112" rx="98" ry="18" fill="#334155"/>
    
    <!-- Bucket Tapered Body -->
    <path d="M 52 115 L 75 350 Q 150 365 225 350 L 248 115 Z" fill="url(#bucketGrad)" stroke="#94A3B8" stroke-width="2"/>
    
    <!-- Purple Brand Label -->
    <path d="M 58 160 L 70 300 Q 150 312 230 300 L 242 160 Z" fill="url(#purpleLabel)"/>
    
    <!-- Logo & Text -->
    <path d="M 80 170 L 220 170 L 215 195 Q 150 190 85 195 Z" fill="#990000"/>
    <text x="150" y="187" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle">ADITYA BIRLA GROUP</text>
    
    <text x="150" y="222" font-family="sans-serif" font-weight="900" font-size="18" fill="#FFFFFF" text-anchor="middle">BIRLA WHITE</text>
    
    <rect x="75" y="232" width="150" height="30" rx="4" fill="#FFFFFF"/>
    <text x="150" y="253" font-family="sans-serif" font-weight="900" font-size="15" fill="#581C87" text-anchor="middle">PrimaCoat Primer</text>
    
    <text x="150" y="280" font-family="sans-serif" font-weight="800" font-size="9" fill="#E9D5FF" text-anchor="middle">ANTI-ALKALINE CEMENT PRIMER</text>
    <text x="150" y="293" font-family="sans-serif" font-weight="700" font-size="8" fill="#FFFFFF" text-anchor="middle">Volume: 20 Litres</text>
  </g>
</svg>
`);

// 6. Birla White GripMax Tile Adhesive (Amber Bag)
export const gripmaxBagImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="amberHeader" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="300" height="400" fill="#F8FAFC"/>
  <g filter="url(#bagShadow2)">
    <path d="M 45 35 Q 150 25 255 35 L 265 370 Q 150 380 35 370 Z" fill="#FEF3C7" stroke="#FDE68A" stroke-width="2"/>
    <path d="M 46 45 L 254 45 L 252 85 Q 150 82 48 85 Z" fill="#990000"/>
    <circle cx="150" cy="58" r="10" fill="#FFC000"/>
    <text x="150" y="79" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle">ADITYA BIRLA GROUP</text>
    
    <path d="M 48 88 Q 150 85 252 88 L 256 220 Q 150 225 44 220 Z" fill="url(#amberHeader)"/>
    <text x="150" y="118" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle">BIRLA WHITE</text>
    
    <rect x="55" y="128" width="190" height="34" rx="6" fill="#1E293B"/>
    <text x="150" y="151" font-family="sans-serif" font-weight="900" font-size="16" fill="#FFFFFF" text-anchor="middle">GripMax Tile Adhesive</text>
    
    <text x="150" y="176" font-family="sans-serif" font-weight="800" font-size="10" fill="#78350F" text-anchor="middle">POLYMER MODIFIED TILE &amp; MARBLE</text>
    <text x="150" y="193" font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFFFF" text-anchor="middle">Zero Vertical Tile Slip Formula</text>
    
    <text x="80" y="255" font-family="sans-serif" font-weight="800" font-size="11" fill="#0F172A">Net Weight: 20 kg</text>
    <text x="80" y="272" font-family="sans-serif" font-weight="600" font-size="9" fill="#92400E">For Vitrified &amp; Italian Marble</text>
  </g>
</svg>
`);

// 7. Birla White SealSmart Waterproofing (Container Packaging)
export const sealsmartCanImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <rect width="300" height="400" fill="#F8FAFC"/>
  <g filter="url(#bagShadow2)">
    <!-- Container Body -->
    <rect x="70" y="100" width="160" height="240" rx="20" fill="#1E3A8A" stroke="#1D4ED8" stroke-width="2"/>
    
    <!-- Cap -->
    <rect x="120" y="75" width="60" height="25" rx="5" fill="#DC2626"/>
    
    <!-- Yellow Handle -->
    <path d="M 85 100 L 85 140 M 215 100 L 215 140" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
    
    <!-- Brand Label -->
    <rect x="80" y="140" width="140" height="170" rx="8" fill="#FFFFFF"/>
    
    <path d="M 85 150 L 215 150 L 210 170 Q 150 165 90 170 Z" fill="#990000"/>
    <text x="150" y="163" font-family="sans-serif" font-weight="900" font-size="6" fill="#FFFFFF" text-anchor="middle">ADITYA BIRLA GROUP</text>
    
    <text x="150" y="192" font-family="sans-serif" font-weight="900" font-size="14" fill="#0F172A" text-anchor="middle">BIRLA WHITE</text>
    
    <rect x="90" y="202" width="120" height="26" rx="4" fill="#DC2626"/>
    <text x="150" y="220" font-family="sans-serif" font-weight="900" font-size="12" fill="#FFFFFF" text-anchor="middle">SealSmart</text>
    
    <text x="150" y="243" font-family="sans-serif" font-weight="800" font-size="8" fill="#1E3A8A" text-anchor="middle">3-IN-1 WATERPROOFING</text>
    <text x="150" y="258" font-family="sans-serif" font-weight="600" font-size="7" fill="#475569" text-anchor="middle">Acrylic Polymer Compound</text>
    <text x="150" y="285" font-family="sans-serif" font-weight="800" font-size="9" fill="#DC2626" text-anchor="middle">20 Litres Pack</text>
  </g>
</svg>
`);

// 8. Birla White Decorative White Cement (Gold & Navy Bag)
export const whiteCementBagImage = createSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="goldHeader" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#CA8A04"/>
      <stop offset="100%" stop-color="#EAB308"/>
    </linearGradient>
  </defs>
  <rect width="300" height="400" fill="#F8FAFC"/>
  <g filter="url(#bagShadow2)">
    <path d="M 45 35 Q 150 25 255 35 L 265 370 Q 150 380 35 370 Z" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
    <path d="M 46 45 L 254 45 L 252 85 Q 150 82 48 85 Z" fill="#990000"/>
    <circle cx="150" cy="58" r="10" fill="#FFC000"/>
    <text x="150" y="79" font-family="sans-serif" font-weight="900" font-size="7" fill="#FFFFFF" text-anchor="middle">ADITYA BIRLA GROUP</text>
    
    <path d="M 48 88 Q 150 85 252 88 L 256 220 Q 150 225 44 220 Z" fill="url(#goldHeader)"/>
    <text x="150" y="118" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle">BIRLA WHITE</text>
    
    <rect x="50" y="128" width="200" height="34" rx="6" fill="#0F172A"/>
    <text x="150" y="151" font-family="sans-serif" font-weight="900" font-size="15" fill="#FFFFFF" text-anchor="middle">Decorative White Cement</text>
    
    <text x="150" y="176" font-family="sans-serif" font-weight="800" font-size="10" fill="#78350F" text-anchor="middle">THE GOLD STANDARD WHITE CEMENT</text>
    <text x="150" y="193" font-family="sans-serif" font-weight="700" font-size="9" fill="#FFFFFF" text-anchor="middle">Whiteness &gt; 89% Rating</text>
    
    <text x="80" y="255" font-family="sans-serif" font-weight="800" font-size="11" fill="#0F172A">Net Weight: 50 kg</text>
    <text x="80" y="272" font-family="sans-serif" font-weight="600" font-size="9" fill="#854D0E">For Terrazzo, Grouting &amp; Sculptures</text>
  </g>
</svg>
`);
