import type { Metadata } from "next";
import ContactPage from "@/components/UserComp/Contact/ContactPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "contact", "/contact");
}

export default function ContactRoute() {
  return <ContactPage />;
}
