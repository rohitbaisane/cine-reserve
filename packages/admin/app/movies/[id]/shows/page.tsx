import Link from "next/link";
import { formatDay, formatTime } from "@/lib/format";
import { listMovies } from "@/lib/movies";
import { listShows } from "@/lib/shows";
import { listTheaters } from "@/lib/theaters";
import { CreateShowForm } from "./create-show-form";
import { DeleteShowButton } from "./delete-show-button";

export default async function MovieShowsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string; deleted?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const [movies, shows, theaters] = await Promise.all([listMovies(), listShows(), listTheaters()]);
  const movie = movies.ok ? movies.movies.find((item) => item.id === id) : undefined;
  const movieShows =
    shows.ok && movie ? shows.shows.filter((show) => show.movieId === movie.id) : [];

  return (
    <section>
      <div className="page-head">
        <div>
          <p className="eyebrow">
            <Link href="/movies">Movies</Link>
          </p>
          <h1>{movie ? movie.title : "Shows"}</h1>
          <p className="lede">Showtimes for this title.</p>
        </div>
      </div>

      {query.created === "1" ? <p className="notice">Show added.</p> : null}
      {query.deleted === "1" ? <p className="notice">Show deleted.</p> : null}
      {!movies.ok ? <p className="alert">{movies.message}</p> : null}
      {movies.ok && !movie ? <p className="empty">This movie was not found.</p> : null}
      {movie && !shows.ok ? <p className="alert">{shows.message}</p> : null}
      {movie && shows.ok && movieShows.length === 0 ? (
        <p className="empty">No shows for this movie yet.</p>
      ) : null}

      {movie && shows.ok && movieShows.length > 0 ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Starts</th>
                <th>Ends</th>
                <th>Screen</th>
                <th>Language</th>
                <th>Format</th>
                <th className="cell-actions">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {movieShows.map((show) => {
                const label = `${show.language} · ${show.format} · ${formatDay(show.startTime)} ${formatTime(show.startTime)}`;
                return (
                  <tr key={show.id}>
                    <td>{formatDay(show.startTime)}</td>
                    <td>{formatTime(show.startTime)}</td>
                    <td>{formatTime(show.endTime)}</td>
                    <td>{show.screenId}</td>
                    <td>{show.language}</td>
                    <td>{show.format}</td>
                    <td className="cell-actions">
                      <DeleteShowButton id={show.id} movieId={movie.id} label={label} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}

      {movie && theaters.ok && theaters.theaters.length === 0 ? (
        <p className="empty">Add a theater before scheduling a show.</p>
      ) : null}
      {movie && !theaters.ok ? <p className="alert">{theaters.message}</p> : null}
      {movie && theaters.ok && theaters.theaters.length > 0 ? (
        <CreateShowForm movieId={movie.id} languages={movie.languages} theaters={theaters.theaters} />
      ) : null}
    </section>
  );
}
