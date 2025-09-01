interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  inCart: boolean;
  onToggle: () => void;
}

export default function ({
  name,
  price,
  image,
  inCart,
  onToggle,
}: ProductCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 shadow-sm">
      <img
        src={image}
        alt={name}
        className="h-40 w-full rounded-xl object-cover"
      />

      <div className="mt-3">
        <h3 className="text-base font-semibold text-zinc-100">{name}</h3>
        <p className="text-sm text-zinc-400">Rp. {price}</p>
      </div>
      <button
        onClick={onToggle}
        className={`mt-3 w-full rounded-md px-3 py-2 text-sm font-medium transition focus:outline-none ${
          inCart
            ? "bg-red-700 text-white hover:bg-red-600"
            : "bg-yellow-600 text-white hover:bg-yellow-500"
        }`}
      >
        {inCart ? "Hapus dari Keranjang" : "Tambah ke Keranjang"}
      </button>
    </div>
  );
}
