import { CheckCircle2, Info, UserCheck, Youtube } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function ResultsSection() {
  const included = [
    "Revisión técnica en taller (Santa Cruz, Medellín) desde $40.000, abonable al costo final de la reparación.",
    "Atención a domicilio entre $90.000 y $120.000 según complejidad, equipo y ubicación en los 9 municipios del Valle de Aburrá.",
    "Presupuesto claro por WhatsApp antes de cambiar repuestos o realizar procedimientos adicionales.",
    "Aclaración expresa en suministros y repuestos sobre si la opción cotizada es original o genérica.",
    "Pruebas de funcionamiento antes de entregar el equipo al cliente.",
  ];

  const clarified = [
    "No ofrecemos diagnósticos sin costo ni intervenciones sin tu aprobación previa del presupuesto.",
    "Los tiempos de entrega y la disponibilidad de repuestos se confirman caso a caso según marca, modelo y falla.",
    "Si el costo de reparar un equipo supera lo razonable frente a uno nuevo, te lo informamos con claridad en el diagnóstico.",
    "La cobertura presencial se enfoca en los 9 municipios del Valle de Aburrá.",
  ];

  return (
    <section id="alcance" className="py-24 bg-white relative border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-brand-blue font-black tracking-widest text-xs uppercase bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
            Criterio Técnico Verificable
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-5 mb-4 tracking-tight">
            Qué incluye nuestro servicio y qué aclaramos antes de empezar
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Información directa sobre cómo evaluamos cada impresora o computador en C&amp;C
            Especialistas, sin letra pequeña ni promesas irreales.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Qué incluye */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 size={22} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">Qué incluye el servicio</h3>
            </div>
            <ul className="space-y-4">
              {included.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Qué no incluye / aclaraciones */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-blue-100 text-brand-blue flex items-center justify-center shrink-0">
                <Info size={22} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Qué no incluye y qué aclaramos
              </h3>
            </div>
            <ul className="space-y-4">
              {clarified.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <Info
                    size={18}
                    className="text-brand-blue shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Experiencia real de Camilo */}
        <div className="mt-10 max-w-5xl mx-auto rounded-3xl bg-slate-900 text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/20 border border-brand-blue/40 text-blue-300 flex items-center justify-center shrink-0">
              <UserCheck size={24} aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-extrabold text-white">
                Atención directa respaldada por {SITE_CONFIG.experienceLabel}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                El taller es liderado por {SITE_CONFIG.founderName}, técnico con más de 18 años de
                experiencia en reparación de impresoras y computadores, creador de nuestro canal
                educativo de mantenimiento de impresoras en YouTube.
              </p>
            </div>
          </div>

          <a
            href={SITE_CONFIG.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors"
          >
            <Youtube size={16} aria-hidden="true" />
            Ver canal educativo
          </a>
        </div>
      </div>
    </section>
  );
}
