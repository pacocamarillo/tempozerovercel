import Link from "next/link";
import { notFound } from "next/navigation";
import { organizationFromRequestHost } from "@/lib/tenant";
import { listPublishedNews } from "@/modules/site/news";

export default async function NoticiasIndexPage() {
  const organization = await organizationFromRequestHost();
  if (!organization) notFound();
  const news = await listPublishedNews(organization.id);

  return (
    <div className="stack public-home">
      <header>
        <p className="event-kicker">{organization.name}</p>
        <h1>Noticias</h1>
      </header>
      {news.length === 0 ? (
        <p className="empty">Todavía no hay noticias publicadas.</p>
      ) : (
        <ul className="feature-list">
          {news.map((post) => (
            <li key={post.id}>
              <Link href={`/noticias/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      )}
      <p className="hint">
        <Link href="/">Volver al inicio</Link>
      </p>
    </div>
  );
}
