import type { Metadata } from "next";
import { Suspense } from "react";
import TripsPage from "@/components/UserComp/Trips/TripsPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "trips", "/trips");
}

export default function TripsRoute() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-[#F7EDE1] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#013E51] border-t-transparent animate-spin" />
        </div>
      }
    >
      <TripsPage />
    </Suspense>
  );
}
