import type { Metadata } from "next";
import TransferPage from "@/components/UserComp/Transfers/TransferPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "transfers", "/transfers");
}

export default function TransfersRoute() {
  return <TransferPage />;
}
