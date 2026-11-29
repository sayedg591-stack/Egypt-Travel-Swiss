import type { Metadata } from "next";
import CategoriesPage from "@/components/UserComp/Categories/CategoriesPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "categories", "/categories");
}

export default function CategoriesRoute() {
  return <CategoriesPage />;
}
