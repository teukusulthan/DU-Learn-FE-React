import { useState, type ReactNode } from "react";
import { CartContext, type CartItem } from "./CartContext";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
  const [loadingGlobal, setLoadingGlobal] = useState(false);

  const addToCart = (p: Omit<CartItem, "qty">) => {
    setLoadingGlobal(true);
    setCartItems((prev) => {
      const exist = prev.find((x) => x.id === p.id);
      if (exist) {
        return prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { ...p, qty: 1 }];
    });
    setTimeout(() => setLoadingGlobal(false), 300);
  };

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) return removeItem(id);
    setLoadingIds((s) => new Set(s).add(id));
    setCartItems((prev) => prev.map((x) => (x.id === id ? { ...x, qty } : x)));
    setTimeout(() => {
      setLoadingIds((s) => {
        const n = new Set(s);
        n.delete(id);
        return n;
      });
    }, 300);
  };

  const removeItem = (id: number) => {
    setLoadingIds((s) => new Set(s).add(id));
    setCartItems((prev) => prev.filter((x) => x.id !== id));
    setTimeout(() => {
      setLoadingIds((s) => {
        const n = new Set(s);
        n.delete(id);
        return n;
      });
    }, 300);
  };

  const totalItems = cartItems.reduce((s, it) => s + it.qty, 0);
  const subtotal = cartItems.reduce((s, it) => s + it.qty * it.price, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQty,
        removeItem,
        loadingIds,
        loadingGlobal,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
