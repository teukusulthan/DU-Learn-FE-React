import { useState } from "react";
import ProductCard from "./components/ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function App() {
  const [products] = useState<Product[]>([
    {
      id: 1,
      name: "Ganti Oli",
      price: 60000,
      image: "../src/assets/oli.jpg",
    },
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
    {
      id: 4,
      name: "Servis CVT",
      price: 40000,
      image: "../src/assets/cvt.jpg",
    },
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

  const [cartIds, setCartIds] = useState<number[]>([]);
  const toggleCart = (id: number) =>
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const cartItems = products.filter((p) => cartIds.includes(p.id));
  const totalItems = cartItems.length;
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-gray-100 px-8">
      <div className="mx-auto max-w-6xl scale-84">
        <div className="mb-1 flex items-center justify-between">
          <h1 className="text-4xl font-semibold">
            <span className="text-blue-400"> Frost</span> AutoWorks
          </h1>
          <div className="rounded-full bg-zinc-900 px-4 py-2 text-sm shadow">
            Keranjang: <span className="font-bold">{cartIds.length}</span> /{" "}
            {products.length}
          </div>
        </div>

        <p className="mt-2 text-gray-400 text-lg mb-6">
          Pilih apa saja yang ingin dilakukan pada kendaraan anda
        </p>

        <div className="flex gap-6">
          <div className="flex-1 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                name={p.name}
                price={p.price}
                image={p.image}
                inCart={cartIds.includes(p.id)}
                onToggle={() => toggleCart(p.id)}
              />
            ))}
          </div>

          <div className="w-72 shrink-0">
            <div className="sticky top-6 rounded-xl border border-zinc-800 bg-zinc-900 p-4 shadow">
              <h2 className="mb-3 text-lg font-semibold">Keranjang</h2>

              {cartItems.length > 0 ? (
                <>
                  <ul className="space-y-2 text-sm mb-4">
                    {cartItems.map((c) => (
                      <li key={c.id} className="flex justify-between">
                        <span>{c.name}</span>
                        <span className="text-gray-400">
                          Rp {c.price.toLocaleString("id-ID")}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-zinc-800 pt-3 space-y-1 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Total Items</span>
                      <span className="font-semibold">{totalItems}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Subtotal</span>
                      <span className="font-semibold text-gray-100">
                        Rp {subtotal.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-gray-500">Cart masih kosong</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
