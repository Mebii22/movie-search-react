function MovieCard({ movie }) {
  if (!movie) {
    return null;
  }

  return (
    <div className="movie-card">

      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/220x315?text=No+Poster"
        }
        alt={movie.Title}
        className="movie-poster"
      />

      <div className="movie-info">

        <h2>{movie.Title}</h2>

        <p>
          <strong>Release Year:</strong>{" "}
          {movie.Year}
        </p>

        <p>
          <strong>Rating:</strong>{" "}
          ⭐ {movie.imdbRating}/10
        </p>

        <p>
          <strong>Plot:</strong>
        </p>

        <p className="plot">
          {movie.Plot}
        </p>

      </div>

    </div>
  );
}

export default MovieCard;