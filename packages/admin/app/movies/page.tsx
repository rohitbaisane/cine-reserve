import Link from "next/link";
import { formatDay } from "@/lib/format";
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

      {!result.ok ? <p className="alert">{result.message}</p> : null}

      {result.ok && result.movies.length === 0 ? (
        <p className="empty">No movies yet. Add the first title.</p>
      ) : null}

      {result.ok && result.movies.length > 0 ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Released</th>
                <th>Runtime</th>
                <th>Languages</th>
                <th className="cell-actions">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {result.movies.map((movie) => (
                <tr key={movie.id}>
                  <td>
                    <div className="title-cell">
                      {movie.poster_url ? (
                        <img className="poster" src={movie.poster_url} alt="" />
                      ) : (
                        <div className="poster-fallback">No poster</div>
                      )}
                      <div>
                        <Link className="row-link" href={`/movies/${movie.id}/shows`}>
                          {movie.title}
                        </Link>
                        <div className="cell-sub">{movie.description || "No description"}</div>
                      </div>
                    </div>
                  </td>
                  <td>{formatDay(movie.release_date)}</td>
                  <td>{movie.runtime_mins} min</td>
                  <td>{movie.languages.join(", ")}</td>
                  <td className="cell-actions">
                    <DeleteMovieButton id={movie.id} title={movie.title} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
