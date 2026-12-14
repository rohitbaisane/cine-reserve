import Link from "next/link";
import { DeleteMovieButton } from "./delete-movie-button";
import { listMovies } from "@/lib/movies";

export default async function MoviesPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; deleted?: string }>;
}) {
  const params = await searchParams;
  const result = await listMovies();

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>Movies</h1>
          <p className="lede">Titles available for showtimes and bookings.</p>
        </div>
        <Link className="button" href="/movies/new">
          Add movie
        </Link>
      </div>

      {params.created === "1" ? <p className="notice">Movie added.</p> : null}
      {params.deleted === "1" ? <p className="notice">Movie deleted.</p> : null}

      {!result.ok ? <p className="empty">{result.message}</p> : null}

      {result.ok && result.movies.length === 0 ? (
        <p className="empty">No movies yet. Add the first title.</p>
      ) : null}

      {result.ok && result.movies.length > 0 ? (
        <div className="movie-list">
          {result.movies.map((movie) => (
            <article className="movie" key={movie.id}>
              {movie.poster_url ? (
                <img className="poster" src={movie.poster_url} alt="" />
              ) : (
                <div className="poster-fallback">No poster</div>
              )}
              <div>
                <h2>{movie.title}</h2>
                <p>{movie.description || "No description"}</p>
              </div>
              <div className="record-delete">
                <p className="meta">
                  {movie.release_date}
                  <br />
                  {movie.runtime_mins} min
                  <br />
                  {movie.languages.join(", ")}
                </p>
                <DeleteMovieButton id={movie.id} title={movie.title} />
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
