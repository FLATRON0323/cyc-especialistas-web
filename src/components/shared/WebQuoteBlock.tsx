"use client";
import { useState, useId } from "react";
import { MessageCircle, Shield, ArrowRight } from "lucide-react";
import {
  SITE_CONFIG,
  VALLE_DE_ABURRA_MUNICIPALITIES,
  buildWhatsAppUrl,
} from "@/config/site";

const WEB_SERVICES = [
  { label: "Web / software / SEO", messagePhrase: "web / software / SEO" },
  { label: "Página web", messagePhrase: "página web" },
  { label: "Redes sociales", messagePhrase: "redes sociales" },
  { label: "SEO local y Google Business Profile", messagePhrase: "SEO local y Google Business Profile" },
  { label: "Software a medida", messagePhrase: "software a medida" },
] as const;

export default function WebQuoteBlock() {
  const uid = useId();
  const [service, setService] = useState<string>(WEB_SERVICES[0].label);
  const [business, setBusiness] = useState("");
  const [municipality, setMunicipality] = useState<string>("Medellín");
  const [scope, setScope] = useState("");

  const selectedService =
    WEB_SERVICES.find((item) => item.label === service) ?? WEB_SERVICES[0];
  const businessLabel = business.trim() || "mi negocio";
  const baseMessage = `Hola, quiero cotizar ${selectedService.messagePhrase} para ${businessLabel} en ${municipality}.`;
  const fullMessage = scope.trim()
    ? `${baseMessage}\nAlcance o necesidad: ${scope.trim()}`
    : baseMessage;

  const whatsappUrl = buildWhatsAppUrl(fullMessage);
  const directWhatsappUrl = buildWhatsAppUrl(
    `Hola, quiero cotizar [página web/redes/SEO/software] para [negocio] en ${municipality}.`
  );

  const inputClass =
    "w-full min-w-0 rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
  const labelClass =
    "block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2";

  return (
    <section
      id="solicitar-cotizacion"
      className="py-16 px-4 sm:px-6 border-t border-slate-800 bg-slate-950"
    >
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl space-y-8">
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              Cotización directa
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Solicitar cotización
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Cuéntanos qué servicio necesitas, el tipo de negocio y tu municipio en el Valle de Aburrá.
              Al abrir WhatsApp podrás compartir referencias, sitio actual o requerimientos puntuales.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappUrl, "_blank", "noopener,noreferrer");
            }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="min-w-0">
                <label htmlFor={`${uid}-service`} className={labelClass}>
                  Servicio que deseas cotizar
                </label>
                <select
                  id={`${uid}-service`}
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  {WEB_SERVICES.map((item) => (
                    <option key={item.label} value={item.label}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label htmlFor={`${uid}-municipality`} className={labelClass}>
                  Municipio (Valle de Aburrá)
                </label>
                <select
                  id={`${uid}-municipality`}
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  className={inputClass}
                >
                  {VALLE_DE_ABURRA_MUNICIPALITIES.map((mun) => (
                    <option key={mun} value={mun}>
                      {mun}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor={`${uid}-business`} className={labelClass}>
                Nombre o tipo de negocio
              </label>
              <input
                id={`${uid}-business`}
                type="text"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                placeholder="Ej: taller mecánico, consultorio odontológico, ferretería, pyme..."
                className={inputClass}
              />
            </div>

            <div className="min-w-0">
              <label htmlFor={`${uid}-scope`} className={labelClass}>
                Objetivo o alcance inicial (opcional)
              </label>
              <textarea
                id={`${uid}-scope`}
                rows={3}
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                placeholder="Ej: renovar sitio web actual, mejorar ficha en Google Maps, gestionar redes o crear módulo de órdenes."
                className={inputClass}
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-6 py-4 rounded-xl text-sm transition-colors shadow-lg shadow-emerald-600/20 text-center"
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden="true" />
                <span>Abrir WhatsApp con mi cotización</span>
                <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
              </a>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors text-center"
              >
                Escribir directo al {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            <p className="text-xs text-slate-400 flex items-start sm:items-center gap-2 pt-1">
              <Shield size={14} className="text-emerald-500 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>
                Al continuar se abre WhatsApp con el mensaje listo. Esta página no guarda tus datos.
              </span>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
