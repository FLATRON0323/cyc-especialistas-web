import SupplyPageTemplate, { buildSupplyMetadata } from "@/components/templates/SupplyPageTemplate";
import { getSupplyBySlug } from "@/data/supplies";

const supply = getSupplyBySlug("tinta-hp-gt52-gt53")!;

export const metadata = buildSupplyMetadata(supply);

export default function TintaHpGt52Gt53Page() {
  return <SupplyPageTemplate supply={supply} />;
}
