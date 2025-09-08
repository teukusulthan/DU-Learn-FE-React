import { createContext } from "react";

export type CartItem = {
  id: number;
  title: string;
  price: number;
  image: string;
  qty: number;
};

export type CartContextType = {
  cartItems: CartItem[];
  addToCart: (p: Omit<CartItem, "qty">) => void;
  updateQty: (id: number, qty: number) => void;
  removeItem: (id: number) => void;
  loadingIds: Set<number>;
  loadingGlobal: boolean;
  totalItems: number;
  subtotal: number;
};

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);
