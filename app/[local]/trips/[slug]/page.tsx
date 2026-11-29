import type { Metadata } from "next";
import TripDetailPage from "@/components/UserComp/Trips/Details/TripDetailPage";
import {
  buildPageMetadata,
  fetchTripSeo,
  getLocalizedRouteMetadata,
} from "@/shared/utils/seo";

interface TripDetailRouteProps {
  params: Promise<{ local: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: TripDetailRouteProps): Promise<Metadata> {
  const { local, slug } = await params;
  const pathSuffix = `/trips/${encodeURIComponent(slug)}`;
  const seo = await fetchTripSeo(slug, local);

  if (!seo) {
    return getLocalizedRouteMetadata(local, "trips", pathSuffix);
  }

  return buildPageMetadata({
    locale: local,
    pathSuffix,
    title: seo.title,
    description: seo.description,
    image: seo.image,
  });
}

export default async function TripDetailRoute({
  params,
}: TripDetailRouteProps) {
  const { local, slug } = await params;
  return <TripDetailPage slug={slug} locale={local} />;
}
