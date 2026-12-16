import SupplyPageTemplate, { buildSupplyMetadata } from "@/components/templates/SupplyPageTemplate";
import { getSupplyBySlug } from "@/data/supplies";

const supply = getSupplyBySlug("toner-por-kilo-ricoh-hp")!;

export const metadata = buildSupplyMetadata(supply);

export default function TonerPorKiloRicohHpPage() {
  return <SupplyPageTemplate supply={supply} />;
}
