import { useEffect, useState, useMemo } from "react";
import axios from "axios";

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [cartIds, setCartIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem("cartIds");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get<Product[]>(
          "https://fakestoreapi.com/products"
        );
        setProducts(res.data);
      } catch (err) {
        setError("Gagal memuat produk");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  }, [cartIds]);

  const toggleCart = (id: number) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.title.toLowerCase().includes(q));
  }, [products, search]);

  const cartItems = useMemo(
    () => products.filter((p) => cartIds.includes(p.id)),
    [products, cartIds]
  );

  const totalItems = cartItems.length;
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return {
    search,
    setSearch,
    products: filteredProducts,
    loading,
    error,
    cartIds,
    toggleCart,
    cartItems,
    totalItems,
    subtotal,
    allCount: products.length,
  };
}
