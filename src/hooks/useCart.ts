import { useProducts } from "@/hooks/useProducts";

export function useCart() {
  const {
    cartItems,
    totalItems,
    subtotal,
    addToCart,
    updateQty,
    removeItem,
    loadingGlobal,
    loadingIds,
    cartIds,
  } = useProducts();

  return {
    cartItems,
    totalItems,
    subtotal,
    addToCart,
    updateQty,
    removeItem,
    loadingGlobal,
    loadingIds,
    cartIds,
  };
}
