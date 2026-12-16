import SupplyPageTemplate, { buildSupplyMetadata } from "@/components/templates/SupplyPageTemplate";
import { getSupplyBySlug } from "@/data/supplies";

const supply = getSupplyBySlug("tinta-epson-544")!;

export const metadata = buildSupplyMetadata(supply);

export default function TintaEpson544Page() {
  return <SupplyPageTemplate supply={supply} />;
}
