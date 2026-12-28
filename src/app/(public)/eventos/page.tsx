import { notFound } from "next/navigation";
import { organizationFromRequestHost } from "@/lib/tenant";
import {
  filterPublishedEvents,
  listPublishedEvents,
  splitPublishedEvents,
} from "@/modules/events/public-list";
import { EventRow } from "../event-row";

export const revalidate = 60;

export default async function PublicEventsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const organization = await organizationFromRequestHost();
  if (!organization) notFound();
  const { q = "" } = await searchParams;
  const rows = filterPublishedEvents(await listPublishedEvents(organization.id), q);
  const { upcoming, past } = splitPublishedEvents(rows);

  return (
    <div className="stack public-home">
      <header>
        <p className="event-kicker">{organization.name}</p>
        <h1>Eventos</h1>
        <p className="lede">Próximas competencias y carreras ya corridas.</p>
      </header>
      <form className="search-bar" action="/eventos" method="get" role="search">
        <label>
          Buscar por nombre o lugar
          <input name="q" type="search" defaultValue={q} placeholder="10K, trail, sede…" />
        </label>
        <button type="submit">Buscar</button>
      </form>

      <section>
        <h2>Próximos</h2>
        {upcoming.length === 0 ? (
          <p className="empty">No hay eventos próximos publicados.</p>
        ) : (
          <div className="event-board">
            {upcoming.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>Pasados</h2>
        {past.length === 0 ? (
          <p className="empty">Todavía no hay eventos pasados.</p>
        ) : (
          <div className="event-board">
            {past.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
