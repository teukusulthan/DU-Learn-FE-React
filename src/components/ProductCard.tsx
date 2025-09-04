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
    <div className="flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-3 shadow-sm">
      <img
        src={image}
        alt={name}
        className="h-48 w-full rounded-lg object-contain"
      />

      <div className="mt-2.5">
        <h3 className="text-sm font-semibold text-zinc-100">{name}</h3>
        <p className="text-md mt-2 text-zinc-400 mb-2">$ {price}</p>
      </div>

      <button
        onClick={onToggle}
        className={`mt-auto w-full rounded-md px-2.5 py-1.5 text-xs font-medium transition focus:outline-none ${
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
