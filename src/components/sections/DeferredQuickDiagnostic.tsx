"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Sparkles, MessageCircle, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

const QuickDiagnosticSection = dynamic(
  () => import("@/components/sections/QuickDiagnosticSection"),
  {
    ssr: false,
    loading: () => (
      <section
        id="cotizador"
        className="py-16 bg-slate-950 text-white border-t border-slate-800"
      >
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <p className="text-sm text-slate-300 font-semibold">
            Cargando Diagnóstico Preliminar interactivo…
          </p>
        </div>
      </section>
    ),
  }
);

export default function DeferredQuickDiagnostic() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldLoad) return;

    if (typeof window !== "undefined" && window.location.hash === "#cotizador") {
      setShouldLoad(true);
      return;
    }

    const node = triggerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  if (shouldLoad) {
    return <QuickDiagnosticSection />;
  }

  return (
    <div ref={triggerRef}>
      <section
        id="cotizador"
        className="py-16 bg-slate-950 text-white border-t border-slate-800"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 text-center space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} className="text-brand-accent" aria-hidden="true" />
              Cotizador y Diagnóstico Preliminar
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Diagnóstico Preliminar por WhatsApp
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Selecciona tu equipo, síntoma y municipio del Valle de Aburrá. Diagnóstico en taller
              desde $40.000 (abonable); domicilio $90.000–$120.000 según caso.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShouldLoad(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-600 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
              >
                <span>Abrir Diagnóstico Preliminar</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, quiero orientación y diagnóstico para mi equipo."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Escribir directo por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
