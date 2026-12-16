import SupplyPageTemplate, { buildSupplyMetadata } from "@/components/templates/SupplyPageTemplate";
import { getSupplyBySlug } from "@/data/supplies";

const supply = getSupplyBySlug("toner-hp-samsung")!;

export const metadata = buildSupplyMetadata(supply);

export default function TonerHpSamsungPage() {
  return <SupplyPageTemplate supply={supply} />;
}
