export type Language = 'fr' | 'en';

export type MenuCategoryId = 'CAFE' | 'MATCHA' | 'FRUITE' | 'AUTRES' | 'SALE' | 'DESSERTS';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  note?: {
    fr: string;
    en: string;
  };
  vegan?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  badge?: {
    fr: string;
    en: string;
  };
  subtitle: {
    fr: string;
    en: string;
  };
  footerNote?: {
    fr: string;
    en: string;
  };
  items: MenuItem[];
}

export interface SignatureDrink {
  id: string;
  name: {
    fr: string;
    en: string;
  };
  tag: {
    fr: string;
    en: string;
  };
  description: {
    fr: string;
    en: string;
  };
  price: number | null;
  priceLabel?: {
    fr: string;
    en: string;
  };
  image: string;
  accent: 'matcha' | 'strawberry' | 'mango' | 'espresso';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: {
    fr: string;
    en: string;
  };
  caption: {
    fr: string;
    en: string;
  };
  tag: {
    fr: string;
    en: string;
  };
  spanClass: string;
}
