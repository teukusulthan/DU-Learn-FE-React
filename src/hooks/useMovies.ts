import { useEffect, useMemo, useState } from "react";
import axios from "axios";

export interface Movie {
  id: number;
  name: string;
  image: { medium: string; original: string } | null;
  summary: string;
}

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // favorites = array of movie IDs
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem("favorites");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // fetch movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const res = await axios.get<Movie[]>("https://api.tvmaze.com/shows");
        setMovies(res.data);
      } catch {
        setError("Gagal memuat film");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // persist favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // toggle favorite by ID
  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // search filter
  const filteredMovies = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return movies;
    return movies.filter((m) => m.name.toLowerCase().includes(q));
  }, [movies, search]);

  return {
    search,
    setSearch,
    movies: filteredMovies,
    loading,
    error,
    favorites, // <- array of IDs (used in UI: favorites.includes(m.id))
    toggleFavorite, // <- takes a number ID
    allCount: movies.length,
  };
}
