import { useParams } from "react-router-dom";
import { productData } from "./Products";

export default function PostDetail() {
  const { productId } = useParams();
  const product = productData.find((p) => p.id === Number(productId));

  if (!product) {
    return (
      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-zinc-400">
        Product not found.
      </div>
    );
  }

  return (
    <div className="flex items-start gap-6 rounded-lg border border-zinc-800 bg-zinc-900">
      <div className="w-1/4 m-6 rounded-lg overflow-hidden">
        <img src={product.image} alt="" className="w-full object-cover" />
      </div>

      <div className="flex-1 p-6 text-zinc-200">
        <h2 className="text-4xl font-semibold mb-3">{product.name}</h2>
        <p className="text-zinc-400 text-xl">{product.description}</p>
        <h1 className="text-2xl font-bold text-zinc-300 py-6">
          Rp. {product.price}
        </h1>
      </div>
    </div>
  );
}
