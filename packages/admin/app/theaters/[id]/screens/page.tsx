import Link from "next/link";
import { listScreens } from "@/lib/screens";
import { listTheaters } from "@/lib/theaters";
import { CreateScreenForm } from "./create-screen-form";
import { DeleteScreenButton } from "./delete-screen-button";

export default async function TheaterScreensPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string; deleted?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const theaterId = Number(id);
  const theaterIdIsValid = Number.isInteger(theaterId) && theaterId > 0;
  const [theaters, screens] = await Promise.all([
    listTheaters(),
    theaterIdIsValid ? listScreens(theaterId) : Promise.resolve(null),
  ]);
  const theater = theaters.ok
    ? theaters.theaters.find((item) => item.id === theaterId)
    : undefined;

  return (
    <section>
      {query.created === "1" ? <p className="notice">Screen added.</p> : null}
      {query.deleted === "1" ? <p className="notice">Screen deleted.</p> : null}
      {!theaters.ok ? <p className="alert">{theaters.message}</p> : null}
      {theaters.ok && !theater ? <p className="empty">This theater was not found.</p> : null}
      {theater && screens && !screens.ok ? <p className="alert">{screens.message}</p> : null}
      {theater && screens?.ok && screens.screens.length === 0 ? (
        <p className="empty">No screens at this theater yet.</p>
      ) : null}

      {theater && screens?.ok && screens.screens.length > 0 ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Screen</th>
                <th>Seats</th>
                <th>Id</th>
                <th className="cell-actions">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {screens.screens.map((screen) => (
                <tr key={screen.id}>
                  <td>
                    <Link className="row-link" href={`/theaters/${theater.id}/screens/${screen.id}`}>
                      {screen.name}
                    </Link>
                  </td>
                  <td>{screen.capacity}</td>
                  <td>{screen.id}</td>
                  <td className="cell-actions">
                    <DeleteScreenButton id={screen.id} theaterId={theater.id} name={screen.name} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {theater ? <CreateScreenForm theaterId={theater.id} /> : null}
    </section>
  );
}
