import { useEffect, useState } from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export function useProducts() {
  const [allProducts] = useState<Product[]>([
    { id: 1, name: "Ganti Oli", price: 60000, image: "../src/assets/oli.jpg" },
    {
      id: 2,
      name: "Ganti Filter Udara",
      price: 70000,
      image: "../src/assets/filter.jpg",
    },
    {
      id: 3,
      name: "Ganti Komstir",
      price: 200000,
      image: "../src/assets/komstir.jpg",
    },
    { id: 4, name: "Servis CVT", price: 40000, image: "../src/assets/cvt.jpg" },
    {
      id: 5,
      name: "Servis Throttle Body",
      price: 130000,
      image: "../src/assets/tb.jpg",
    },
    {
      id: 6,
      name: "Servis Injeksi",
      price: 90000,
      image: "../src/assets/injeksi.jpg",
    },
  ]);

  const [products, setProducts] = useState<Product[]>(allProducts);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [cartIds, setCartIds] = useState<number[]>([]);
  const toggleCart = (id: number) =>
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const cartItems = allProducts.filter((p) => cartIds.includes(p.id));
  const totalItems = cartItems.length;
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  useEffect(() => {
    const q = search.trim();
    if (q === "") {
      setLoading(false);
      setProducts(allProducts);
      return;
    }

    let cancelled = false;
    const timeout = setTimeout(async () => {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 500));
      const list = allProducts.filter((p) =>
        p.name.toLowerCase().includes(q.toLowerCase())
      );
      if (!cancelled) setProducts(list);
      setLoading(false);
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [search, allProducts]);

  return {
    search,
    setSearch,
    products,
    loading,
    cartIds,
    toggleCart,
    cartItems,
    totalItems,
    subtotal,
    allCount: allProducts.length,
  };
}
