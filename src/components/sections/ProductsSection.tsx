import Link from "next/link";
import { buildWhatsAppUrl } from "@/config/site";

const SUPPLY_LINKS = [
  { label: "Tinta Epson 504", href: "/suministros/tinta-epson-504" },
  { label: "Tinta Epson 544", href: "/suministros/tinta-epson-544" },
  { label: "Tinta Epson 664", href: "/suministros/tinta-epson-664" },
  { label: "Tinta HP GT52 / GT53", href: "/suministros/tinta-hp-gt52-gt53" },
  { label: "Tinta Canon GI-190", href: "/suministros/tinta-canon-gi-190" },
  { label: "Tinta Canon GI-11", href: "/suministros/tinta-canon-gi-11" },
  { label: "Tinta Canon GI-10", href: "/suministros/tinta-canon-gi-10" },
  { label: "Tóner HP y Samsung", href: "/suministros/toner-hp-samsung" },
  { label: "Tóner por kilo Ricoh y HP", href: "/suministros/toner-por-kilo-ricoh-hp" },
] as const;

export default function ProductsSection() {
  return (
    <section id="productos" className="py-14 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-brand-blue font-bold text-xs uppercase">
                Suministros y repuestos
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Tintas, tóner láser y repuestos por referencia
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Cotizamos tintas (Epson, Canon, HP, Brother) y tóner láser (HP, Canon, Brother,
                Kyocera, Ricoh, Samsung y Lexmark). Siempre aclaramos si la opción es original o
                genérica.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, quiero cotizar tintas, tóner o repuestos (indico marca y modelo)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl"
              >
                Cotizar por WhatsApp
              </a>
              <Link
                href="/servicios/venta-suministros"
                className="bg-slate-900 hover:bg-brand-blue text-white font-bold text-xs px-4 py-2.5 rounded-xl"
              >
                Ver catálogo →
              </Link>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
            {SUPPLY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-semibold text-slate-700 hover:text-brand-blue bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
