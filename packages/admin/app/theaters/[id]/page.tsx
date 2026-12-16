import { formatDay } from "@/lib/format";
import { listTheaters } from "@/lib/theaters";

export default async function TheaterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const theaterId = Number(id);
  const result = await listTheaters();

  if (!result.ok) return <p className="alert">{result.message}</p>;

  const theater = Number.isInteger(theaterId)
    ? result.theaters.find((item) => item.id === theaterId)
    : undefined;
  if (!theater) return <p className="empty">This theater was not found.</p>;

  return (
    <dl className="detail-list">
      <div>
        <dt>City</dt>
        <dd>{theater.city}</dd>
      </div>
      <div>
        <dt>Address</dt>
        <dd>{theater.address}</dd>
      </div>
      <div>
        <dt>Added</dt>
        <dd>{formatDay(theater.createdAt)}</dd>
      </div>
    </dl>
  );
}
