import SupplyPageTemplate, { buildSupplyMetadata } from "@/components/templates/SupplyPageTemplate";
import { getSupplyBySlug } from "@/data/supplies";

const supply = getSupplyBySlug("tinta-canon-gi-10")!;

export const metadata = buildSupplyMetadata(supply);

export default function TintaCanonGi10Page() {
  return <SupplyPageTemplate supply={supply} />;
}
