import type { Metadata } from "next";
import TripTypesPage from "@/components/UserComp/TripTypes/TripTypesPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "trip-types", "/trip-types");
}

export default function TripTypesRoute() {
  return <TripTypesPage />;
}
