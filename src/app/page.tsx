import { hasDatabase } from "@/db/client";
import { organizationFromRequestHost } from "@/lib/tenant";
import { MarketingChrome } from "@/marketing/marketing-chrome";
import { MarketingHomePage } from "@/marketing/home-page";
import { listPublishedNews } from "@/modules/site/news";
import { getSiteSettings } from "@/modules/site/settings";
import { listPublishedEvents, splitPublishedEvents } from "@/modules/events/public-list";
import { PublicHomePage } from "./(public)/home-page";
import { PublicChrome } from "./(public)/chrome";

export const revalidate = 60;

export default async function HomePage() {
  if (hasDatabase()) {
    try {
      const organization = await organizationFromRequestHost();
      if (organization) {
        const settings = await getSiteSettings(organization.id);
        if (!settings.active) {
          return (
            <PublicChrome organizationName={organization.name}>
              <div className="stack auth-card">
                <h1>{organization.name}</h1>
                <p className="lede">El sitio público está apagado por ahora.</p>
                <a className="button" href="/login">
                  Ir al acceso
                </a>
              </div>
            </PublicChrome>
          );
        }

        const [news, events] = await Promise.all([
          listPublishedNews(organization.id),
          listPublishedEvents(organization.id),
        ]);
        const { upcoming } = splitPublishedEvents(events);
        return (
          <PublicChrome organizationName={organization.name}>
            <PublicHomePage
              organizationName={organization.name}
              settings={settings}
              upcoming={upcoming}
              news={news.map((post) => ({
                id: post.id,
                title: post.title,
                slug: post.slug,
                excerpt: post.excerpt,
                imageDataUrl: post.imageDataUrl,
                publishedAt: post.publishedAt,
              }))}
            />
          </PublicChrome>
        );
      }
    } catch {
      // fall through to marketing site
    }
  }

  return (
    <MarketingChrome>
      <MarketingHomePage />
    </MarketingChrome>
  );
}
