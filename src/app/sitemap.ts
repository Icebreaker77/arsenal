import type { MetadataRoute } from 'next';
import { getReports, reportPath } from '@/lib/content';
import { SITE } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: `${SITE}/`, changeFrequency: 'weekly', priority: 1 }, { url: `${SITE}/raporty/`, changeFrequency: 'weekly', priority: .9 }, ...getReports().filter((r) => r.reviewed).map((r) => ({ url: `${SITE}${reportPath(r.id)}`, lastModified: r.updated, changeFrequency: 'monthly' as const, priority: .7 }))]; }
