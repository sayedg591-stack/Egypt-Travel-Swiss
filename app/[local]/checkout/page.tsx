import type { Metadata } from "next";
import { Suspense } from "react";
import BookingFormPage from "@/components/UserComp/Bookings/BookingFormPage";
import { buildPageMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return buildPageMetadata({
    locale: local,
    pathSuffix: "/checkout",
    title: "Checkout",
    description: "Complete your Egypt Travel Swiss booking details.",
    noIndex: true,
  });
}

export default function CheckoutRoute() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-[#F7EDE1] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#013E51] border-t-transparent animate-spin" />
        </div>
      }
    >
      <BookingFormPage />
    </Suspense>
  );
}
