import { CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export default function PricingSection() {
  const prices = [
    {
      service: "Diagnóstico técnico en taller (Santa Cruz, Medellín)",
      price: "Desde $40.000",
      note: "Abonable al costo final de la reparación",
      waMessage: "Hola C&C Especialistas, quiero agendar diagnóstico en taller en Santa Cruz.",
    },
    {
      service: "Servicio técnico a domicilio (Valle de Aburrá)",
      price: "$90.000–$120.000",
      note: "Según complejidad, equipo y ubicación",
      waMessage: "Hola C&C Especialistas, quiero solicitar servicio a domicilio en el Valle de Aburrá.",
    },
    {
      service: "Mantenimiento preventivo y correctivo de impresoras",
      price: "Cotizar por WhatsApp",
      note: "Según marca, modelo y falla",
      waMessage: "Hola C&C Especialistas, quiero cotizar mantenimiento para mi impresora.",
    },
    {
      service: "Mantenimiento, limpieza térmica y actualización SSD/RAM",
      price: "Cotizar por WhatsApp",
      note: "Según modelo de computador y capacidad",
      waMessage: "Hola C&C Especialistas, quiero cotizar mantenimiento o actualización SSD/RAM para mi computador.",
    },
    {
      service: "Suministros (tintas, tóner y repuestos)",
      price: "Cotizar por WhatsApp",
      note: "Original o genérico declarado según referencia",
      waMessage: "Hola C&C Especialistas, quiero cotizar tintas, tóner o repuestos.",
    },
  ];

  return (
    <section id="tarifas" className="py-24 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-14 items-center">
          <div className="lg:w-5/12">
            <span className="text-brand-blue font-black tracking-widest text-sm uppercase bg-blue-100 px-4 py-1 rounded-full">
              Tarifas Base Confirmadas
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 mt-6 tracking-tight leading-tight">
              Precios claros antes de <span className="text-brand-blue">reparar</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
              Si determinamos que la reparación de tu equipo cuesta más de lo conveniente frente a
              uno nuevo, te lo decimos en el diagnóstico para que tomes la mejor decisión.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3 text-slate-700 font-bold text-sm sm:text-base">
                <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={20} aria-hidden="true" />
                <span>Diagnóstico en taller desde $40.000, abonable si apruebas la reparación</span>
              </li>
              <li className="flex items-start gap-3 text-slate-700 font-bold text-sm sm:text-base">
                <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={20} aria-hidden="true" />
                <span>Repuestos y suministros originales o genéricos, siempre aclarados antes de instalar</span>
              </li>
              <li className="flex items-start gap-3 text-slate-700 font-bold text-sm sm:text-base">
                <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={20} aria-hidden="true" />
                <span>Presupuesto confirmado por WhatsApp antes de intervenir el equipo</span>
              </li>
            </ul>
          </div>

          <div className="lg:w-7/12 w-full">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-xl relative">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-200">
                      <th className="py-4 px-4 text-slate-600 uppercase text-xs font-black tracking-widest w-1/2">
                        Servicio
                      </th>
                      <th className="py-4 px-4 text-slate-600 uppercase text-xs font-black tracking-widest border-l border-slate-200">
                        Tarifa (COP)
                      </th>
                      <th className="py-4 px-4 text-slate-600 uppercase text-xs font-black tracking-widest border-l border-slate-200 text-center">
                        WhatsApp
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {prices.map((item, idx) => (
                      <tr key={idx} className="border-b border-slate-100 hover:bg-white transition-colors">
                        <td className="py-4 px-4">
                          <span className="font-bold text-slate-900 text-sm md:text-base block">
                            {item.service}
                          </span>
                          <span className="text-xs text-slate-500">{item.note}</span>
                        </td>
                        <td className="py-4 px-4 font-extrabold text-brand-blue border-l border-slate-100 whitespace-nowrap text-sm sm:text-base">
                          {item.price}
                        </td>
                        <td className="py-4 px-4 border-l border-slate-100 text-center">
                          <a
                            href={buildWhatsAppUrl(item.waMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Consultar ${item.service} por WhatsApp`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors mx-auto"
                          >
                            <MessageCircle size={16} aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-5 text-xs text-slate-500 font-medium text-center leading-relaxed">
                {SITE_CONFIG.pricing.workshopDiagnosticDetail} {SITE_CONFIG.pricing.homeVisitDetail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
