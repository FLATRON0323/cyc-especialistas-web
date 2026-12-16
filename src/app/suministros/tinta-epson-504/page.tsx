import SupplyPageTemplate, { buildSupplyMetadata } from "@/components/templates/SupplyPageTemplate";
import { getSupplyBySlug } from "@/data/supplies";

const supply = getSupplyBySlug("tinta-epson-504")!;

export const metadata = buildSupplyMetadata(supply);

export default function TintaEpson504Page() {
  return <SupplyPageTemplate supply={supply} />;
}
