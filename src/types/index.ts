/**
 * Represents a product category
 */
export interface Category {
  id: string;
  name: string;
  icon: string;
}

/**
 * Represents a product in the store
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  image: any;
  description: string;
  rating: number;
}

/**
 * Represents a banner shown in carousel
 */
export interface Banner {
  id: string;
  image: any;
}

/**
 * Represents an item inside the cart
 */
export interface CartItem {
  product: Product;
  quantity: number;
}
