import { API_BASE_URL } from "@/clientApi/apiConfig";
import { HeroImageItem } from "@/models/heroImage";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

/**
 * Server-side fetch for homepage hero images.
 * Uses Next.js built-in `fetch` cache (`force-cache`) so the result is fetched
 * once per locale and reused across requests.
 */
export async function fetchHeroImages(locale?: string): Promise<HeroImageItem[]> {
  try {
    const language = localeToBackendLanguage(locale);
    const url = `${API_BASE_URL}/api/HeroImage/GetAll?PageNumber=1&PageSize=20`;

    const res = await fetch(url, {
      cache: "force-cache",
      headers: {
        "Accept-Language": language.toLowerCase(),
      },
    });

    if (!res.ok) return [];

    const json = await res.json();
    const items: HeroImageItem[] = Array.isArray(json?.data) ? json.data : [];
    return [...items].sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [];
  }
}
