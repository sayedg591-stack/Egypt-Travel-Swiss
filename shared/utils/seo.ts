import type { Metadata } from "next";
import { API_BASE_URL } from "@/clientApi/apiConfig";
import {
  DEFAULT_LOCALE,
  isValidLocale,
  SUPPORTED_LOCALES,
  SupportedLocale,
} from "@/features/i18n/i18nConfig";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { ROUTE_SEO_COPY, SeoRouteKey } from "@/shared/utils/seoCopy";
import {
  parseNumericIdFromSlug,
  parseUuidFromSlug,
} from "@/shared/utils/slugify";

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://egypttravelswiss.com";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");
export const SITE_NAME = "Egypt Travel Swiss";
export const DEFAULT_OG_IMAGE = "/home/hero/Hero.png";

const LOCALE_TO_OG: Record<SupportedLocale, string> = {
  en: "en_US",
  fr: "fr_FR",
  ru: "ru_RU",
  ro: "ro_RO",
  it: "it_IT",
};

export function resolveSupportedLocale(locale?: string): SupportedLocale {
  if (locale && isValidLocale(locale)) return locale;
  return DEFAULT_LOCALE;
}

export function buildLocaleAlternates(
  locale: string | undefined,
  pathSuffix = ""
): NonNullable<Metadata["alternates"]> {
  const safeLocale = resolveSupportedLocale(locale);
  const cleanSuffix = pathSuffix.startsWith("/") || pathSuffix === ""
    ? pathSuffix
    : `/${pathSuffix}`;

  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = `${SITE_URL}/${loc}${cleanSuffix}`;
  }
  languages["x-default"] = `${SITE_URL}/${DEFAULT_LOCALE}${cleanSuffix}`;

  return {
    canonical: `${SITE_URL}/${safeLocale}${cleanSuffix}`,
    languages,
  };
}

interface BuildPageMetadataOptions {
  locale?: string;
  pathSuffix?: string;
  title: string;
  description: string;
  image?: string | null;
  noIndex?: boolean;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  locale,
  pathSuffix = "",
  title,
  description,
  image,
  noIndex = false,
  type = "website",
  absoluteTitle = false,
}: BuildPageMetadataOptions): Metadata {
  const safeLocale = resolveSupportedLocale(locale);
  const resolvedImage = resolveApiImageUrl(image) || DEFAULT_OG_IMAGE;
  const fullTitle =
    absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: buildLocaleAlternates(safeLocale, pathSuffix),
    openGraph: {
      title: fullTitle,
      description,
      url: `${SITE_URL}/${safeLocale}${pathSuffix}`,
      siteName: SITE_NAME,
      locale: LOCALE_TO_OG[safeLocale],
      type,
      images: [
        {
          url: resolvedImage,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [resolvedImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function getLocalizedRouteMetadata(
  locale: string | undefined,
  routeKey: SeoRouteKey,
  pathSuffix: string
): Metadata {
  const safeLocale = resolveSupportedLocale(locale);
  const copy = ROUTE_SEO_COPY[routeKey][safeLocale] ?? ROUTE_SEO_COPY[routeKey].en;

  return buildPageMetadata({
    locale: safeLocale,
    pathSuffix,
    title: copy.title,
    description: copy.description,
    absoluteTitle: routeKey === "home",
  });
}

async function fetchJsonForSeo<T>(
  endpoint: string,
  locale?: string
): Promise<T | null> {
  try {
    const language = localeToBackendLanguage(locale);
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 3600 },
      headers: {
        "Accept-Language": language,
      },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.data ?? json?.Data ?? null) as T | null;
  } catch {
    return null;
  }
}

export interface DetailSeoData {
  title: string;
  description: string;
  image?: string | null;
}

function cleanSeoDescription(raw?: string | null, fallback = ""): string {
  if (!raw) return fallback;
  const plain = raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return plain ? plain.slice(0, 160) : fallback;
}

export async function fetchTripSeo(
  slugOrId: string,
  locale?: string
): Promise<DetailSeoData | null> {
  const id = parseNumericIdFromSlug(slugOrId);
  if (!id) return null;

  const data = await fetchJsonForSeo<{
    name?: string;
    description?: string;
    mainImageUrl?: string;
    images?: Array<{ imageUrl?: string }>;
  }>(`/api/Trips/${id}`, locale);

  if (!data?.name) return null;
  return {
    title: data.name,
    description: cleanSeoDescription(
      data.description,
      ROUTE_SEO_COPY.trips[resolveSupportedLocale(locale)].description
    ),
    image: data.mainImageUrl || data.images?.[0]?.imageUrl,
  };
}

export async function fetchBlogSeo(
  slugOrId: string,
  locale?: string
): Promise<DetailSeoData | null> {
  const id = parseNumericIdFromSlug(slugOrId);
  if (!id) return null;

  const data = await fetchJsonForSeo<{
    title?: string;
    shortDescription?: string;
    description?: string;
    content?: string;
    imageUrl?: string;
  }>(`/api/Blogs/${id}`, locale);

  if (!data?.title) return null;
  return {
    title: data.title,
    description: cleanSeoDescription(
      data.shortDescription || data.description || data.content,
      ROUTE_SEO_COPY.blog[resolveSupportedLocale(locale)].description
    ),
    image: data.imageUrl,
  };
}

export async function fetchHotelSeo(
  slugOrId: string,
  locale?: string
): Promise<DetailSeoData | null> {
  const id = parseNumericIdFromSlug(slugOrId);
  if (!id) return null;

  const language = localeToBackendLanguage(locale).toLowerCase();
  const data = await fetchJsonForSeo<{
    name?: string;
    description?: string;
    mainImageUrl?: string;
    images?: Array<{ imageUrl?: string }>;
  }>(`/api/Hotels/${id}?language=${language}`, locale);

  if (!data?.name) return null;
  return {
    title: data.name,
    description: cleanSeoDescription(
      data.description,
      ROUTE_SEO_COPY.accommodation[resolveSupportedLocale(locale)].description
    ),
    image: data.mainImageUrl || data.images?.[0]?.imageUrl,
  };
}

export async function fetchDivingCourseSeo(
  slugOrId: string,
  locale?: string
): Promise<DetailSeoData | null> {
  const id = parseUuidFromSlug(slugOrId);
  if (!id) return null;

  const data = await fetchJsonForSeo<{
    name?: string;
    title?: string;
    description?: string;
    mainImageUrl?: string;
    imageUrl?: string;
    images?: Array<{ imageUrl?: string; url?: string }>;
  }>(`/api/DivingCourses/${encodeURIComponent(id)}`, locale);

  const title = data?.name || data?.title;
  if (!title) return null;
  return {
    title,
    description: cleanSeoDescription(
      data?.description,
      ROUTE_SEO_COPY["diving-courses"][resolveSupportedLocale(locale)].description
    ),
    image:
      data?.mainImageUrl ||
      data?.imageUrl ||
      data?.images?.[0]?.imageUrl ||
      data?.images?.[0]?.url,
  };
}
