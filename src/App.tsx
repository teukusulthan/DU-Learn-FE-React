import ProductCard from "./components/ProductCard";
import { useProducts } from "./hooks/useProducts";

export default function App() {
  const {
    search,
    setSearch,
    products,
    loading,
    cartIds,
    toggleCart,
    cartItems,
    totalItems,
    subtotal,
    allCount,
  } = useProducts();

  return (
    <div className="min-h-screen bg-zinc-950 text-gray-100 px-8">
      <div className="mx-auto py-12 max-w-6xl">
        <div className="mb-1 flex items-center justify-between">
          <h1 className="text-4xl font-semibold">
            <span className="text-blue-400"> Frost</span> AutoWorks
          </h1>

          <div className="flex items-center gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari produk…"
              className="w-64 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="rounded-full bg-zinc-900 px-4 py-2 text-sm shadow">
              Keranjang: <span className="font-bold">{cartIds.length}</span> /{" "}
              {allCount}
            </div>
          </div>
        </div>

        <p className="mt-2 text-gray-400 text-lg mb-6">
          Pilih apa saja yang ingin dilakukan pada kendaraan anda
        </p>

        <div className="flex gap-6">
          <div className="flex-1">
            {loading ? (
              <div className="text-sm text-gray-400">Memuat produk…</div>
            ) : products.length === 0 ? (
              <div className="text-sm text-gray-400">
                Layanan/Produk tidak ditemukan.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
            )}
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
                <p className="text-sm text-gray-500">Keranjang masih kosong</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
