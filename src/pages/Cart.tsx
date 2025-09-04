import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/useProducts";

export default function Cart() {
  const { cartItems, totalItems, subtotal } = useProducts();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl py-8 sm:py-12">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-semibold">Keranjang</h1>

          <Link
            to="/"
            className="text-sm rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 hover:bg-zinc-800 transition"
          >
            ← Kembali belanja
          </Link>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 shadow">
          {cartItems.length > 0 ? (
            <div className="p-4 sm:p-6">
              <ul className="divide-y divide-zinc-800">
                {cartItems.map((c) => (
                  <li
                    key={c.id}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                  >
                    <span className="truncate pr-4 text-sm sm:text-base">
                      {c.title}
                    </span>
                    <span className="text-sm text-zinc-400">
                      $ {c.price.toLocaleString("id-ID")}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-zinc-800 pt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">Total Items</span>
                  <span className="font-semibold">{totalItems}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">Subtotal</span>
                  <span className="font-semibold text-zinc-100">
                    $ {subtotal.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/checkout"
                  className="w-full sm:w-auto inline-flex justify-center rounded-md bg-yellow-600 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-500 transition"
                >
                  Lanjutkan ke Checkout
                </Link>
                <Link
                  to="/"
                  className="w-full sm:w-auto inline-flex justify-center rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900 transition"
                >
                  Tambah Item Lain
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center">
              <p className="text-sm text-zinc-400">Keranjang masih kosong.</p>
              <Link
                to="/"
                className="mt-4 inline-flex rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900 transition"
              >
                Mulai belanja
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
