export interface Movie {
  id: string;
  title: string;
  genre: string;
  year: number;
  rating: string;
  duration: string;
  poster: string;
  banner: string;
  director: string;
  description: string;
  badge?: string;
}

export interface Deal {
  id: string;
  title: string;
  merchant: string;
  category: 'Dining' | 'Cinema' | 'Shopping' | 'Travel' | 'Groceries';
  discount: string;
  originalPrice?: string;
  dealPrice?: string;
  pointsCost: number;
  location: string;
  image: string;
  expiry: string;
  description: string;
  rating: number;
  popular?: boolean;
}

export interface Bundle {
  id: string;
  title: string;
  tagline: string;
  movieTitle: string;
  dealTitle: string;
  pointsCost: number;
  savings: string;
  image: string;
  badge?: string;
  includedPerks: string[];
  category: string;
  popular?: boolean;
}

export interface TierInfo {
  name: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  minPoints: number;
  color: string;
  bgGradient: string;
  badgeBg: string;
  iconName: string;
  benefits: string[];
  perksMultiplier: string;
}

export const TIERS: TierInfo[] = [
  {
    name: 'Bronze',
    minPoints: 0,
    color: 'text-amber-600',
    bgGradient: 'from-amber-900/40 via-amber-950/20 to-slate-900',
    badgeBg: 'bg-amber-950/80 text-amber-400 border-amber-800/50',
    iconName: 'Shield',
    perksMultiplier: '1x Points',
    benefits: [
      'Standard HD Movie Streaming on 1 Device',
      'Access to standard We Love Deals coupons',
      '5% bonus points on deal redemptions',
      'Monthly digital newsletter & deal alerts',
    ],
  },
  {
    name: 'Silver',
    minPoints: 1000,
    color: 'text-slate-300',
    bgGradient: 'from-slate-700/40 via-slate-900 to-slate-950',
    badgeBg: 'bg-slate-800 text-slate-200 border-slate-700',
    iconName: 'Zap',
    perksMultiplier: '1.2x Points',
    benefits: [
      'Full HD 1080p Movie Streaming on 2 Devices',
      '1 Free Premium Coupon Redemption per month',
      '10% bonus points on all movie watches',
      'Priority ticket reservations at Liberty & Majestic Cinemas',
      'Exclusive Silver-only Movie Night bundles',
    ],
  },
  {
    name: 'Gold',
    minPoints: 3000,
    color: 'text-yellow-400',
    bgGradient: 'from-yellow-900/40 via-amber-950/30 to-slate-900',
    badgeBg: 'bg-yellow-950/80 text-yellow-300 border-yellow-700/50',
    iconName: 'Crown',
    perksMultiplier: '1.5x Points',
    benefits: [
      '4K Ultra HD Streaming + Dolby Atmos audio',
      '3 Concurrent screens for family sharing',
      '20% discount on all Bundle redemptions',
      'Free size upgrade at Barista & Pizza Hut partner outlets',
      'VIP Red Carpet access to Sinhala movie premieres in Colombo',
    ],
  },
  {
    name: 'Platinum',
    minPoints: 6000,
    color: 'text-cyan-400',
    bgGradient: 'from-cyan-950/50 via-slate-900 to-slate-950',
    badgeBg: 'bg-cyan-950/80 text-cyan-300 border-cyan-700/50',
    iconName: 'Award',
    perksMultiplier: '2x Points',
    benefits: [
      'Unlimited 4K HDR Streaming with offline downloads',
      '5 Concurrent screens + family profile manager',
      '50% OFF all deal points cost across Sri Lanka',
      'Free monthly Cineplex tickets + complimentary popcorn',
      'Dedicated VIP Customer Support Concierge',
    ],
  },
];

export const MOCK_MOVIES: Movie[] = [
  {
    id: 'm1',
    title: 'Gautama (ගෞතම)',
    genre: 'Historical / Drama',
    year: 2024,
    rating: '8.9/10',
    duration: '2h 15m',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80',
    banner: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80',
    director: 'Prasanna Vithanage',
    description: 'An epic tale of courage, devotion, and royal heritage set in ancient Ceylon.',
    badge: 'Thina Exclusive',
  },
  {
    id: 'm2',
    title: 'Midunu Vishwaya (මිදුණු විශ්වය)',
    genre: 'Sci-Fi / Thriller',
    year: 2023,
    rating: '8.6/10',
    duration: '1h 55m',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80',
    banner: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&q=80',
    director: 'Jayantha Chandrasiri',
    description: 'A mind-bending journey across parallel dimensions linked to ancient Sri Lankan folklore.',
    badge: 'Trending #1',
  },
  {
    id: 'm3',
    title: 'Kathuru Mithuru (කතුරු මිතුරු)',
    genre: 'Comedy / Family',
    year: 2023,
    rating: '8.4/10',
    duration: '2h 05m',
    poster: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=600&q=80',
    banner: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80',
    director: 'Giriraj Kaushalya',
    description: 'A heartwarming story of an old tailor and a barber whose rivalry turns into an unbreakable bond.',
    badge: 'Family Favorite',
  },
  {
    id: 'm4',
    title: 'Adadaraneeya Kathawa (ආදරණීය කතාව)',
    genre: 'Romance / Musical',
    year: 2024,
    rating: '8.7/10',
    duration: '2h 10m',
    poster: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=600&q=80',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80',
    director: 'Priyantha Fernando',
    description: 'A romantic musical journey through the misty hills of Nuwara Eliya and Colombo.',
    badge: 'Blockbuster',
  },
];

export const MOCK_DEALS: Deal[] = [
  {
    id: 'd1',
    title: '30% OFF Large Pan Pizza Combo',
    merchant: 'Pizza Hut Sri Lanka',
    category: 'Dining',
    discount: '30% OFF',
    originalPrice: 'LKR 3,800',
    dealPrice: 'LKR 2,660',
    pointsCost: 400,
    location: 'All Island Outlets (Colombo, Kandy, Galle)',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
    expiry: 'Valid for 30 Days',
    description: 'Get 30% off any Large Triple Cheese or BBQ Chicken Pan Pizza + 1.5L Beverage at any Pizza Hut store.',
    rating: 4.9,
    popular: true,
  },
  {
    id: 'd2',
    title: 'Buy 1 Get 1 FREE Cappuccino / Latte',
    merchant: 'Barista Sri Lanka',
    category: 'Dining',
    discount: 'BOGO FREE',
    originalPrice: 'LKR 1,250',
    dealPrice: 'LKR 625',
    pointsCost: 250,
    location: 'Colombo 03, Colombo 07, Mount Lavinia',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',
    expiry: 'Valid for 14 Days',
    description: 'Order any large hot or iced coffee and enjoy a second handcrafted beverage completely free.',
    rating: 4.8,
    popular: true,
  },
  {
    id: 'd3',
    title: 'LKR 1,000 Off Movie Tickets + Popcorn',
    merchant: 'Liberty Cineplex & Scope Cinemas',
    category: 'Cinema',
    discount: 'LKR 1,000 OFF',
    originalPrice: 'LKR 2,800',
    dealPrice: 'LKR 1,800',
    pointsCost: 500,
    location: 'Liberty Plaza & Colombo City Centre',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80',
    expiry: 'Valid for 45 Days',
    description: 'Enjoy LKR 1,000 discount on 2 Cinema tickets + 1 Large Salted Popcorn combo.',
    rating: 4.9,
    popular: true,
  },
  {
    id: 'd4',
    title: '15% OFF Monthly Grocery Shopping',
    merchant: 'Cargills FoodCity',
    category: 'Groceries',
    discount: '15% OFF',
    originalPrice: 'LKR 10,000',
    dealPrice: 'LKR 8,500',
    pointsCost: 650,
    location: 'All FoodCity Outlets Islandwide',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
    expiry: 'Valid for 60 Days',
    description: 'Save 15% on your total bill when shopping for fresh produce, dairy, and household essentials.',
    rating: 4.7,
  },
  {
    id: 'd5',
    title: '25% OFF Weekend Resort Stay in Kandy',
    merchant: 'Ceylon Luxury Retreats',
    category: 'Travel',
    discount: '25% OFF',
    originalPrice: 'LKR 32,000',
    dealPrice: 'LKR 24,000',
    pointsCost: 1200,
    location: 'Kandy & Nuwara Eliya Properties',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    expiry: 'Valid for 90 Days',
    description: 'Luxury hillside stay with complimentary breakfast for 2 adults and free tea-factory tour.',
    rating: 4.95,
  },
  {
    id: 'd6',
    title: 'LKR 1,500 Gift Voucher on Fashion',
    merchant: 'ODEL & Cotton Collection',
    category: 'Shopping',
    discount: 'LKR 1,500 VOUCHER',
    originalPrice: 'LKR 5,000',
    dealPrice: 'LKR 3,500',
    pointsCost: 750,
    location: 'Alexandra Place & One Galle Face',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    expiry: 'Valid for 30 Days',
    description: 'Redeem LKR 1,500 instant discount on apparel, footwear, and accessories.',
    rating: 4.6,
  },
];

export const MOCK_BUNDLES: Bundle[] = [
  {
    id: 'b1',
    title: 'Friday Movie Night Feast',
    tagline: '1 Month Thina Streaming + Pizza Hut 30% OFF',
    movieTitle: 'Gautama (ගෞතම)',
    dealTitle: 'Pizza Hut Large Combo 30% OFF',
    pointsCost: 650,
    savings: 'Save LKR 2,200',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    badge: 'Most Popular',
    category: 'Food & Film',
    popular: true,
    includedPerks: [
      '1 Month Thina Unlimited HD Streaming Access',
      '30% OFF Voucher for Pizza Hut Large Pan Pizza',
      '500 Bonus Thina Points credited on watch completion',
      'HD streaming on up to 2 devices simultaneously',
    ],
  },
  {
    id: 'b2',
    title: 'Weekend Binge & Coffee Pair',
    tagline: 'Sci-Fi Movie Marathon + Barista BOGO Coffee',
    movieTitle: 'Midunu Vishwaya (මිදුණු විශ්වය)',
    dealTitle: 'Barista Buy 1 Get 1 Free Espresso / Cappuccino',
    pointsCost: 450,
    savings: 'Save LKR 1,250',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
    badge: 'Best Value',
    category: 'Snacks & Chill',
    popular: true,
    includedPerks: [
      'Access to full Midunu Vishwaya Sci-Fi Trilogy',
      'Barista BOGO Drink Voucher delivered to app wallet',
      'Exclusive Behind-the-Scenes Director Commentary',
    ],
  },
  {
    id: 'b3',
    title: 'Ultimate Family Cinema Package',
    tagline: 'Thina Family VIP Pass + Liberty Cineplex Tickets',
    movieTitle: 'Kathuru Mithuru (කතුරු මිතුරු)',
    dealTitle: '2 Cinema Tickets + Large Popcorn Voucher',
    pointsCost: 950,
    savings: 'Save LKR 3,500',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    badge: 'Family Special',
    category: 'VIP Experience',
    includedPerks: [
      '3 Months Thina Premium Family Plan (4 Screens)',
      '2 Free Cinema Tickets at Liberty Plaza Colombo',
      'Free Jumbo Caramel Popcorn & Soda Combo',
      'Instant entry into Monthly Gold Tier Prize Draw',
    ],
  },
  {
    id: 'b4',
    title: 'Romantic Film Night & Hill Country Getaway',
    tagline: 'Thina Romance Collection + Ceylon Resort 25% OFF',
    movieTitle: 'Adadaraneeya Kathawa (ආදරණීය කතාව)',
    dealTitle: 'Ceylon Retreats 25% OFF Weekend Luxury Stay',
    pointsCost: 1500,
    savings: 'Save LKR 8,000',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    badge: 'Luxury Bundle',
    category: 'Travel & Film',
    includedPerks: [
      '6 Months Unlimited Thina Streaming in 4K HDR',
      '25% OFF 2-Night Stay at Kandy Luxury Villa',
      'Complimentary Romantic Candlelight Dinner Voucher',
    ],
  },
];

export const DEMO_USERS = [
  {
    name: 'Kavindu Perera',
    email: 'kavindu.p@thina.lk',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80',
    points: 2450,
    tier: 'Silver' as const,
  },
  {
    name: 'Dilini Senanayake',
    email: 'dilini.s@thina.lk',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    points: 4200,
    tier: 'Gold' as const,
  },
  {
    name: 'Roshan Fernando',
    email: 'roshan.f@thina.lk',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&q=80',
    points: 750,
    tier: 'Bronze' as const,
  },
];
