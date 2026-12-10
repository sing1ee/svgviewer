import { ExternalLink } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

type LinkItem = {
  name: string;
  url: string;
  description?: string;
  tag?: string;
};

// 只允许 http(s) 链接，防止远程配置被注入 javascript: 等危险协议
function isSafeUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

const PROJECTS_JSON_URL = 'https://cdn.deepbolt.xyz/indie/projects.json';
const FETCH_TIMEOUT_MS = 3000; // 3 秒超时，避免拖慢首页 SSR

async function fetchProjects(): Promise<LinkItem[]> {
  try {
    const response = await fetch(PROJECTS_JSON_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data)) {
        return data.filter(
          (item): item is LinkItem =>
            typeof item?.name === 'string' &&
            typeof item?.url === 'string' &&
            isSafeUrl(item.url)
        );
      }
    }
  } catch {
    // ignore errors
  }

  return [];
}

export default async function FriendsSection() {
  const links = await fetchProjects();

  if (links.length === 0) return null;

  const t = await getTranslations('indieProjects');

  return (
    <section className="container mx-auto px-6 py-12 md:py-16">
      <div className="max-w-5xl mx-auto border-t border-border/40 pt-12 md:pt-14">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">
            {t('eyebrow')}
          </p>
          <h2 className="font-poppins text-xl md:text-2xl font-semibold text-foreground mb-2">
            {t('title')}
          </h2>
          <p className="text-sm md:text-base text-foreground/65 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((link) => {
            const description = link.description?.trim();
            const hostname = getHostname(link.url);

            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={description ? `${link.name} — ${description}` : link.name}
                className="group flex flex-col justify-between rounded-xl border border-border/40 bg-card/60 p-4 md:p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-card hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-sm md:text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                      {link.name}
                    </h3>
                    <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                      {link.tag && (
                        <span className="rounded-full bg-muted/80 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                          {link.tag}
                        </span>
                      )}
                      <ExternalLink
                        className="h-3.5 w-3.5 text-muted-foreground/60 transition-all duration-200 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {description ? (
                    <p className="mt-2 text-xs md:text-sm leading-relaxed text-foreground/65 line-clamp-2">
                      {description}
                    </p>
                  ) : (
                    hostname && (
                      <p className="mt-1.5 text-xs text-muted-foreground/80">
                        {hostname}
                      </p>
                    )
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
