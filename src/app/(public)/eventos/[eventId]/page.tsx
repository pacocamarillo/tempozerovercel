import Link from "next/link";
import { notFound } from "next/navigation";
import { brandingCssVars, resolveEventBranding } from "@/modules/events/branding";
import { eventBannerPath } from "@/modules/events/event-image";
import { descriptionHtmlForDisplay } from "@/modules/events/description-html";
import { includedItemLabels } from "@/modules/events/included-items";
import { getCachedCompetitions, getCachedPublicEvent } from "@/modules/events/public-cache";
import { registrationIsOpen } from "@/modules/events/crud";
import { formatEventDateParts } from "@/modules/events/public-list";
import { EventSponsorsAndFooter } from "../event-branding-blocks";

export const revalidate = 60;

export default async function PublicEventPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await params;
  const event = await getCachedPublicEvent(eventId);
  if (!event) notFound();
  const comps = await getCachedCompetitions(eventId);
  const open = registrationIsOpen(event);
  const bannerSrc = eventBannerPath(eventId, event.imageKey);
  const branding = resolveEventBranding(event.branding);
  const date = formatEventDateParts(event.eventDate);
  const deadline = event.registrationDeadline ? formatEventDateParts(event.registrationDeadline) : null;

  return (
    <div
      className={`stack event-public event-theme-${branding.theme}`}
      style={brandingCssVars(branding)}
    >
      {bannerSrc ? (
        <div className="event-banner-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="event-banner"
            src={bannerSrc}
            alt={`Banner de ${event.name}`}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      ) : null}
      <article className="stack event-public-body">
        <header>
          <p className="event-kicker">{open ? "Inscripción abierta" : "Inscripción cerrada"}</p>
          <h1>{event.name}</h1>
          {event.description?.trim() ? (
            <div
              className="lede rich-content"
              dangerouslySetInnerHTML={{ __html: descriptionHtmlForDisplay(event.description) }}
            />
          ) : (
            <p className="lede">Evento publicado.</p>
          )}
        </header>

        <dl className="event-facts">
          <div>
            <dt>Fecha</dt>
            <dd>
              {date.weekday} {date.day} {date.month} {date.year} · {date.time}
            </dd>
          </div>
          <div>
            <dt>Lugar</dt>
            <dd>
              {event.venue}
              {event.venueMapsUrl ? (
                <>
                  {" · "}
                  <a href={event.venueMapsUrl} target="_blank" rel="noreferrer">
                    Ver mapa
                  </a>
                </>
              ) : null}
            </dd>
          </div>
          {deadline ? (
            <div>
              <dt>Cierre</dt>
              <dd>
                {deadline.day} {deadline.month} {deadline.year} · {deadline.time}
              </dd>
            </div>
          ) : null}
          <div>
            <dt>Estado</dt>
            <dd>
              {open
                ? "Puedes inscribirte ahora."
                : "La ficha sigue visible, pero ya no se aceptan registros."}
            </dd>
          </div>
        </dl>

        <section>
          <h2>Competencias</h2>
          {comps.length === 0 ? (
            <p className="empty">Sin competencias publicadas.</p>
          ) : (
            <div className="competition-board">
              {comps.map((competition) => {
                const includes = includedItemLabels(competition.includedItems);
                return (
                  <div className="competition-row" key={competition.id}>
                    <span>
                      <strong>{competition.name}</strong>
                      <span className="detail">
                        ${(competition.priceCents / 100).toFixed(2)} MXN
                        {competition.full ? " · Sin cupo" : ""}
                        {competition.mode === "team" ? " · Equipo" : ""}
                      </span>
                      {includes.length > 0 ? (
                        <span className="included-list">
                          Incluye:
                          {includes.map((item) => (
                            <span key={`${competition.id}-${item.label}`}>
                              {item.emoji} {item.label}
                            </span>
                          ))}
                        </span>
                      ) : null}
                    </span>
                    {open && !competition.full ? (
                      <Link
                        className="button"
                        href={
                          competition.mode === "team"
                            ? `/eventos/${eventId}/inscripcion/team?competitionId=${competition.id}`
                            : `/eventos/${eventId}/inscripcion?competitionId=${competition.id}`
                        }
                      >
                        Inscribirse
                      </Link>
                    ) : (
                      <span className="badge">{competition.full ? "Llena" : "Cerrada"}</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <EventSponsorsAndFooter branding={branding} />

        {open ? (
          <div className="sticky-cta">
            <Link className="button event-primary-button" href={`/eventos/${eventId}/inscripcion`}>
              Ir a inscripción
            </Link>
          </div>
        ) : null}
      </article>
    </div>
  );
}
