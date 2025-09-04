import { useMovies } from "@/hooks/useMovies";
import MoviesCard from "@/components/MoviesCard";
import { useAuth } from "@/hooks/useAuth";

export default function Movies() {
  const { token } = useAuth();
  const {
    search,
    setSearch,
    movies,
    loading,
    favorites,
    toggleFavorite,
    allCount,
  } = useMovies();

  return (
    <div className="min-h-screen bg-zinc-950 text-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl py-6 sm:py-6 scale-[0.8] origin-top">
        <div className="mb-2 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-4xl sm:text-6xl font-semibold">
            Frost<span className="text-red-500">Flix</span>
          </h1>

          <div className="flex w-full sm:w-auto items-center gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search movies.."
              className="flex-1 sm:w-64 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {token && (
              <div className="shrink-0 rounded-full bg-zinc-900 px-4 py-2 text-sm shadow border border-zinc-800">
                Favorites: <span className="font-bold">{favorites.length}</span>{" "}
                / {allCount}
              </div>
            )}
          </div>
        </div>

        <p className="mt-2 mb-6 text-gray-400 text-base sm:text-lg">
          Choose the movies you want to watch.
        </p>

        <div className="flex flex-col gap-6 md:flex-row">
          <div className="flex-1">
            {loading ? (
              <div className="text-sm text-gray-400">Loading..</div>
            ) : movies.length === 0 ? (
              <div className="text-sm text-gray-400">Movie not found.</div>
            ) : (
              <div
                className="
                  grid gap-4
                  grid-cols-2
                  sm:grid-cols-3
                  md:grid-cols-4
                "
              >
                {movies.map((m) => (
                  <MoviesCard
                    key={m.id}
                    name={m.name}
                    description={m.summary}
                    image={m.image?.medium}
                    inCart={favorites.includes(m.id)}
                    onToggle={() => toggleFavorite(m.id)}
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
