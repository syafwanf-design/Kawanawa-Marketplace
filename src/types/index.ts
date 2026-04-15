export interface ProductImage {
  id: string;
  url: string;
  productId: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  segment: string;
  isSold: boolean;
  views: number;
  minPrice: number;
  images?: ProductImage[];
  offers?: Offer[];
  _count?: {
    offers: number;
  };
  createdAt: Date;
}

export interface Offer {
  id: string;
  name: string;
  phone: string;
  price: number;
  productId: string;
  createdAt: Date;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  quantity: number;
}
