import Link from "next/link";
import { formatEventDateParts, type PublicEventSummary } from "@/modules/events/public-list";

export function EventDateBlock({ value }: { value: Date }) {
  const parts = formatEventDateParts(value);
  return (
    <time className="event-date" dateTime={value.toISOString()}>
      <strong>{parts.day}</strong>
      <span>
        {parts.month} {parts.year}
      </span>
    </time>
  );
}

export function EventRow({ event }: { event: PublicEventSummary }) {
  const parts = formatEventDateParts(event.eventDate);
  return (
    <Link className="event-row" href={`/eventos/${event.id}`}>
      <EventDateBlock value={event.eventDate} />
      <span>
        <h3>{event.name}</h3>
        <span className="detail">
          {parts.weekday} · {parts.time} · {event.venue}
        </span>
      </span>
      <span className="badge">{event.registrationOpen ? "Inscripción abierta" : "Consulta"}</span>
    </Link>
  );
}
