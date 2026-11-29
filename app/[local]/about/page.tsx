import type { Metadata } from "next";
import AboutPage from "@/components/UserComp/About/AboutPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "about", "/about");
}

export default function AboutRoute() {
  return <AboutPage />;
}
