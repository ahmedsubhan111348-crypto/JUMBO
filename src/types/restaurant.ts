export type MenuCategoryId =
  | 'all'
  | 'combos'
  | 'parathas-wraps'
  | 'sharing';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export type MenuTag = 'BEST SELLER' | 'OUR SPECIAL' | 'POPULAR CHOICE';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  price: number;
  image: string;
  tag?: MenuTag;
  featuredOffer?: boolean;
}

export interface BrandHighlight {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  metric: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  favoriteItem: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type FulfillmentType = 'delivery' | 'pickup';

export interface RestaurantConfig {
  name: string;
  shortName: string;
  tagline: string;
  currency: string;
  /** Set digits only with country code, e.g. "923001234567". Empty string opens WhatsApp compose screen. */
  whatsappNumber: string;
  /** Configurable verified address. Leave null until branch location is finalized. */
  address: string | null;
  /** Configurable Google Maps search query. Leave null to render the configurable Maps placeholder. */
  mapSearchQuery: string | null;
  /** Configurable verified phone number string. */
  phoneDisplay: string | null;
  /** Configurable verified opening hours string. */
  openingHours: string | null;
  /** Configurable about narrative copy. */
  aboutStory: {
    headline: string;
    lead: string;
    body: string;
  };
  /** Configurable social profiles. Null URLs omit dead links cleanly. */
  socialProfiles: {
    instagramUrl: string | null;
    facebookUrl: string | null;
  };
}
