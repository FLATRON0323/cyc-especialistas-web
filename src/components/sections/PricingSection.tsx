import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const PRICES = [
  {
    service: "Diagnóstico en taller (Santa Cruz, Medellín)",
    price: "Desde $40.000",
    note: "Abonable al costo final de la reparación",
    waMessage: "Hola C&C Especialistas, quiero agendar diagnóstico en taller en Santa Cruz.",
  },
  {
    service: "Servicio a domicilio (Valle de Aburrá)",
    price: "$90.000–$120.000",
    note: "Según complejidad, equipo y ubicación",
    waMessage: "Hola C&C Especialistas, quiero solicitar servicio a domicilio en el Valle de Aburrá.",
  },
  {
    service: "Reparación de impresoras y computadores",
    price: "Cotizar por WhatsApp",
    note: "Presupuesto aprobado antes de intervenir",
    waMessage: "Hola C&C Especialistas, quiero cotizar mantenimiento o reparación para mi equipo.",
  },
  {
    service: "Suministros (tintas, tóner y repuestos)",
    price: "Cotizar por WhatsApp",
    note: "Original o genérico declarado según referencia",
    waMessage: "Hola C&C Especialistas, quiero cotizar tintas, tóner o repuestos.",
  },
] as const;

export default function PricingSection() {
  return (
    <section id="tarifas" className="py-16 bg-white border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block text-brand-blue font-bold tracking-widest text-xs uppercase bg-blue-100 px-3.5 py-1 rounded-full">
              Tarifas Base Confirmadas
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
              Precios claros antes de reparar
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Si reparar tu equipo no resulta conveniente frente a uno nuevo, te lo indicamos en el
              diagnóstico antes de intervenir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRICES.map((item) => (
              <div
                key={item.service}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h3 className="font-bold text-slate-900 text-sm leading-snug">{item.service}</h3>
                  <p className="text-xl font-bold text-brand-blue">{item.price}</p>
                  <p className="text-xs text-slate-600">{item.note}</p>
                </div>
                <a
                  href={buildWhatsAppUrl(item.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-colors"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 text-center">
            {SITE_CONFIG.pricing.workshopDiagnosticDetail} {SITE_CONFIG.pricing.homeVisitDetail}
          </p>
        </div>
      </div>
    </section>
  );
}
