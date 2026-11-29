import type { Metadata } from "next";
import { Suspense } from "react";
import CartPage from "@/components/UserComp/Cart/CartPage";
import { buildPageMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return buildPageMetadata({
    locale: local,
    pathSuffix: "/cart",
    title: "Your Cart",
    description: "Review your selected Egypt tours and travel services.",
    noIndex: true,
  });
}

export default function CartRoute() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-[#F7EDE1] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#013E51] border-t-transparent animate-spin" />
        </div>
      }
    >
      <CartPage />
    </Suspense>
  );
}
