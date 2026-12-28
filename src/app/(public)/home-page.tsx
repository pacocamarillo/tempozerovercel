import Link from "next/link";
import type { SiteSettings } from "@/modules/site/settings";
import type { PublicEventSummary } from "@/modules/events/public-list";
import { formatEventDateParts } from "@/modules/events/public-list";
import { EventRow } from "./event-row";

type NewsCard = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  imageDataUrl: string | null;
  publishedAt: Date | null;
};

export function PublicHomePage({
  organizationName,
  settings,
  news,
  upcoming,
}: {
  organizationName: string;
  settings: SiteSettings;
  news: NewsCard[];
  upcoming: PublicEventSummary[];
}) {
  const networks = [
    ["Facebook", settings.facebookUrl],
    ["X", settings.xUrl],
    ["Instagram", settings.instagramUrl],
    ["YouTube", settings.youtubeUrl],
  ].filter(([, url]) => Boolean(url)) as Array<[string, string]>;

  const featured = upcoming[0] ?? null;
  const rest = upcoming.slice(1, 6);
  const featuredNews = news.slice(0, 3);
  const older = news.slice(3);
  const featuredDate = featured ? formatEventDateParts(featured.eventDate) : null;

  return (
    <div className="stack public-home" style={themeInline(settings)}>
      {settings.coverEnabled ? (
        <section className="public-cover">
          {settings.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={settings.coverImage}
              alt={settings.coverTitle || organizationName}
              className="public-cover-image"
            />
          ) : null}
          <p className="event-kicker">{organizationName}</p>
          <h1>{settings.coverTitle || organizationName}</h1>
          {settings.coverDescription ? <p className="lede">{settings.coverDescription}</p> : null}
        </section>
      ) : (
        <header>
          <p className="event-kicker">Organización</p>
          <h1>{organizationName}</h1>
        </header>
      )}

      {featured && featuredDate ? (
        <section className="featured-event">
          <div>
            <p className="event-kicker">Próximo evento</p>
            <h2>
              <Link href={`/eventos/${featured.id}`}>{featured.name}</Link>
            </h2>
            <p className="lede">
              {featuredDate.weekday} {featuredDate.day} {featuredDate.month} · {featuredDate.time} ·{" "}
              {featured.venue}
            </p>
          </div>
          <div className="inline-actions">
            <Link className="button" href={`/eventos/${featured.id}`}>
              Ver evento
            </Link>
            {featured.registrationOpen ? (
              <Link className="button ghost" href={`/eventos/${featured.id}/inscripcion`}>
                Inscribirse
              </Link>
            ) : null}
          </div>
        </section>
      ) : (
        <section className="featured-event">
          <div>
            <p className="event-kicker">Calendario</p>
            <h2>Sin eventos próximos</h2>
            <p className="lede">Cuando se publique una competencia, aparecerá aquí con fecha y sede.</p>
          </div>
          <Link className="button ghost" href="/eventos">
            Ver calendario
          </Link>
        </section>
      )}

      {rest.length > 0 ? (
        <section>
          <div className="card-head">
            <h2>También vienen</h2>
            <Link href="/eventos">Ver todos</Link>
          </div>
          <div className="event-board">
            {rest.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </div>
        </section>
      ) : null}

      {settings.sponsors.length > 0 ? (
        <section className="stack">
          <h2>Patrocinadores</h2>
          <ul className="sponsor-grid">
            {settings.sponsors.map((sponsor) => (
              <li key={sponsor.id}>
                {sponsor.siteUrl ? (
                  <a href={sponsor.siteUrl} target="_blank" rel="noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sponsor.logoDataUrl} alt={sponsor.name} />
                    <span>{sponsor.name}</span>
                  </a>
                ) : (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sponsor.logoDataUrl} alt={sponsor.name} />
                    <span>{sponsor.name}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {(settings.contactPhone || settings.contactEmail || networks.length > 0) && (
        <section className="stack">
          <h2>Contacto</h2>
          {settings.contactPhone ? <p>Teléfono: {settings.contactPhone}</p> : null}
          {settings.contactEmail ? (
            <p>
              Correo: <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
            </p>
          ) : null}
          {networks.length > 0 ? (
            <ul className="feature-list">
              {networks.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      )}

      {news.length > 0 ? (
        <section className="stack">
          <div className="card-head">
            <h2>Noticias</h2>
            <Link href="/noticias">Ver todas</Link>
          </div>
          <div className="news-grid">
            {featuredNews.map((post) => (
              <article key={post.id} className="news-card">
                {post.imageDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.imageDataUrl} alt={post.title} />
                ) : null}
                <h3>
                  <Link href={`/noticias/${post.slug}`}>{post.title}</Link>
                </h3>
                {post.excerpt ? <p>{post.excerpt}</p> : null}
              </article>
            ))}
          </div>
          {older.length > 0 ? (
            <ul className="feature-list">
              {older.map((post) => (
                <li key={post.id}>
                  <Link href={`/noticias/${post.slug}`}>{post.title}</Link>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

function themeInline(settings: SiteSettings) {
  return {
    ["--brand" as string]: settings.colorPrimary,
    ["--brand-hover" as string]: settings.colorSecondary,
    ["--ok" as string]: settings.colorSuccess,
    ["--danger" as string]: settings.colorWarning,
  };
}
