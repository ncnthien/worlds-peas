import { Product } from "./product";

export interface ProductWithWantity extends Product {
  quantity: number;
}

export interface Cart {
  products: ProductWithWantity[];
}

export interface OrderSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
