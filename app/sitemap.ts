import type { MetadataRoute } from "next";
import { API_BASE_URL } from "@/clientApi/apiConfig";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "@/features/i18n/i18nConfig";
import { SITE_URL } from "@/shared/utils/seo";
import {
  buildAccommodationDetailsPath,
  buildBlogDetailsPath,
  buildDivingCourseDetailsPath,
  buildTripDetailsPath,
} from "@/shared/utils/slugify";

export const revalidate = 3600;

const STATIC_PATHS = [
  { path: "", changeFrequency: "daily" as const, priority: 1.0 },
  { path: "/trips", changeFrequency: "daily" as const, priority: 0.9 },
  { path: "/destinations", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/accommodation", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/diving-courses", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/transfers", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/flights", changeFrequency: "weekly" as const, priority: 0.75 },
  { path: "/categories", changeFrequency: "weekly" as const, priority: 0.75 },
  { path: "/trip-types", changeFrequency: "weekly" as const, priority: 0.75 },
  { path: "/blog", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/faq", changeFrequency: "monthly" as const, priority: 0.65 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.7 },
];

function buildAlternates(pathSuffix: string) {
  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = `${SITE_URL}/${loc}${pathSuffix}`;
  }
  languages["x-default"] = `${SITE_URL}/${DEFAULT_LOCALE}${pathSuffix}`;
  return { languages };
}

interface SitemapItemRecord {
  id: string;
  label: string;
}

async function fetchItems(
  endpoint: string,
  nestedDataArray = false
): Promise<SitemapItemRecord[]> {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 3600 },
      headers: { "Accept-Language": "en" },
    });
    if (!res.ok) return [];
    const json = await res.json();
    const raw = nestedDataArray ? json?.data?.data : (json?.data ?? json?.Data);
    if (!Array.isArray(raw)) return [];
    return raw
      .map((item: { id?: string | number; name?: string; title?: string }) => ({
        id: item?.id !== undefined && item?.id !== null ? String(item.id) : "",
        label: String(item?.name || item?.title || ""),
      }))
      .filter((item) => Boolean(item.id));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_PATHS) {
    const alternates = buildAlternates(route.path);
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
      });
    }
  }

  const [tripItems, blogItems, hotelItems, divingCourseItems] = await Promise.all([
    fetchItems("/api/Trips?PageNumber=1&PageSize=100"),
    fetchItems("/api/Blogs?PageNumber=1&PageSize=100"),
    fetchItems("/api/Hotels?PageNumber=1&PageSize=100"),
    fetchItems("/api/DivingCourses?pageNumber=1&pageSize=100", true),
  ]);

  const dynamicGroups = [
    {
      items: tripItems,
      priority: 0.8,
      buildPath: (locale: string, item: SitemapItemRecord) =>
        buildTripDetailsPath(locale, item.id, item.label),
    },
    {
      items: blogItems,
      priority: 0.75,
      buildPath: (locale: string, item: SitemapItemRecord) =>
        buildBlogDetailsPath(locale, item.id, item.label),
    },
    {
      items: hotelItems,
      priority: 0.75,
      buildPath: (locale: string, item: SitemapItemRecord) =>
        buildAccommodationDetailsPath(locale, item.id, item.label),
    },
    {
      items: divingCourseItems,
      priority: 0.75,
      buildPath: (locale: string, item: SitemapItemRecord) =>
        buildDivingCourseDetailsPath(locale, item.id, item.label),
    },
  ];

  for (const group of dynamicGroups) {
    for (const item of group.items) {
      const enFullPath = group.buildPath(DEFAULT_LOCALE, item);
      const pathSuffix = enFullPath.replace(new RegExp(`^/${DEFAULT_LOCALE}`), "");
      const alternates = buildAlternates(pathSuffix);
      for (const locale of SUPPORTED_LOCALES) {
        entries.push({
          url: `${SITE_URL}${group.buildPath(locale, item)}`,
          lastModified: now,
          changeFrequency: "weekly",
          priority: group.priority,
          alternates,
        });
      }
    }
  }

  return entries;
}
