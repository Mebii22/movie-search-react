import { useState } from "react";

function SearchBar({ searchMovie }) {
  const [movieName, setMovieName] = useState("");

  const handleSearch = () => {
    if (movieName.trim() !== "") {
      searchMovie(movieName);
    }
  };

  return (
    <div className="search-box">

      <input
        type="text"
        placeholder="Search a movie..."
        value={movieName}
        onChange={(event) => setMovieName(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            handleSearch();
          }
        }}
      />

      <button onClick={handleSearch}>
        Search
      </button>

    </div>
  );
}

export default SearchBar;