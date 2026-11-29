import type { Metadata } from "next";
import AccommodationPage from "@/components/UserComp/Accommodation/AccommodationPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "accommodation", "/accommodation");
}

export default function AccommodationRoute() {
  return <AccommodationPage />;
}
