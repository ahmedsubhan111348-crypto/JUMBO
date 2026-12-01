import {
  BrandHighlight,
  FaqItem,
  MenuCategory,
  MenuItem,
  RestaurantConfig,
  TestimonialItem,
} from '../types/restaurant';

export const ASSETS = {
  heroBurger: '/src/assets/images/hero_cinematic_burger_1796130532944.jpg',
  aboutCraft: '/src/assets/images/about_culinary_craft_1796130533406.jpg',
  specialCombo: '/src/assets/images/five_special_combo_1796131203392.jpg',
  kababParatha: '/src/assets/images/five_kabab_paratha_1796131201241.jpg',
  zingerWrap: '/src/assets/images/five_zinger_wrap_1796131201561.jpg',
  chapliBurger: '/src/assets/images/five_chapli_burger_1796131201952.jpg',
  signatureBurger: '/src/assets/images/menu_sample_burger_1796130533780.jpg',
  crispyBurger: '/src/assets/images/menu_sample_crispy_chicken_1796130534504.jpg',
  loadedFries: '/src/assets/images/menu_sample_loaded_fries_1796130534128.jpg',
} as const;

export const FIVE_FAST_FOOD_CONFIG: RestaurantConfig = {
  name: 'JUMBO BITES RESTAURANT',
  shortName: 'JUMBO BITES',
  tagline: 'Bold Flavours. Fresh Moments. Unforgettable Taste.',
  currency: 'Rs.',
  whatsappNumber: '',
  address: null,
  mapSearchQuery: null,
  phoneDisplay: null,
  openingHours: null,
  aboutStory: {
    headline: 'MORE THAN JUST FAST FOOD.',
    lead: 'Bold Flavours. Fresh Moments. Unforgettable Taste.',
    body: 'At Jumbo Bites Restaurant, we believe great food creates unforgettable moments. From delicious burgers to mouthwatering parathas and loaded fries, every bite is made to satisfy your cravings.',
  },
  socialProfiles: {
    instagramUrl: null,
    facebookUrl: null,
  },
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {id: 'all', label: 'All Selections'},
  {id: 'combos', label: 'Signature Combos'},
  {id: 'parathas-wraps', label: 'Parathas & Wraps'},
  {id: 'sharing', label: 'Sharing Bundles'},
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '4-kabab-parathas',
    name: '4 Kabab Parathas',
    category: 'parathas-wraps',
    categoryLabel: 'Parathas & Wraps',
    description:
      'Four flaky golden griddled parathas rolled with char-seared spiced kababs and signature house sauces.',
    price: 999,
    image: ASSETS.kababParatha,
    tag: 'POPULAR CHOICE',
  },
  {
    id: 'zinger-paratha-combo',
    name: 'Zinger Paratha + Fries + Drink',
    category: 'parathas-wraps',
    categoryLabel: 'Parathas & Wraps',
    description:
      'Crispy zinger strips wrapped in a warm flaky paratha, served alongside golden seasoned fries and a chilled drink.',
    price: 550,
    image: ASSETS.kababParatha,
  },
  {
    id: '4-chapli-burgers',
    name: '4 Chapli Burgers',
    category: 'sharing',
    categoryLabel: 'Sharing Bundles',
    description:
      'Four flame-seared spiced chapli patty burgers stacked in toasted buns with crisp greens and tangy house dressing.',
    price: 999,
    image: ASSETS.chapliBurger,
  },
  {
    id: 'zinger-burger-combo',
    name: 'Zinger Burger + Fries + Drink',
    category: 'combos',
    categoryLabel: 'Signature Combos',
    description:
      'Our iconic crunchy golden zinger chicken fillet burger paired with hot crisp fries and an ice-cold drink.',
    price: 500,
    image: ASSETS.crispyBurger,
    tag: 'BEST SELLER',
    featuredOffer: true,
  },
  {
    id: 'fillet-burger-combo',
    name: 'Fillet Burger + Fries + Drink',
    category: 'combos',
    categoryLabel: 'Signature Combos',
    description:
      'Tender seared chicken fillet layered with smoky sauce on a toasted bun, complete with crisp fries and a drink.',
    price: 550,
    image: ASSETS.specialCombo,
  },
  {
    id: 'five-special-combo',
    name: 'Jumbo Special Burger + Fries + Drink',
    category: 'combos',
    categoryLabel: 'Signature Combos',
    description:
      'The flagship Jumbo Bites Restaurant burger creation with rich signature sauces, melted cheese, fries, and a cold drink.',
    price: 600,
    image: ASSETS.signatureBurger,
    tag: 'OUR SPECIAL',
    featuredOffer: true,
  },
  {
    id: '2-loaded-fries',
    name: '2 Loaded Fries',
    category: 'sharing',
    categoryLabel: 'Sharing Bundles',
    description:
      'Two generous trays of golden seasoned fries drenched in melted cheddar crema, spicy drizzle, and savoury bites.',
    price: 999,
    image: ASSETS.loadedFries,
    tag: 'BEST SELLER',
  },
  {
    id: '2-zinger-wraps',
    name: '2 Zinger Wraps',
    category: 'parathas-wraps',
    categoryLabel: 'Parathas & Wraps',
    description:
      'Two toasted tortilla wraps packed with extra-crispy zinger fillets, crisp lettuce, and smoky garlic sauce.',
    price: 999,
    image: ASSETS.zingerWrap,
  },
  {
    id: '3-fillet-burgers',
    name: '3 Fillet Burgers',
    category: 'sharing',
    categoryLabel: 'Sharing Bundles',
    description:
      'Three hearty seared fillet burgers crafted for group cravings, family tables, and late-night hangouts.',
    price: 1199,
    image: ASSETS.aboutCraft,
    featuredOffer: true,
  },
];

export const BRAND_HIGHLIGHTS: BrandHighlight[] = [
  {
    id: 'fresh-crisp',
    title: 'Fired Fresh to Order',
    subtitle: 'Kitchen Craft',
    detail:
      'Every zinger fillet, chapli patty, and flaky paratha hits the grill when you order so crunch and heat arrive intact.',
    metric: '01',
  },
  {
    id: 'signature-combos',
    title: 'Complete Meal Combos',
    subtitle: 'Burgers + Fries + Drink',
    detail:
      'Individual signature combos starting at Rs. 500 with crispy fries and a chilled drink built right in.',
    metric: '02',
  },
  {
    id: 'group-packs',
    title: 'Built for Sharing',
    subtitle: 'Value Group Bundles',
    detail:
      'Multi-item packs of 4 Kabab Parathas, 4 Chapli Burgers, 2 Loaded Fries, and 3 Fillet Burgers for friends and families.',
    metric: '03',
  },
  {
    id: 'direct-whatsapp',
    title: 'Zero-Friction Ordering',
    subtitle: 'Instant WhatsApp Checkout',
    detail:
      'Customize your cart, pick Delivery or Pickup, and send an itemized order straight to WhatsApp in one tap.',
    metric: '04',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    quote:
      'The Zinger Burger combo hits every note—super crunchy fillet, hot fries, and the house sauce ties it all together.',
    author: 'Hamza Tariq',
    context: 'Combo Regular · Delivery Order',
    favoriteItem: 'Zinger Burger + Fries + Drink',
  },
  {
    id: 'rev-2',
    quote:
      'Ordered 4 Kabab Parathas and 2 Loaded Fries for a late-night hangout. Everything arrived piping hot and generously packed.',
    author: 'Ayesha Kamran',
    context: 'Group Bundle · Pickup Order',
    favoriteItem: '4 Kabab Parathas & Loaded Fries',
  },
  {
    id: 'rev-3',
    quote:
      'Jumbo Special Burger easily beats standard fast food chains. Rich flavour, soft bun, and the WhatsApp order took seconds.',
    author: 'Saad Mahmood',
    context: 'Signature Special · Delivery Order',
    favoriteItem: 'Jumbo Special Burger + Fries + Drink',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I place an order at Jumbo Bites Restaurant?',
    answer:
      'Add any burgers, parathas, wraps, or loaded fries to your cart, open the Order drawer, choose Delivery or Pickup, and click Confirm via WhatsApp to send your itemized order.',
  },
  {
    id: 'faq-2',
    question: 'Do signature burger combos include fries and a drink?',
    answer:
      'Yes. Zinger Burger + Fries + Drink (Rs. 500), Zinger Paratha + Fries + Drink (Rs. 550), Fillet Burger + Fries + Drink (Rs. 550), and Jumbo Special Burger + Fries + Drink (Rs. 600) are complete meal combos.',
  },
  {
    id: 'faq-3',
    question: 'Which bundles are best for groups and families?',
    answer:
      'Our sharing packs—4 Kabab Parathas (Rs. 999), 4 Chapli Burgers (Rs. 999), 2 Loaded Fries (Rs. 999), 2 Zinger Wraps (Rs. 999), and 3 Fillet Burgers (Rs. 1,199)—are curated specifically for group cravings.',
  },
  {
    id: 'faq-4',
    question: 'Can I customize spice levels or add special kitchen notes?',
    answer:
      'Yes. Inside the sliding Order drawer, use the Order Notes field before tapping Confirm via WhatsApp to include spice preferences or delivery landmarks.',
  },
];
