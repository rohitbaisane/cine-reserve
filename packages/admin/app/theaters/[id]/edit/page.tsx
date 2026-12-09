import Link from "next/link";
import { listTheaters } from "@/lib/theaters";
import { EditTheaterForm } from "./edit-theater-form";

export default async function EditTheaterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const theaterId = Number(id);
  const result = await listTheaters();

  if (!result.ok) {
    return <p className="empty">{result.message}</p>;
  }

  const theater = result.theaters.find((item) => item.id === theaterId);
  if (!theater) {
    return (
      <section className="form-card">
        <h1>Theater not found</h1>
        <p className="lede">This location is not in the theater list.</p>
        <div className="actions">
          <Link className="button secondary" href="/theaters">
            Back to theaters
          </Link>
        </div>
      </section>
    );
  }

  return <EditTheaterForm theater={theater} />;
}
