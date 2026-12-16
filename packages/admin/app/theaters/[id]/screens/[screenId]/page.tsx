import Link from "next/link";
import { SeatMap } from "@/components/seat-map";
import { listScreens } from "@/lib/screens";

export default async function ScreenSeatPage({
  params,
}: {
  params: Promise<{ id: string; screenId: string }>;
}) {
  const { id, screenId } = await params;
  const theaterId = Number(id);
  const selectedId = Number(screenId);
  const valid =
    Number.isInteger(theaterId) && theaterId > 0 && Number.isInteger(selectedId) && selectedId > 0;
  const result = valid ? await listScreens(theaterId) : null;
  const screen = result?.ok ? result.screens.find((item) => item.id === selectedId) : undefined;

  if (!valid || (result?.ok && !screen)) {
    return <p className="empty">This screen was not found.</p>;
  }
  if (result && !result.ok) return <p className="alert">{result.message}</p>;
  if (!screen) return <p className="empty">This screen was not found.</p>;

  return (
    <div className="seat-map-card">
      <p className="eyebrow">
        <Link href={`/theaters/${theaterId}/screens`}>All screens</Link>
      </p>
      <h2>{screen.name}</h2>
      <p className="lede">{screen.capacity} seats</p>
      <SeatMap />
    </div>
  );
}
