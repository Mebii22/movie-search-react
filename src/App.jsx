import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";

function App() {
  const [search, setSearch] = useState("mom");
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "f28eabc0";

  const searchMovie = (movieName) => {
    setSearch(movieName);
  };

  useEffect(() => {
    if (search.trim() === "") {
      return;
    }

    const getMovieDetails = async () => {
      try {
        setLoading(true);
        setError("");
        setMovie(null);

        // STEP 1: Search movie by title
        const searchResponse = await fetch(
          `https://www.omdbapi.com/?s=${encodeURIComponent(
            search
          )}&apikey=${API_KEY}`
        );

        const searchData = await searchResponse.json();

        // Check whether movie was found
        if (
          searchData.Response === "False" ||
          !searchData.Search
        ) {
          setError("Movie not found");
          setLoading(false);
          return;
        }

        // STEP 2: Get IMDb ID of the first movie
        const imdbID = searchData.Search[0].imdbID;

        // STEP 3: Search by IMDb ID
        const detailsResponse = await fetch(
          `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
        );

        const detailsData = await detailsResponse.json();

        // STEP 4: Store movie details
        if (detailsData.Response === "True") {
          setMovie(detailsData);
        } else {
          setError("Movie details not found");
        }

      } catch (error) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    getMovieDetails();

  }, [search]);

  return (
    <div className="app">

      <header>
        <h1>🎬 Movie Search</h1>
        <p>Search for your favorite movies</p>
      </header>

      <main>

        <SearchBar searchMovie={searchMovie} />

        {loading && (
          <p className="error">
            Searching...
          </p>
        )}

        {error && !loading && (
          <p className="error">
            ❌ {error}
          </p>
        )}

        {!loading && !error && movie && (
          <MovieCard movie={movie} />
        )}

      </main>

      <footer>
        © 2026 Movie Search App
      </footer>

    </div>
  );
}

export default App;