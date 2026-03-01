export const SITE_NAME = 'VendingMovers';
export const SITE_URL = 'https://vendingmovers.com';
export const PHONE = '(555) 123-4567';
export const PHONE_HREF = 'tel:+15551234567';
export const EMAIL = 'info@vendingmovers.com';
export const FORMSPREE_ID = 'xyzgbpkn'; // Replace with your Formspree form ID

export const CITIES = [
  { name: 'Miami', slug: 'miami' },
  { name: 'Orlando', slug: 'orlando' },
  { name: 'Tampa', slug: 'tampa' },
  { name: 'Jacksonville', slug: 'jacksonville' },
  { name: 'Fort Lauderdale', slug: 'fort-lauderdale' },
  { name: 'St. Petersburg', slug: 'st-petersburg' },
  { name: 'West Palm Beach', slug: 'west-palm-beach' },
] as const;

export const SERVICES = [
  {
    title: 'Local Vending Machine Moving',
    slug: 'local-moving',
    description: 'Safe and efficient vending machine relocation within your city. We handle all types of vending machines with specialized equipment.',
    icon: '🏙️',
  },
  {
    title: 'Long-Distance Vending Transport',
    slug: 'long-distance',
    description: 'Interstate and cross-state vending machine transport with climate-controlled trucks and real-time tracking.',
    icon: '🚚',
  },
  {
    title: 'Vending Machine Installation',
    slug: 'installation',
    description: 'Professional placement and setup of vending machines at new locations, including leveling, anchoring, and power connection.',
    icon: '🔧',
  },
  {
    title: 'Vending Machine Storage',
    slug: 'storage',
    description: 'Secure, climate-controlled storage facilities for vending machines between relocations or during renovations.',
    icon: '📦',
  },
] as const;
