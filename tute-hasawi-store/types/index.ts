export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'fresh' | 'skincare' | 'drinks' | 'snacks' | 'other';
  isOrganic: boolean;
  rating: number;
  reviewsCount: number;
  badges: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
