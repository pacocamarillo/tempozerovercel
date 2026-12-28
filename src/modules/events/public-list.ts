import { and, asc, eq } from "drizzle-orm";
import { getDb } from "@/db/client";
import { events } from "@/db/schema/events";

export type PublicEventSummary = {
  id: string;
  name: string;
  venue: string;
  eventDate: Date;
  registrationOpen: boolean;
  registrationDeadline: Date | null;
  imageKey: string | null;
};

const MX = "America/Mexico_City";

export function splitPublishedEvents<T extends { eventDate: Date }>(
  rows: T[],
  now = new Date(),
): { upcoming: T[]; past: T[] } {
  const upcoming: T[] = [];
  const past: T[] = [];
  for (const event of rows) {
    if (event.eventDate.getTime() >= now.getTime()) upcoming.push(event);
    else past.push(event);
  }
  upcoming.sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime());
  past.sort((a, b) => b.eventDate.getTime() - a.eventDate.getTime());
  return { upcoming, past };
}

export function filterPublishedEvents<T extends { name: string; venue: string }>(
  rows: T[],
  query: string,
): T[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return rows;
  return rows.filter(
    (event) =>
      event.name.toLowerCase().includes(needle) || event.venue.toLowerCase().includes(needle),
  );
}

export function formatEventDateParts(value: Date) {
  const day = new Intl.DateTimeFormat("es-MX", { timeZone: MX, day: "2-digit" }).format(value);
  const month = new Intl.DateTimeFormat("es-MX", { timeZone: MX, month: "short" })
    .format(value)
    .replace(".", "");
  const year = new Intl.DateTimeFormat("es-MX", { timeZone: MX, year: "numeric" }).format(value);
  const weekday = new Intl.DateTimeFormat("es-MX", { timeZone: MX, weekday: "long" }).format(value);
  const time = new Intl.DateTimeFormat("es-MX", {
    timeZone: MX,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(value);
  return { day, month, year, weekday, time };
}

export async function listPublishedEvents(organizationId: string): Promise<PublicEventSummary[]> {
  const db = getDb();
  const rows = await db
    .select({
      id: events.id,
      name: events.name,
      venue: events.venue,
      eventDate: events.eventDate,
      registrationOpen: events.registrationOpen,
      registrationDeadline: events.registrationDeadline,
      imageKey: events.imageKey,
    })
    .from(events)
    .where(and(eq(events.organizationId, organizationId), eq(events.status, "published")))
    .orderBy(asc(events.eventDate));

  return rows.map((row) => ({
    ...row,
    eventDate: new Date(row.eventDate),
    registrationDeadline: row.registrationDeadline ? new Date(row.registrationDeadline) : null,
  }));
}
