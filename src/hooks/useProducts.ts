import { useEffect, useState } from "react";
import axios from "axios";

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

type CartRow = { id: number; qty: number };

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [cart, setCart] = useState<CartRow[]>(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? (JSON.parse(raw) as CartRow[]) : [];
    } catch {
      return [];
    }
  });

  const [loadingGlobal, setLoadingGlobal] = useState(false);
  const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get<Product[]>(
          "https://fakestoreapi.com/products"
        );
        setProducts(res.data);
      } catch {
        setError("Gagal memuat produk");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = (() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.title.toLowerCase().includes(q));
  })();

  const cartIds = cart.map((c) => c.id);

  const cartItems = cart
    .map((c) => {
      const p = products.find((x) => x.id === c.id);
      return p
        ? {
            id: p.id,
            title: p.title,
            price: p.price,
            image: p.image,
            qty: c.qty,
          }
        : null;
    })
    .filter(Boolean) as Array<{
    id: number;
    title: string;
    price: number;
    image: string;
    qty: number;
  }>;

  const totalItems = cartItems.reduce((acc, it) => acc + it.qty, 0);
  const subtotal = cartItems.reduce((acc, it) => acc + it.qty * it.price, 0);
  const allCount = products.length;

  const addToCart = (product: Product, qty = 1) => {
    setLoadingGlobal(true);
    setCart((prev) => {
      const exist = prev.find((x) => x.id === product.id);
      if (exist) {
        return prev.map((x) =>
          x.id === product.id ? { ...x, qty: x.qty + qty } : x
        );
      }
      return [...prev, { id: product.id, qty }];
    });
    setTimeout(() => setLoadingGlobal(false), 300);
  };

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) return removeItem(id);
    setLoadingIds((s) => new Set(s).add(id));
    setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty } : x)));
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
    setCart((prev) => prev.filter((x) => x.id !== id));
    setTimeout(() => {
      setLoadingIds((s) => {
        const n = new Set(s);
        n.delete(id);
        return n;
      });
    }, 300);
  };

  return {
    search,
    setSearch,
    products: filteredProducts,
    loading,
    error,
    allCount,
    cartIds,
    cartItems,
    totalItems,
    subtotal,
    addToCart,
    updateQty,
    removeItem,
    loadingGlobal,
    loadingIds,
  };
}
