import { useCart } from "@/hooks/useCart";

export default function Cart() {
  const { cartItems, totalItems, subtotal, updateQty, removeItem, loadingIds } =
    useCart();

  return (
    <div className="min-h-screen bg-zinc-950 text-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl py-6">
        <h1 className="text-3xl font-semibold mb-6">Keranjang</h1>

        {cartItems.length === 0 ? (
          <p className="text-gray-400">Keranjang masih kosong.</p>
        ) : (
          <ul className="space-y-4">
            {cartItems.map((it) => {
              const isLoading = loadingIds.has(it.id);
              return (
                <li
                  key={it.id}
                  className="flex items-center justify-between border-b border-zinc-800 pb-3"
                >
                  <div>
                    <p className="font-medium">{it.title}</p>
                    <p className="text-sm text-gray-400">
                      $ {it.price.toLocaleString("id-ID")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(it.id, it.qty - 1)}
                      disabled={isLoading}
                      className="h-8 w-8 rounded-md border border-zinc-700 text-sm disabled:opacity-50"
                    >
                      −
                    </button>
                    <span className="w-8 text-center">
                      {isLoading ? "…" : it.qty}
                    </span>
                    <button
                      onClick={() => updateQty(it.id, it.qty + 1)}
                      disabled={isLoading}
                      className="h-8 w-8 rounded-md border border-zinc-700 text-sm disabled:opacity-50"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(it.id)}
                      disabled={isLoading}
                      className="ml-2 text-red-400 hover:text-red-300 text-sm"
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-6 border-t border-zinc-800 pt-4 space-y-2">
          <p>Total Items: {totalItems}</p>
          <p className="font-semibold">
            Subtotal: $ {subtotal.toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </div>
  );
}
