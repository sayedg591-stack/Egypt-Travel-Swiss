import { API_BASE_URL } from "@/clientApi/apiConfig";

const INVALID_IMAGE_TOKENS = new Set(["null", "undefined", "#", "none", "n/a"]);

export function resolveApiImageUrl(imageUrl?: string | null): string {
  if (!imageUrl || typeof imageUrl !== "string") return "";

  const trimmed = imageUrl.trim();
  if (!trimmed || INVALID_IMAGE_TOKENS.has(trimmed.toLowerCase())) return "";

  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  // Local Next.js public assets
  if (
    trimmed.startsWith("/Trips/") ||
    trimmed.startsWith("/home/") ||
    trimmed.startsWith("/Blog/") ||
    trimmed.startsWith("/Destinations/") ||
    trimmed.startsWith("/Accommodation/") ||
    trimmed.startsWith("/DivingCourses/") ||
    trimmed.startsWith("/Transfers/") ||
    trimmed.startsWith("/Contact/") ||
    trimmed.startsWith("/images/") ||
    trimmed.startsWith("/icons/") ||
    trimmed.startsWith("/logo")
  ) {
    return trimmed;
  }

  const cleanBase = API_BASE_URL.replace(/\/+$/, "");
  const cleanPath = trimmed.replace(/^\/+/, "");
  return `${cleanBase}/${cleanPath}`;
}

export async function urlToFile(
  imageUrl: string,
  filename = "triptype-image.webp"
): Promise<File | null> {
  try {
    const fullUrl = resolveApiImageUrl(imageUrl);
    if (!fullUrl) return null;

    const response = await fetch(fullUrl);
    if (!response.ok) return null;

    const blob = await response.blob();
    const mimeType = blob.type || "image/webp";
    return new File([blob], filename, { type: mimeType });
  } catch {
    return null;
  }
}
