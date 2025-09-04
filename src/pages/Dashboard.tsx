import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/useProducts";

export default function Dashboard() {
  const { products, allCount, cartItems, totalItems, subtotal } = useProducts();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl py-8 sm:py-12">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-semibold">Dashboard</h1>
          <div className="flex gap-2">
            <Link
              to="/"
              className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm hover:bg-zinc-800 transition"
            >
              ← Products
            </Link>
            <Link
              to="/cart"
              className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm hover:bg-zinc-800 transition"
            >
              Cart →
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 shadow">
            <p className="text-sm text-zinc-400">Total Produk</p>
            <p className="mt-1 text-2xl font-semibold">{allCount}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 shadow">
            <p className="text-sm text-zinc-400">Item di Keranjang</p>
            <p className="mt-1 text-2xl font-semibold">{totalItems}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 shadow">
            <p className="text-sm text-zinc-400">Subtotal</p>
            <p className="mt-1 text-2xl font-semibold">
              $ {subtotal.toLocaleString("id-ID")}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tabel Produk */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 shadow overflow-hidden">
            <div className="p-4 border-b border-zinc-800">
              <h2 className="text-lg font-semibold">Daftar Produk</h2>
              <p className="text-sm text-zinc-400">
                Ringkasan singkat harga layanan
              </p>
            </div>
            <div className="divide-y divide-zinc-800">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <span className="truncate pr-4 text-sm">{p.title}</span>
                  <span className="text-sm text-zinc-400">
                    $ {p.price.toLocaleString("id-ID")}
                  </span>
                </div>
              ))}
              {products.length === 0 && (
                <div className="px-4 py-8 text-sm text-zinc-400">
                  Tidak ada produk.
                </div>
              )}
            </div>
          </div>

          {/* Ringkasan Keranjang */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 shadow overflow-hidden">
            <div className="p-4 border-b border-zinc-800">
              <h2 className="text-lg font-semibold">Keranjang</h2>
              <p className="text-sm text-zinc-400">
                {totalItems > 0
                  ? `${totalItems} item dipilih`
                  : "Belum ada item"}
              </p>
            </div>
            {cartItems.length > 0 ? (
              <div className="p-4">
                <ul className="space-y-2 text-sm mb-4">
                  {cartItems.map((c) => (
                    <li
                      key={c.id}
                      className="flex items-center justify-between"
                    >
                      <span className="truncate pr-4">{c.title}</span>
                      <span className="text-zinc-400">
                        $ {c.price.toLocaleString("id-ID")}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-zinc-800 pt-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-300">Subtotal</span>
                    <span className="font-semibold">
                      $ {subtotal.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex gap-3">
                  <Link
                    to="/checkout"
                    className="inline-flex w-full justify-center rounded-md bg-yellow-600 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-500 transition"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            ) : (
              <div className="p-8 text-sm text-zinc-400">Keranjang kosong.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
