import type { MetadataRoute } from "next";
import { API_BASE_URL } from "@/clientApi/apiConfig";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "@/features/i18n/i18nConfig";
import { SITE_URL } from "@/shared/utils/seo";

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

async function fetchIds(endpoint: string, nestedDataArray = false): Promise<string[]> {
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
      .map((item: { id?: string | number }) =>
        item?.id !== undefined && item?.id !== null ? String(item.id) : ""
      )
      .filter(Boolean);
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

  const [tripIds, blogIds, hotelIds, divingCourseIds] = await Promise.all([
    fetchIds("/api/Trips?PageNumber=1&PageSize=100"),
    fetchIds("/api/Blogs?PageNumber=1&PageSize=100"),
    fetchIds("/api/Hotels?PageNumber=1&PageSize=100"),
    fetchIds("/api/DivingCourses?pageNumber=1&pageSize=100", true),
  ]);

  const dynamicGroups = [
    { prefix: "/trips/", ids: tripIds, priority: 0.8 },
    { prefix: "/blog/", ids: blogIds, priority: 0.75 },
    { prefix: "/accommodation/", ids: hotelIds, priority: 0.75 },
    { prefix: "/diving-courses/", ids: divingCourseIds, priority: 0.75 },
  ];

  for (const group of dynamicGroups) {
    for (const id of group.ids) {
      const pathSuffix = `${group.prefix}${encodeURIComponent(id)}`;
      const alternates = buildAlternates(pathSuffix);
      for (const locale of SUPPORTED_LOCALES) {
        entries.push({
          url: `${SITE_URL}/${locale}${pathSuffix}`,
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
