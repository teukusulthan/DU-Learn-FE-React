import { useAuth } from "@/hooks/useAuth";

interface MoviesCardProps {
  name: string;
  description?: string;
  image?: string;
  inCart: boolean;
  onToggle: () => void;
}

export default function MoviesCard({
  name,
  description,
  image,
  inCart,
  onToggle,
}: MoviesCardProps) {
  const { token } = useAuth();
  return (
    <div className="flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-3 shadow-sm">
      {image && (
        <img
          src={image}
          alt={name}
          className="h-88 w-full rounded-lg object-cover"
        />
      )}

      <div className="mt-2.5">
        <h3 className="text-sm font-semibold text-zinc-100">{name}</h3>
        {description && (
          <p
            className="text-xs text-zinc-400 line-clamp-3 mb-6 mt-2"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
      </div>

      {token && (
        <button
          onClick={onToggle}
          className={`mt-auto w-full rounded-md px-2.5 py-1.5 text-xs font-medium transition focus:outline-none ${
            inCart
              ? "bg-red-700 text-white hover:bg-red-600"
              : "bg-yellow-600 text-white hover:bg-yellow-500"
          }`}
        >
          {inCart ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      )}
    </div>
  );
}
