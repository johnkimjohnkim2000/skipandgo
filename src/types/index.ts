export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  cuisine: string[];
  priceRange: 1 | 2 | 3 | 4;
  address: string;
  distance: string;
  isOpen: boolean;
  promoted?: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
  dietary?: ("vegetarian" | "vegan" | "gluten-free" | "spicy")[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  restaurant: Restaurant;
  items: CartItem[];
  status: "pending" | "confirmed" | "preparing" | "ready" | "out-for-delivery" | "delivered";
  total: number;
  deliveryFee: number;
  tax: number;
  tip: number;
  createdAt: string;
  estimatedDelivery: string;
  deliveryAddress: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}
