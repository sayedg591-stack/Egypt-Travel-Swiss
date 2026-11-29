import type { Metadata } from "next";
import PublicFaqPage from "@/components/UserComp/Faq/PublicFaqPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "faq", "/faq");
}

export default function FaqPage() {
  return <PublicFaqPage />;
}
