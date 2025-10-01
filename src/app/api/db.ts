import { Product } from "@/app/shared/types/product";
import { Cart, OrderSummary } from "@/app/shared/types/cart";
import { DEFAULT_SHIPPING_FEE, DEFAULT_TAX } from "./cart/constants";
import path from "path";
import fs from "fs";

class Database {
  path = path.join(process.cwd(), "src/app/api/db.json");

  constructor() {}

  private readJson(): {
    products: Product[];
    cart: Cart;
  } {
    const filePath = this.path;
    const fileContent = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(fileContent);
  }

  private writeJson(data: { products: Product[]; cart: Cart }) {
    fs.writeFileSync(this.path, JSON.stringify(data, null, 2));
  }

  getProducts(): Promise<Product[]> {
    return Promise.resolve(this.readJson().products);
  }

  getCart(): Promise<Cart> {
    return Promise.resolve(this.readJson().cart);
  }

  getOrderSummary(): Promise<OrderSummary> {
    const subtotal = this.readJson().cart.products.reduce(
      (total, product) => total + product.price * product.quantity,
      0
    );

    const orderSummary: OrderSummary = {
      subtotal: subtotal,
      shipping: DEFAULT_SHIPPING_FEE,
      tax: DEFAULT_TAX,
      total: subtotal + DEFAULT_SHIPPING_FEE + DEFAULT_TAX,
    };

    return Promise.resolve(orderSummary);
  }

  addToCart(productId: number): Promise<void> {
    const db = structuredClone(this.readJson());
    const product = db.products.find((product) => product.id === productId);

    if (!product) return Promise.resolve();

    const productInCart = db.cart.products.find(
      (product) => product.id === productId
    );

    if (productInCart) {
      productInCart.quantity += 1;
    } else {
      db.cart.products.push({ ...product, quantity: 1 });
    }

    this.writeJson(db);

    return Promise.resolve();
  }

  clearCart(): Promise<void> {
    const db = structuredClone(this.readJson());
    db.cart.products = [];
    this.writeJson(db);

    console.log({ db });

    return Promise.resolve();
  }
}

export const db = new Database();
