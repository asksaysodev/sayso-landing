import { MetadataRoute } from 'next';
import { getAllPostsMeta } from '@/lib/blog';
import { siteUrl } from '@/lib/config';
import { getAllNavHrefs } from '@/lib/navigation';
import { getAllGlossaryEntries } from '@/lib/content/glossary';
import { getAllObjectionEntries } from '@/lib/content/objections';
import { getAllProductEntries } from '@/lib/content/products';
import { getAllPartnerIntegrations } from '@/lib/content/partner-integrations';
import { getAllUseCaseEntries } from '@/lib/content/for';
import { getAllCaseStudyEntries } from '@/lib/content/case-studies';
import { getAllHelpArticles } from '@/lib/help';
import { HELP_SECTIONS } from '@/lib/help-sections';
import { TOPIC_HUB_PAGES } from '@/lib/content/topic-hub-pages';

// Regenerate hourly so scheduled posts enter the sitemap when their publishedAt
// date passes, without waiting for a manual redeploy. Matches the blog pages'
// revalidate interval so the sitemap and the published pages stay in sync.
export const revalidate = 3600;

/** Paths that should never appear in the sitemap. */
const EXCLUDED_PATHS = new Set([
  '/privacy',
  '/terms',
  '/founderpricing', // noindex: time-limited promo overlapping /pricing/
  '/request-demo', // noindex: duplicates the /demo/ booking page
]);

/**
 * Last meaningful content change (YYYY-MM-DD) for each static page in the
 * sitemap, used as its lastmod. Bump the date when you change a page's
 * content. /blog is omitted because it uses the newest post's updatedAt.
 * Content entries (glossary, objections, products, /for/, integration
 * partners, case studies) carry their own updatedAt field instead.
 */
const STATIC_PAGE_UPDATED_AT: Record<string, string> = {
  '/': '2026-11-06',
  '/demo': '2026-11-06',
  '/download': '2026-11-06',
  '/products': '2026-05-09',
  '/for': '2026-11-05',
  '/integrations': '2026-12-03',
  '/objections': '2026-11-24',
  '/glossary': '2026-11-24',
  '/help': '2026-11-23',
  '/tools/prospecting-calculator': '2026-11-07',
  '/resources': '2026-11-24',
  '/resources/script-book': '2026-11-24',
  '/why-sayso': '2026-11-06',
  '/differences': '2026-11-06',
  '/pricing': '2026-11-05',
  '/about': '2026-11-08',
  '/careers': '2026-11-08',
  '/author/kuvaal-patel': '2026-11-13',
  '/faq': '2026-11-25',
  '/security': '2026-10-04',
  '/contact': '2026-06-14',
  '/agent': '2026-12-05',
  '/broker': '2026-12-05',
  '/sales-leader': '2026-12-05',
  '/case-studies': '2026-12-05',
  '/referral': '2026-10-04',
  '/affiliate': '2026-10-04',
};

/** Priority overrides by exact path. */
const PRIORITY_MAP: Record<string, number> = {
  '/': 1.0,
  '/demo': 0.9,
  '/blog': 0.9,
  '/pricing': 0.8,
  '/contact': 0.7,
};

/** Default priority by path prefix. */
function getPriority(path: string): number {
  if (PRIORITY_MAP[path] !== undefined) return PRIORITY_MAP[path];
  if (path.startsWith('/products/')) return 0.7;
  if (path.startsWith('/for/')) return 0.7;
  if (path.startsWith('/integrations')) return 0.7;
  if (path.startsWith('/objections')) return 0.7;
  if (path.startsWith('/glossary')) return 0.5;
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostsMeta();
  const newestPostUpdatedAt = posts.reduce(
    (newest, post) => (post.updatedAt > newest ? post.updatedAt : newest),
    '',
  );

  // Content entry pages, listed from their loaders so new entries (including new
  // integration partners) enter the sitemap automatically.
  const contentSections: { entries: { slug: string; updatedAt: string }[]; prefix: string; priority: number }[] = [
    { entries: getAllGlossaryEntries(), prefix: '/glossary', priority: 0.5 },
    { entries: getAllObjectionEntries(), prefix: '/objections', priority: 0.7 },
    { entries: getAllProductEntries(), prefix: '/products', priority: 0.7 },
    { entries: getAllPartnerIntegrations(), prefix: '/integrations/partners', priority: 0.7 },
    { entries: getAllUseCaseEntries(), prefix: '/for', priority: 0.7 },
    { entries: getAllCaseStudyEntries(), prefix: '/case-studies', priority: 0.7 },
  ];
  const contentPaths = new Set(
    contentSections.flatMap(({ entries, prefix }) => entries.map((entry) => `${prefix}/${entry.slug}`)),
  );

  // Static pages: everything registered in the nav (including the script book,
  // a featured Resources link), plus homepage, demo and download.
  const navHrefs = getAllNavHrefs();
  // The author page is linked only from blog bylines, and the persona landing pages
  // (/agent, /broker, /sales-leader) are not in the nav, so they are listed here.
  const allStaticPaths = new Set([
    '/',
    '/demo',
    '/download',
    '/author/kuvaal-patel',
    '/agent',
    '/broker',
    '/sales-leader',
    ...navHrefs,
  ]);

  // Skip excluded paths and the child pages the content loaders already list
  // (persona and product pages are registered in the nav too).
  const staticPages: MetadataRoute.Sitemap = Array.from(allStaticPaths)
    .filter((path) => !EXCLUDED_PATHS.has(path) && !contentPaths.has(path))
    .map((path) => {
      const updatedAt = path === '/blog' ? newestPostUpdatedAt : STATIC_PAGE_UPDATED_AT[path];
      if (!updatedAt) {
        throw new Error(`Sitemap: add a date for "${path}" to STATIC_PAGE_UPDATED_AT in app/sitemap.ts`);
      }
      return {
        url: `${siteUrl}${path.replace(/\/?$/, '/')}`,
        lastModified: new Date(updatedAt),
        changeFrequency: 'weekly' as const,
        priority: getPriority(path),
      };
    });

  // Blog post pages
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: post.type === 'pillar' ? 0.9 : post.type === 'supporting' ? 0.7 : 0.6,
  }));

  // Blog category pages are intentionally omitted: they are noindex, so submitting
  // them in the sitemap sends Google a conflicting signal and wastes crawl budget.
  // Their internal (follow) links still let crawlers discover the posts.

  const contentPages: MetadataRoute.Sitemap = contentSections.flatMap(({ entries, prefix, priority }) =>
    entries.map((entry) => ({
      url: `${siteUrl}${prefix}/${entry.slug}/`,
      lastModified: new Date(entry.updatedAt),
      changeFrequency: 'weekly' as const,
      priority,
    })),
  );

  // Topic hubs under /resources/ (not in the nav, so listed here).
  const topicHubPages: MetadataRoute.Sitemap = TOPIC_HUB_PAGES.map((page) => ({
    url: `${siteUrl}/resources/${page.slug}/`,
    lastModified: new Date(page.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Help Center: section pages (dated by their newest article) and every article.
  const helpArticles = getAllHelpArticles();
  const helpPages: MetadataRoute.Sitemap = [
    ...HELP_SECTIONS.map((sec) => {
      const newest = helpArticles.filter((a) => a.section === sec.id).reduce((d, a) => (a.updated > d ? a.updated : d), '');
      return newest
        ? { url: `${siteUrl}/help/${sec.id}/`, lastModified: new Date(newest), changeFrequency: 'weekly' as const, priority: 0.5 }
        : null;
    }).filter((p): p is NonNullable<typeof p> => p !== null),
    ...helpArticles.map((a) => ({
      url: `${siteUrl}${a.url}`,
      lastModified: new Date(a.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),
  ];

  return [...staticPages, ...topicHubPages, ...blogPages, ...contentPages, ...helpPages];
}
