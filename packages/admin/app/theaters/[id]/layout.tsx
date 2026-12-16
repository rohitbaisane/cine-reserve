import Link from "next/link";
import { listTheaters } from "@/lib/theaters";
import { TheaterEditLink, TheaterTabs } from "./theater-tabs";

export default async function TheaterLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const theaterId = Number(id);
  const result = await listTheaters();
  const theater =
    result.ok && Number.isInteger(theaterId)
      ? result.theaters.find((item) => item.id === theaterId)
      : undefined;

  if (!theater) return children;

  return (
    <section>
      <p className="eyebrow">
        <Link href="/theaters">Theaters</Link>
      </p>
      <div className="page-head">
        <div>
          <h1>{theater.name}</h1>
          <p className="lede">
            {theater.city}
            {theater.address ? ` · ${theater.address}` : ""}
          </p>
        </div>
        <TheaterEditLink id={theater.id} />
      </div>
      <TheaterTabs id={theater.id} />
      {children}
    </section>
  );
}
