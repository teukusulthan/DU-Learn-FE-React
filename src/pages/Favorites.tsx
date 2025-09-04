import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useMovies } from "@/hooks/useMovies";

export default function Cart() {
  const { movies, favorites, toggleFavorite, loading } = useMovies();

  // Build the list of favorited movie objects
  const favoriteItems = useMemo(
    () => movies.filter((m) => favorites.includes(m.id)),
    [movies, favorites]
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl py-8 sm:py-12">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-semibold">Favorites</h1>

          <Link
            to="/"
            className="text-sm rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 hover:bg-zinc-800 transition"
          >
            ← Back to Movies
          </Link>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 shadow">
          {loading ? (
            <div className="p-10 text-center text-sm text-zinc-400">
              Loading…
            </div>
          ) : favoriteItems.length > 0 ? (
            <div className="p-4 sm:p-6">
              <ul className="divide-y divide-zinc-800">
                {favoriteItems.map((m) => (
                  <li
                    key={m.id}
                    className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    {/* Poster */}
                    <img
                      src={m.image?.medium ?? "/placeholder.jpg"}
                      alt={m.name}
                      className="h-14 w-10 rounded-md object-cover bg-zinc-800"
                    />

                    {/* Title */}
                    <div className="flex-1 min-w-0">
                      <p className="truncate pr-4 text-sm sm:text-base">
                        {m.name}
                      </p>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => toggleFavorite(m.id)}
                      className="text-xs rounded-md border border-zinc-800 px-3 py-1.5 bg-zinc-950 hover:bg-zinc-900"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>

              {/* Actions (optional) */}
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/"
                  className="w-full sm:w-auto inline-flex justify-center rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900 transition"
                >
                  Add More
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center">
              <p className="text-sm text-zinc-400">No favorites yet.</p>
              <Link
                to="/"
                className="mt-4 inline-flex rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900 transition"
              >
                Browse movies
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
