import type { Metadata } from "next";
import AccommodationDetailPage from "@/components/UserComp/Accommodation/AccommodationDetailPage";
import {
  buildPageMetadata,
  fetchHotelSeo,
  getLocalizedRouteMetadata,
} from "@/shared/utils/seo";

interface AccommodationDetailRouteProps {
  params: Promise<{ local: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: AccommodationDetailRouteProps): Promise<Metadata> {
  const { local, slug } = await params;
  const pathSuffix = `/accommodation/${encodeURIComponent(slug)}`;
  const seo = await fetchHotelSeo(slug, local);

  if (!seo) {
    return getLocalizedRouteMetadata(local, "accommodation", pathSuffix);
  }

  return buildPageMetadata({
    locale: local,
    pathSuffix,
    title: seo.title,
    description: seo.description,
    image: seo.image,
  });
}

export default async function AccommodationDetailRoute({
  params,
}: AccommodationDetailRouteProps) {
  const { local, slug } = await params;
  return <AccommodationDetailPage slug={slug} locale={local} />;
}
