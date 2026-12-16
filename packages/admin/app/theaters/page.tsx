import Link from "next/link";
import { formatDay } from "@/lib/format";
import { DeleteTheaterButton } from "./delete-theater-button";
import { ScreensMenu } from "./screens-menu";
import { listTheaters } from "@/lib/theaters";

export default async function TheatersPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; updated?: string; deleted?: string }>;
}) {
  const params = await searchParams;
  const result = await listTheaters();

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>Theaters</h1>
          <p className="lede">Locations where screens and showtimes are scheduled.</p>
        </div>
        <Link className="button" href="/theaters/new">
          Add theater
        </Link>
      </div>

      {params.created === "1" ? <p className="notice">Theater added.</p> : null}
      {params.updated === "1" ? <p className="notice">Theater updated.</p> : null}
      {params.deleted === "1" ? <p className="notice">Theater deleted.</p> : null}

      {!result.ok ? <p className="alert">{result.message}</p> : null}

      {result.ok && result.theaters.length === 0 ? (
        <p className="empty">No theaters yet. Add the first location.</p>
      ) : null}

      {result.ok && result.theaters.length > 0 ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Theater</th>
                <th>City</th>
                <th>Screens</th>
                <th>Added</th>
                <th className="cell-actions">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {result.theaters.map((theater) => (
                <tr key={theater.id}>
                  <td>
                    <Link className="row-link" href={`/theaters/${theater.id}`}>
                      {theater.name}
                    </Link>
                    <div className="cell-sub">{theater.address}</div>
                  </td>
                  <td>{theater.city}</td>
                  <td>
                    <ScreensMenu theaterId={theater.id} />
                  </td>
                  <td>{formatDay(theater.createdAt)}</td>
                  <td className="cell-actions">
                    <DeleteTheaterButton id={theater.id} name={theater.name} />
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
