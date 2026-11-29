import type { Metadata } from "next";
import DivingCoursesPage from "@/components/UserComp/DivingCourses/DivingCoursesPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "diving-courses", "/diving-courses");
}

export default function DivingCoursesRoute() {
  return <DivingCoursesPage />;
}
