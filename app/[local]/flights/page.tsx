import type { Metadata } from "next";
import { Suspense } from "react";
import FlightsPage from "@/components/UserComp/Flights/FlightsPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "flights", "/flights");
}

export default function FlightsRoutePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F2]" />}>
      <FlightsPage />
    </Suspense>
  );
}
