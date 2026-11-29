import type { Metadata } from "next";
import HomePage from "@/components/UserComp/Home/HomePage";
import { fetchHeroImages } from "@/shared/utils/fetchHeroImages";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

interface HomeRouteProps {
  params: Promise<{ local: string }>;
}

export async function generateMetadata({
  params,
}: HomeRouteProps): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "home", "");
}

export default async function HomeRoute({ params }: HomeRouteProps) {
  const { local } = await params;
  const heroImages = await fetchHeroImages(local);

  return <HomePage initialHeroImages={heroImages} />;
}
