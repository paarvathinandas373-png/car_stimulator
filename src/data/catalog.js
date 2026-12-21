/**
 * Real-world car catalog, customization options with realistic USD pricing,
 * and country/currency conversion & regional tax data.
 */

export const COUNTRIES = [
  { id: 'US', name: 'United States', flag: '🇺🇸', currency: 'USD', taxRate: 0.08, taxLabel: 'Est. Sales Tax (8%)', importDuty: 0 },
  { id: 'IN', name: 'India', flag: '🇮🇳', currency: 'INR', taxRate: 0.28, taxLabel: 'GST + Cess (28%+)', importDuty: 0.60 },
  { id: 'GB', name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', taxRate: 0.20, taxLabel: 'VAT (20%)', importDuty: 0 },
  { id: 'DE', name: 'Germany / EU', flag: '🇩🇪', currency: 'EUR', taxRate: 0.19, taxLabel: 'MwSt / VAT (19%)', importDuty: 0 },
  { id: 'JP', name: 'Japan', flag: '🇯🇵', currency: 'JPY', taxRate: 0.10, taxLabel: 'Consumption Tax (10%)', importDuty: 0 },
  { id: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', currency: 'AED', taxRate: 0.05, taxLabel: 'VAT (5%)', importDuty: 0.05 },
  { id: 'CA', name: 'Canada', flag: '🇨🇦', currency: 'CAD', taxRate: 0.13, taxLabel: 'HST (13%)', importDuty: 0 },
  { id: 'AU', name: 'Australia', flag: '🇦🇺', currency: 'AUD', taxRate: 0.10, taxLabel: 'GST (10%)', importDuty: 0.05 },
  { id: 'CH', name: 'Switzerland', flag: '🇨🇭', currency: 'CHF', taxRate: 0.081, taxLabel: 'VAT (8.1%)', importDuty: 0 },
  { id: 'SG', name: 'Singapore', flag: '🇸🇬', currency: 'SGD', taxRate: 0.09, taxLabel: 'GST (9%)', importDuty: 0.20 },
  { id: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', currency: 'SAR', taxRate: 0.15, taxLabel: 'VAT (15%)', importDuty: 0.05 },
  { id: 'KR', name: 'South Korea', flag: '🇰🇷', currency: 'KRW', taxRate: 0.10, taxLabel: 'VAT (10%)', importDuty: 0 },
];

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, decimals: 0, locale: 'en-US' },
  INR: { code: 'INR', symbol: '₹', rate: 84.5, decimals: 0, locale: 'en-IN' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, decimals: 0, locale: 'en-GB' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, decimals: 0, locale: 'de-DE' },
  JPY: { code: 'JPY', symbol: '¥', rate: 153.5, decimals: 0, locale: 'ja-JP' },
  AED: { code: 'AED', symbol: 'د.إ', rate: 3.67, decimals: 0, locale: 'en-AE' },
  CAD: { code: 'CAD', symbol: 'C$', rate: 1.39, decimals: 0, locale: 'en-CA' },
  AUD: { code: 'AUD', symbol: 'A$', rate: 1.53, decimals: 0, locale: 'en-AU' },
  CHF: { code: 'CHF', symbol: 'CHF', rate: 0.88, decimals: 0, locale: 'de-CH' },
  SGD: { code: 'SGD', symbol: 'S$', rate: 1.34, decimals: 0, locale: 'en-SG' },
  SAR: { code: 'SAR', symbol: '﷼', rate: 3.75, decimals: 0, locale: 'en-SA' },
  KRW: { code: 'KRW', symbol: '₩', rate: 1395, decimals: 0, locale: 'ko-KR' },
};

export const CAR_BRANDS = [
  {
    id: 'porsche',
    name: 'Porsche',
    country: 'Germany',
    badge: 'DE',
    models: [
      {
        id: 'porsche-911-gt3rs',
        name: '911 GT3 RS',
        year: 2025,
        category: 'Track Supercar',
        archetype: 'porsche-coupe',
        basePriceUSD: 241300,
        defaultColor: '#d9d9d6',
        specs: { hp: '518 hp', zeroToSixty: '3.0 s', topSpeed: '184 mph', drivetrain: 'RWD • 4.0L Flat-6' },
        dims: { length: 4.57, width: 1.90, height: 1.32, wheelbase: 2.46, clearance: 0.11 },
      },
      {
        id: 'porsche-taycan-turbo-s',
        name: 'Taycan Turbo S',
        year: 2025,
        category: 'Electric GT',
        archetype: 'sport-sedan',
        basePriceUSD: 209000,
        defaultColor: '#1f4e79',
        specs: { hp: '938 hp', zeroToSixty: '2.3 s', topSpeed: '161 mph', drivetrain: 'AWD • Dual Motor EV' },
        dims: { length: 4.96, width: 1.97, height: 1.38, wheelbase: 2.90, clearance: 0.12 },
      },
    ],
  },
  {
    id: 'ferrari',
    name: 'Ferrari',
    country: 'Italy',
    badge: 'IT',
    models: [
      {
        id: 'ferrari-296-gtb',
        name: '296 GTB',
        year: 2025,
        category: 'Mid-Engine Supercar',
        archetype: 'mid-supercar',
        basePriceUSD: 342205,
        defaultColor: '#d40000',
        specs: { hp: '819 hp', zeroToSixty: '2.7 s', topSpeed: '205 mph', drivetrain: 'RWD • 3.0L V6 Hybrid' },
        dims: { length: 4.56, width: 1.96, height: 1.19, wheelbase: 2.60, clearance: 0.10 },
      },
      {
        id: 'ferrari-sf90',
        name: 'SF90 Stradale',
        year: 2024,
        category: 'Hypercar',
        archetype: 'mid-supercar',
        basePriceUSD: 528764,
        defaultColor: '#b80f0a',
        specs: { hp: '986 hp', zeroToSixty: '2.5 s', topSpeed: '211 mph', drivetrain: 'AWD • 4.0L V8 PHEV' },
        dims: { length: 4.71, width: 1.97, height: 1.19, wheelbase: 2.65, clearance: 0.10 },
      },
    ],
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini',
    country: 'Italy',
    badge: 'IT',
    models: [
      {
        id: 'lambo-revuelto',
        name: 'Revuelto',
        year: 2025,
        category: 'V12 Hypercar',
        archetype: 'wedge-supercar',
        basePriceUSD: 608358,
        defaultColor: '#ff5e00',
        specs: { hp: '1,001 hp', zeroToSixty: '2.5 s', topSpeed: '217 mph', drivetrain: 'AWD • 6.5L V12 Hybrid' },
        dims: { length: 4.95, width: 2.03, height: 1.16, wheelbase: 2.78, clearance: 0.10 },
      },
      {
        id: 'lambo-huracan-evo',
        name: 'Huracán Tecnica',
        year: 2024,
        category: 'Supercar',
        archetype: 'wedge-supercar',
        basePriceUSD: 244795,
        defaultColor: '#84bd00',
        specs: { hp: '631 hp', zeroToSixty: '3.2 s', topSpeed: '202 mph', drivetrain: 'RWD • 5.2L V10' },
        dims: { length: 4.57, width: 1.93, height: 1.17, wheelbase: 2.62, clearance: 0.10 },
      },
    ],
  },
  {
    id: 'bmw',
    name: 'BMW',
    country: 'Germany',
    badge: 'DE',
    models: [
      {
        id: 'bmw-m4-comp',
        name: 'M4 Competition',
        year: 2025,
        category: 'Sport Coupe',
        archetype: 'gt-coupe',
        basePriceUSD: 84100,
        defaultColor: '#0066b1',
        specs: { hp: '523 hp', zeroToSixty: '3.4 s', topSpeed: '180 mph', drivetrain: 'AWD • 3.0L I6 Twin-Turbo' },
        dims: { length: 4.79, width: 1.89, height: 1.39, wheelbase: 2.86, clearance: 0.12 },
      },
      {
        id: 'bmw-m5',
        name: 'M5 Sedan',
        year: 2025,
        category: 'Performance Sedan',
        archetype: 'sport-sedan',
        basePriceUSD: 119500,
        defaultColor: '#2d333b',
        specs: { hp: '717 hp', zeroToSixty: '3.4 s', topSpeed: '190 mph', drivetrain: 'AWD • 4.4L V8 Hybrid' },
        dims: { length: 5.09, width: 1.97, height: 1.51, wheelbase: 3.01, clearance: 0.13 },
      },
    ],
  },
  {
    id: 'mercedes',
    name: 'Mercedes-AMG',
    country: 'Germany',
    badge: 'DE',
    models: [
      {
        id: 'amg-gt-63',
        name: 'AMG GT 63 Coupe',
        year: 2025,
        category: 'Grand Tourer',
        archetype: 'gt-coupe',
        basePriceUSD: 175900,
        defaultColor: '#6c7278',
        specs: { hp: '577 hp', zeroToSixty: '3.1 s', topSpeed: '196 mph', drivetrain: 'AWD • 4.0L V8 Biturbo' },
        dims: { length: 4.73, width: 1.98, height: 1.35, wheelbase: 2.70, clearance: 0.11 },
      },
      {
        id: 'amg-g63',
        name: 'AMG G 63',
        year: 2025,
        category: 'Luxury Off-Road SUV',
        archetype: 'box-suv',
        basePriceUSD: 186100,
        defaultColor: '#1a1d20',
        specs: { hp: '577 hp', zeroToSixty: '4.2 s', topSpeed: '137 mph', drivetrain: '4WD • 4.0L V8 Biturbo' },
        dims: { length: 4.87, width: 1.98, height: 1.97, wheelbase: 2.89, clearance: 0.24 },
      },
    ],
  },
  {
    id: 'audi',
    name: 'Audi',
    country: 'Germany',
    badge: 'DE',
    models: [
      {
        id: 'audi-r8-v10',
        name: 'R8 V10 Performance',
        year: 2024,
        category: 'Mid-Engine Supercar',
        archetype: 'mid-supercar',
        basePriceUSD: 209700,
        defaultColor: '#5f6468',
        specs: { hp: '602 hp', zeroToSixty: '3.2 s', topSpeed: '205 mph', drivetrain: 'AWD • 5.2L V10' },
        dims: { length: 4.43, width: 1.94, height: 1.24, wheelbase: 2.65, clearance: 0.11 },
      },
      {
        id: 'audi-rs7',
        name: 'RS 7 Performance',
        year: 2025,
        category: 'Sportback',
        archetype: 'sport-sedan',
        basePriceUSD: 128800,
        defaultColor: '#1c2b39',
        specs: { hp: '621 hp', zeroToSixty: '3.3 s', topSpeed: '190 mph', drivetrain: 'AWD • 4.0L V8 Twin-Turbo' },
        dims: { length: 5.01, width: 1.95, height: 1.42, wheelbase: 2.93, clearance: 0.13 },
      },
    ],
  },
  {
    id: 'ford',
    name: 'Ford',
    country: 'USA',
    badge: 'US',
    models: [
      {
        id: 'ford-mustang-darkhorse',
        name: 'Mustang Dark Horse',
        year: 2025,
        category: 'Muscle Coupe',
        archetype: 'muscle-coupe',
        basePriceUSD: 60635,
        defaultColor: '#1e3a5f',
        specs: { hp: '500 hp', zeroToSixty: '3.7 s', topSpeed: '166 mph', drivetrain: 'RWD • 5.0L Coyote V8' },
        dims: { length: 4.82, width: 1.92, height: 1.40, wheelbase: 2.72, clearance: 0.13 },
      },
      {
        id: 'ford-gt',
        name: 'Ford GT Mk IV',
        year: 2024,
        category: 'Track Supercar',
        archetype: 'mid-supercar',
        basePriceUSD: 500000,
        defaultColor: '#0047ab',
        specs: { hp: '800 hp', zeroToSixty: '2.8 s', topSpeed: '216 mph', drivetrain: 'RWD • 3.5L EcoBoost V6' },
        dims: { length: 4.76, width: 2.00, height: 1.11, wheelbase: 2.71, clearance: 0.09 },
      },
    ],
  },
  {
    id: 'chevrolet',
    name: 'Chevrolet',
    country: 'USA',
    badge: 'US',
    models: [
      {
        id: 'chevy-corvette-z06',
        name: 'Corvette Z06',
        year: 2025,
        category: 'Mid-Engine Supercar',
        archetype: 'wedge-supercar',
        basePriceUSD: 112100,
        defaultColor: '#e6b800',
        specs: { hp: '670 hp', zeroToSixty: '2.6 s', topSpeed: '195 mph', drivetrain: 'RWD • 5.5L Flat-Plane V8' },
        dims: { length: 4.69, width: 2.03, height: 1.23, wheelbase: 2.72, clearance: 0.11 },
      },
      {
        id: 'chevy-camaro-zl1',
        name: 'Camaro ZL1 1LE',
        year: 2024,
        category: 'Muscle Coupe',
        archetype: 'muscle-coupe',
        basePriceUSD: 75395,
        defaultColor: '#c8102e',
        specs: { hp: '650 hp', zeroToSixty: '3.5 s', topSpeed: '190 mph', drivetrain: 'RWD • 6.2L Supercharged V8' },
        dims: { length: 4.78, width: 1.90, height: 1.35, wheelbase: 2.81, clearance: 0.12 },
      },
    ],
  },
  {
    id: 'nissan',
    name: 'Nissan',
    country: 'Japan',
    badge: 'JP',
    models: [
      {
        id: 'nissan-gtr-nismo',
        name: 'GT-R NISMO',
        year: 2024,
        category: 'JDM Supercar',
        archetype: 'gt-coupe',
        basePriceUSD: 221090,
        defaultColor: '#ececec',
        specs: { hp: '600 hp', zeroToSixty: '2.5 s', topSpeed: '205 mph', drivetrain: 'AWD • 3.8L V6 Twin-Turbo' },
        dims: { length: 4.71, width: 1.90, height: 1.37, wheelbase: 2.78, clearance: 0.11 },
      },
      {
        id: 'nissan-z-nismo',
        name: 'Z NISMO',
        year: 2025,
        category: 'Sports Coupe',
        archetype: 'gt-coupe',
        basePriceUSD: 65750,
        defaultColor: '#7a7e82',
        specs: { hp: '420 hp', zeroToSixty: '3.9 s', topSpeed: '168 mph', drivetrain: 'RWD • 3.0L V6 Twin-Turbo' },
        dims: { length: 4.38, width: 1.87, height: 1.32, wheelbase: 2.55, clearance: 0.12 },
      },
    ],
  },
  {
    id: 'toyota',
    name: 'Toyota',
    country: 'Japan',
    badge: 'JP',
    models: [
      {
        id: 'toyota-gr-supra',
        name: 'GR Supra 3.0',
        year: 2025,
        category: 'Sports Coupe',
        archetype: 'gt-coupe',
        basePriceUSD: 56250,
        defaultColor: '#d91e18',
        specs: { hp: '382 hp', zeroToSixty: '3.9 s', topSpeed: '155 mph', drivetrain: 'RWD • 3.0L I6 Turbo' },
        dims: { length: 4.38, width: 1.85, height: 1.29, wheelbase: 2.47, clearance: 0.12 },
      },
      {
        id: 'toyota-gr86',
        name: 'GR86 Hakone',
        year: 2025,
        category: 'Lightweight Coupe',
        archetype: 'gt-coupe',
        basePriceUSD: 29950,
        defaultColor: '#1b4d3e',
        specs: { hp: '228 hp', zeroToSixty: '6.1 s', topSpeed: '140 mph', drivetrain: 'RWD • 2.4L Flat-4' },
        dims: { length: 4.27, width: 1.78, height: 1.31, wheelbase: 2.58, clearance: 0.13 },
      },
    ],
  },
  {
    id: 'tesla',
    name: 'Tesla',
    country: 'USA',
    badge: 'US',
    models: [
      {
        id: 'tesla-model-s-plaid',
        name: 'Model S Plaid',
        year: 2025,
        category: 'Electric Performance',
        archetype: 'sport-sedan',
        basePriceUSD: 89990,
        defaultColor: '#f2f2f2',
        specs: { hp: '1,020 hp', zeroToSixty: '1.99 s', topSpeed: '200 mph', drivetrain: 'AWD • Tri-Motor EV' },
        dims: { length: 5.02, width: 1.99, height: 1.43, wheelbase: 2.96, clearance: 0.13 },
      },
      {
        id: 'tesla-cybertruck',
        name: 'Cybertruck Cyberbeast',
        year: 2025,
        category: 'Electric Pickup',
        archetype: 'cyber-truck',
        basePriceUSD: 99990,
        defaultColor: '#b7bec4',
        specs: { hp: '845 hp', zeroToSixty: '2.6 s', topSpeed: '130 mph', drivetrain: 'AWD • Tri-Motor EV' },
        dims: { length: 5.68, width: 2.03, height: 1.79, wheelbase: 3.63, clearance: 0.35 },
      },
    ],
  },
  {
    id: 'mclaren',
    name: 'McLaren',
    country: 'UK',
    badge: 'GB',
    models: [
      {
        id: 'mclaren-750s',
        name: '750S Coupe',
        year: 2025,
        category: 'Supercar',
        archetype: 'mid-supercar',
        basePriceUSD: 324000,
        defaultColor: '#ff6a00',
        specs: { hp: '740 hp', zeroToSixty: '2.7 s', topSpeed: '206 mph', drivetrain: 'RWD • 4.0L V8 Twin-Turbo' },
        dims: { length: 4.57, width: 1.93, height: 1.20, wheelbase: 2.67, clearance: 0.10 },
      },
    ],
  },
  {
    id: 'aston',
    name: 'Aston Martin',
    country: 'UK',
    badge: 'GB',
    models: [
      {
        id: 'aston-vantage',
        name: 'Vantage',
        year: 2025,
        category: 'Grand Tourer',
        archetype: 'gt-coupe',
        basePriceUSD: 191000,
        defaultColor: '#004225',
        specs: { hp: '656 hp', zeroToSixty: '3.4 s', topSpeed: '202 mph', drivetrain: 'RWD • 4.0L V8 Twin-Turbo' },
        dims: { length: 4.50, width: 1.98, height: 1.28, wheelbase: 2.71, clearance: 0.11 },
      },
    ],
  },
  {
    id: 'bugatti',
    name: 'Bugatti',
    country: 'France',
    badge: 'FR',
    models: [
      {
        id: 'bugatti-chiron',
        name: 'Chiron Super Sport',
        year: 2024,
        category: 'Hypercar',
        archetype: 'mid-supercar',
        basePriceUSD: 3825000,
        defaultColor: '#0a1f44',
        specs: { hp: '1,578 hp', zeroToSixty: '2.3 s', topSpeed: '273 mph', drivetrain: 'AWD • 8.0L W16 Quad-Turbo' },
        dims: { length: 4.54, width: 2.04, height: 1.21, wheelbase: 2.71, clearance: 0.10 },
      },
    ],
  },
];

export const PAINT_SWATCHES = [
  { id: 'rosso-corsa', name: 'Rosso Corsa', hex: '#d40000' },
  { id: 'papaya-spark', name: 'Papaya Orange', hex: '#ff5e00' },
  { id: 'giallo-orion', name: 'Giallo Yellow', hex: '#f5bd02' },
  { id: 'acid-green', name: 'Verde Mantis', hex: '#63b800' },
  { id: 'british-green', name: 'British Racing Green', hex: '#004225' },
  { id: 'yas-blue', name: 'Yas Marina Blue', hex: '#0077c8' },
  { id: 'midnight-blue', name: 'Tanzanite Blue', hex: '#0f2447' },
  { id: 'midnight-purple', name: 'Midnight Purple', hex: '#3b1557' },
  { id: 'nardo-grey', name: 'Nardo Grey', hex: '#6f7479' },
  { id: 'gt-silver', name: 'GT Silver', hex: '#c7ccd1' },
  { id: 'pearl-white', name: 'Bianco Fuji', hex: '#f0f1ee' },
  { id: 'obsidian-black', name: 'Obsidian Black', hex: '#141619' },
];

export const PAINT_FINISHES = [
  { id: 'gloss', name: 'Solid Gloss', priceUSD: 0, desc: 'Standard factory clearcoat' },
  { id: 'metallic', name: 'Metallic Flake', priceUSD: 950, desc: 'Fine metallic pigment depth' },
  { id: 'pearl', name: 'Tri-Coat Pearlescent', priceUSD: 2450, desc: 'Multi-layer iridescent sheen' },
  { id: 'matte', name: 'Satin Stealth PPF', priceUSD: 5500, desc: 'Matte paint protection film' },
  { id: 'chrome', name: 'Mirror Chrome Wrap', priceUSD: 7800, desc: 'Full liquid-metal vinyl wrap' },
];

export const LIVERY_GRAPHICS = [
  { id: 'none', name: 'Clean Factory', priceUSD: 0, desc: 'No exterior graphics' },
  { id: 'racing-stripes', name: 'Dual Le Mans Stripes', priceUSD: 1200, desc: 'Full-length hood, roof & deck stripes' },
  { id: 'side-motorsport', name: 'Side Motorsport Decals', priceUSD: 1450, desc: 'Rocker panel & quarter graphics' },
  { id: 'carbon-hood-roof', name: 'Exposed Carbon Hood & Roof', priceUSD: 4800, desc: '2x2 twill carbon fiber weave panels' },
  { id: 'two-tone', name: 'Two-Tone Aero Split', priceUSD: 2600, desc: 'Contrast roof, pillars & mirrors' },
  { id: 'camo-geo', name: 'Geometric Stealth Camo', priceUSD: 4200, desc: 'Custom polygonal vinyl wrap' },
  { id: 'cyber-grid', name: 'Cyber Neon Grid', priceUSD: 4600, desc: 'High-contrast motorsport wireframe' },
];

export const WHEEL_STYLES = [
  { id: '5-spoke', name: '5-Spoke Forged', priceUSD: 0, desc: 'Standard lightweight alloy' },
  { id: 'multi-mesh', name: 'Y-Spoke Forged Mesh', priceUSD: 3200, desc: 'BBS-style forged motorsport mesh' },
  { id: '6-spoke', name: '6-Spoke Deep Dish', priceUSD: 3800, desc: 'TE37-inspired concave forged' },
  { id: 'center-lock', name: 'Center-Lock Track', priceUSD: 5400, desc: 'Magnesium GT3 center-lock' },
  { id: 'turbofan', name: 'Carbon Aero Turbofan', priceUSD: 6500, desc: 'Le Mans brake-cooling aero disc' },
];

export const WHEEL_FINISHES = [
  { id: 'silver', name: 'Machined Silver', hex: '#d4d8dd', priceUSD: 0 },
  { id: 'black', name: 'Satin Black', hex: '#1a1c20', priceUSD: 650 },
  { id: 'gunmetal', name: 'Dark Gunmetal', hex: '#4b5158', priceUSD: 650 },
  { id: 'bronze', name: 'Matte Bronze', hex: '#8b6843', priceUSD: 950 },
  { id: 'gold', name: 'Championship Gold', hex: '#c9a13b', priceUSD: 1200 },
];

export const WHEEL_SIZES = [
  { id: 19, name: '19" Performance', scale: 0.96, priceUSD: 0 },
  { id: 20, name: '20" Staggered', scale: 1.0, priceUSD: 1100 },
  { id: 21, name: '21" Forged', scale: 1.05, priceUSD: 2400 },
  { id: 22, name: '22" Ultra-Low Profile', scale: 1.10, priceUSD: 3600 },
];

export const CALIPER_COLORS = [
  { id: 'red', name: 'Brembo Red', hex: '#d91b1b', priceUSD: 0 },
  { id: 'black', name: 'Anodized Black', hex: '#1d1f22', priceUSD: 0 },
  { id: 'yellow', name: 'Racing Yellow', hex: '#f2b705', priceUSD: 850 },
  { id: 'acid', name: 'Acid Green', hex: '#84cc16', priceUSD: 950 },
  { id: 'blue', name: 'M-Performance Blue', hex: '#1d6ce0', priceUSD: 850 },
  { id: 'ceramic-gold', name: 'Carbon-Ceramic Gold', hex: '#b88c32', priceUSD: 1400 },
];

export const AERO_SPLITTERS = [
  { id: 'stock', name: 'Factory Bumper', priceUSD: 0 },
  { id: 'carbon-lip', name: 'Carbon Fiber Front Lip', priceUSD: 1850 },
  { id: 'track-canards', name: 'Track Splitter + Canards', priceUSD: 3400 },
];

export const AERO_SPOILERS = [
  { id: 'none', name: 'Clean / Active Aero', priceUSD: 0 },
  { id: 'ducktail', name: 'Carbon Ducktail Lip', priceUSD: 1600 },
  { id: 'gt-wing', name: 'GT3 Swan-Neck Wing', priceUSD: 4500 },
];

export const AERO_SKIRTS = [
  { id: 'stock', name: 'Factory Rockers', priceUSD: 0 },
  { id: 'carbon-skirts', name: 'Carbon Aero Side Skirts', priceUSD: 1650 },
];

export const AERO_DIFFUSERS = [
  { id: 'stock', name: 'Factory Valance', priceUSD: 0 },
  { id: 'finned-carbon', name: 'Finned Carbon Diffuser', priceUSD: 2200 },
];

export const SUSPENSION_STANCE = [
  { id: 'stock', name: 'Factory Ride Height', drop: 0, priceUSD: 0 },
  { id: 'sport', name: 'Sport Lowering Springs (-20mm)', drop: 0.025, priceUSD: 1450 },
  { id: 'track', name: 'Track Coilovers (-35mm)', drop: 0.045, priceUSD: 3200 },
];

export const WINDOW_TINTS = [
  { id: 'clear', name: 'Factory Clear Glass', opacity: 0.28, color: '#a8c7d9', priceUSD: 0 },
  { id: 'light', name: 'Ceramic Tint 35%', opacity: 0.52, color: '#263038', priceUSD: 380 },
  { id: 'dark', name: 'Privacy Tint 15%', opacity: 0.74, color: '#14181c', priceUSD: 480 },
  { id: 'limo', name: 'Limo Black 5%', opacity: 0.90, color: '#090b0d', priceUSD: 580 },
];

export const HEADLIGHT_TINTS = [
  { id: 'oem', name: 'OEM Pure White', color: '#eef6ff', priceUSD: 0 },
  { id: 'yellow', name: 'GT Endurance Yellow', color: '#ffd000', priceUSD: 450 },
  { id: 'ice', name: 'Laser Ice Blue', color: '#5ce1ff', priceUSD: 650 },
];

export const EXHAUST_TIPS = [
  { id: 'chrome', name: 'Polished Stainless', priceUSD: 0 },
  { id: 'black', name: 'Gloss Black Sport', priceUSD: 850 },
  { id: 'titanium', name: 'Burnt Titanium Quad', priceUSD: 3600 },
];

export const INTERIOR_TRIMS = [
  { id: 'black', name: 'Obsidian Leather', hex: '#1c1e22', priceUSD: 0 },
  { id: 'tan', name: 'Saddle Cognac Tan', hex: '#8c4e27', priceUSD: 2400 },
  { id: 'red', name: 'Carmine Red Leather', hex: '#8f161b', priceUSD: 2800 },
  { id: 'cream', name: 'Chalk / Ivory Nappa', hex: '#d8d2c5', priceUSD: 2900 },
  { id: 'alcantara', name: 'Race Alcantara Slate', hex: '#383d45', priceUSD: 3400 },
];

export const CUSTOM_DECAL_PRICE_USD = 350;
