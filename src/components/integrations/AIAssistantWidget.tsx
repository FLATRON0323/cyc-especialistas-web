"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X, Sparkles, MessageCircle, ChevronRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export default function AIAssistantWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  useEffect(() => {
    setIsOpen(false);
    setSelectedTopic(null);
  }, [pathname]);

  if (pathname === "/servicios-web" || pathname === "/servicios-web/") {
    return null;
  }

  const quickAnswers: Record<string, { title: string; answer: string; waText: string }> = {
    cabezal: {
      title: "Cabezal tapado / líneas en blanco",
      answer:
        "Realizamos diagnóstico y limpieza especializada de cabezales para impresoras de tinta continua Epson y Canon. Diagnóstico en taller desde $40.000 (abonable al costo final de la reparación).",
      waText:
        "Hola C&C Especialistas, necesito orientación por cabezal tapado o líneas en blanco en mi impresora. Envío foto por este chat si hace falta.",
    },
    almohadillas: {
      title: "Aviso de almohadillas / bloqueo de luces",
      answer:
        "Evaluamos el estado de las esponjas receptoras para hacer cambio físico de almohadillas y reinicio del contador según el modelo. Diagnóstico en taller desde $40.000 abonable.",
      waText:
        "Hola C&C Especialistas, mi impresora muestra error de almohadillas. Quiero agendar revisión.",
    },
    tintas_toner: {
      title: "Cotizar tintas, tóner o repuestos",
      answer:
        "Cotizamos tintas, tóner y repuestos según la marca y el modelo exacto de tu impresora, aclarando siempre si la opción disponible es original o genérica.",
      waText:
        "Hola C&C Especialistas, quiero cotizar tintas, tóner o repuestos para mi impresora.",
    },
    computador: {
      title: "Computador lento / actualización SSD o RAM",
      answer:
        "Revisamos compatibilidad de tu portátil o computador Windows para mantenimiento preventivo, limpieza térmica o actualización con disco sólido SSD y memoria RAM.",
      waText:
        "Hola C&C Especialistas, quiero cotizar mantenimiento o actualización con SSD/RAM para mi computador.",
    },
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-24 right-4 sm:right-6 left-4 sm:left-auto w-[calc(100vw-2rem)] sm:w-96 bg-white shadow-2xl rounded-3xl border border-gray-100 overflow-hidden z-[100] flex flex-col"
            style={{ maxHeight: "480px" }}
            role="dialog"
            aria-label="Asistente de orientación técnica"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 p-4 text-white flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-blue/30 border border-brand-accent/50 flex items-center justify-center">
                  <Sparkles size={16} className="text-brand-accent" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-bold text-sm block leading-tight">Orientación Técnica C&amp;C</span>
                  <span className="text-[11px] text-slate-300 font-medium block">
                    Santa Cruz, Medellín • Valle de Aburrá
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setSelectedTopic(null);
                }}
                className="hover:bg-white/10 p-1.5 rounded-full transition text-slate-300 hover:text-white"
                aria-label="Cerrar asistente"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 overflow-y-auto space-y-4 bg-slate-50/50">
              {!selectedTopic ? (
                <>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    ¿Qué problema presenta tu equipo? Selecciona una opción para ver orientación
                    preliminar y abrir WhatsApp con tu mensaje listo:
                  </p>
                  <div className="space-y-2">
                    {Object.entries(quickAnswers).map(([key, item]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedTopic(key)}
                        className="w-full text-left p-3 rounded-xl bg-white border border-gray-200/80 hover:border-brand-blue hover:shadow-md transition-all flex items-center justify-between group"
                      >
                        <span className="text-xs font-bold text-slate-800 group-hover:text-brand-blue">
                          {item.title}
                        </span>
                        <ChevronRight
                          size={14}
                          className="text-slate-400 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-3 bg-white p-4 rounded-2xl border border-blue-100 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-brand-blue flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-emerald-500" aria-hidden="true" />
                      Orientación preliminar:
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedTopic(null)}
                      className="text-[11px] text-slate-500 hover:text-slate-800 font-bold underline"
                    >
                      ← Volver
                    </button>
                  </div>
                  <p className="text-sm font-bold text-slate-900 leading-tight">
                    {quickAnswers[selectedTopic].title}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {quickAnswers[selectedTopic].answer}
                  </p>
                  <a
                    href={buildWhatsAppUrl(quickAnswers[selectedTopic].waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-3 rounded-xl text-center text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all"
                  >
                    <MessageCircle size={15} aria-hidden="true" /> Consultar por WhatsApp
                  </a>
                </div>
              )}

              <div className="pt-2 border-t border-slate-200/60 text-center space-y-1">
                <a
                  href={buildWhatsAppUrl("Hola C&C Especialistas, necesito hablar con un técnico.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-brand-blue hover:underline font-bold flex items-center justify-center gap-1"
                >
                  <MessageCircle size={12} aria-hidden="true" /> Hablar directamente por WhatsApp →
                </a>
                <p className="text-[10px] text-slate-500">
                  Domicilio $90.000–$120.000 según caso • {SITE_CONFIG.schedule.closedDatesShort}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Cerrar asistente de diagnóstico" : "Abrir asistente técnico de diagnóstico"}
        aria-expanded={isOpen}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-slate-950 via-brand-blue to-blue-700 text-white px-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center gap-2.5 z-[100] border-2 border-white/20 group hover:shadow-brand-blue/40"
      >
        <Sparkles size={18} className="text-brand-accent group-hover:rotate-12 transition-transform" aria-hidden="true" />
        <span className="text-xs font-bold tracking-wide hidden sm:inline">Diagnóstico Preliminar</span>
      </button>
    </>
  );
}
