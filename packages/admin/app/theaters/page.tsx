import Link from "next/link";
import { DeleteTheaterButton } from "./delete-theater-button";
import { listTheaters } from "@/lib/theaters";

function addedOn(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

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

      {!result.ok ? <p className="empty">{result.message}</p> : null}

      {result.ok && result.theaters.length === 0 ? (
        <p className="empty">No theaters yet. Add the first location.</p>
      ) : null}

      {result.ok && result.theaters.length > 0 ? (
        <div className="record-list">
          {result.theaters.map((theater) => {
            const added = addedOn(theater.createdAt);
            return (
              <article className="record" key={theater.id}>
                <div>
                  <h2>{theater.name}</h2>
                  <p>{theater.address}</p>
                </div>
                <p className="meta">
                  {theater.city}
                  {added ? (
                    <>
                      <br />
                      Added {added}
                    </>
                  ) : null}
                </p>
                <div className="record-actions">
                  <Link className="button secondary compact" href={`/theaters/${theater.id}/edit`}>
                    Edit
                  </Link>
                  <DeleteTheaterButton id={theater.id} name={theater.name} />
                </div>
              </article>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
