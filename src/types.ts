export interface Product {
  id: string;
  name: string;
  roast: 'Light Roast' | 'Medium Roast' | 'Dark Roast';
  notes: string;
  description: string;
  price: number;
  image: string;
  origin: string;
  altitude: string;
  process: string;
  roastLevel: number; // 1 to 5 representing lightness to darkness
  recommendedBrew: string;
  badge?: string;
}

export interface CartItem {
  id: string; // Combination of productId + grind + size
  product: Product;
  grind: 'Whole Bean' | 'Espresso' | 'Drip' | 'French Press';
  size: '250g' | '500g' | '1kg';
  quantity: number;
}

export interface CafeMenuItem {
  name: string;
  price: string;
  description: string;
  badge?: string;
  type: 'drink' | 'pastry';
}

export interface CafeMenuCategory {
  name: string;
  items: CafeMenuItem[];
}

export interface Workshop {
  id: string;
  title: string;
  date: string;
  time: string;
  price: number;
  description: string;
  capacity: number;
  bookedSpots: number;
}
