import type { Metadata } from "next";
import SingleDivingCoursePage from "@/components/UserComp/DivingCourses/Details/SingleDivingCoursePage";
import {
  buildPageMetadata,
  fetchDivingCourseSeo,
  getLocalizedRouteMetadata,
} from "@/shared/utils/seo";

interface SingleDivingCourseRouteProps {
  params: Promise<{ local: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: SingleDivingCourseRouteProps): Promise<Metadata> {
  const { local, slug } = await params;
  const pathSuffix = `/diving-courses/${encodeURIComponent(slug)}`;
  const seo = await fetchDivingCourseSeo(slug, local);

  if (!seo) {
    return getLocalizedRouteMetadata(local, "diving-courses", pathSuffix);
  }

  return buildPageMetadata({
    locale: local,
    pathSuffix,
    title: seo.title,
    description: seo.description,
    image: seo.image,
  });
}

export default async function SingleDivingCourseRoute({
  params,
}: SingleDivingCourseRouteProps) {
  const { local, slug } = await params;
  return <SingleDivingCoursePage slug={slug} locale={local} />;
}
