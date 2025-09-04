import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";

export default function Products() {
  const {
    search,
    setSearch,
    products,
    loading,
    cartIds,
    toggleCart,
    allCount,
  } = useProducts();

  return (
    <div className="min-h-screen bg-zinc-950 text-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl py-6 sm:py-6">
        <div className="mb-2 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl sm:text-4xl font-semibold">
            <span className="text-blue-400">Frost</span> Shop
          </h1>

          <div className="flex w-full sm:w-auto items-center gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari produk…"
              className="flex-1 sm:w-64 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="shrink-0 rounded-full bg-zinc-900 px-4 py-2 text-sm shadow border border-zinc-800">
              Keranjang: <span className="font-bold">{cartIds.length}</span> /{" "}
              {allCount}
            </div>
          </div>
        </div>

        <p className="mt-2 mb-6 text-gray-400 text-base sm:text-lg">
          Pilih produk mana yang ingin anda masukkan ke keranjang.
        </p>

        <div className="flex flex-col gap-6 md:flex-row">
          <div className="flex-1">
            {loading ? (
              <div className="text-sm text-gray-400">Memuat produk…</div>
            ) : products.length === 0 ? (
              <div className="text-sm text-gray-400">
                Produk tidak ditemukan.
              </div>
            ) : (
              <div
                className="
                  grid gap-4
                  grid-cols-2
                  sm:grid-cols-3
                  md:grid-cols-4
                "
              >
                {products.map((p) => (
                  <ProductCard
                    key={p.id}
                    name={"title" in p ? (p as any).title : (p as any).name}
                    price={p.price}
                    image={p.image}
                    inCart={cartIds.includes(p.id)}
                    onToggle={() => toggleCart(p.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
