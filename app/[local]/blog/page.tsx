import type { Metadata } from "next";
import BlogPage from "@/components/UserComp/Blog/BlogPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "blog", "/blog");
}

export default function BlogRoute() {
  return <BlogPage />;
}
