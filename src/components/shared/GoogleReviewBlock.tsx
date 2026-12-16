import { ExternalLink, MapPin, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface GoogleReviewBlockProps {
  variant?: "light" | "dark";
  id?: string;
}

export default function GoogleReviewBlock({
  variant = "dark",
  id = "opiniones",
}: GoogleReviewBlockProps) {
  const isDark = variant === "dark";

  return (
    <section
      id={id}
      className={
        isDark
          ? "py-20 bg-slate-900 border-y border-slate-800 text-white"
          : "py-20 bg-slate-50 border-y border-slate-200 text-slate-900"
      }
    >
      <div className="container mx-auto px-6">
        <div
          className={
            isDark
              ? "max-w-4xl mx-auto rounded-3xl bg-slate-950/80 border border-slate-800 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
              : "max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          }
        >
          <div className="space-y-3 max-w-2xl">
            <span
              className={
                isDark
                  ? "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300"
                  : "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue"
              }
            >
              <MessageSquare size={14} aria-hidden="true" />
              Perfil de Google
            </span>
            <h2
              className={
                isDark
                  ? "text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                  : "text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
              }
            >
              ¿Ya te atendimos?
            </h2>
            <p
              className={
                isDark
                  ? "text-slate-300 text-base leading-relaxed"
                  : "text-slate-600 text-base leading-relaxed"
              }
            >
              Tu opinión en Google ayuda a que otras personas del Valle de Aburrá nos encuentren.
              Sin compromiso: cuéntanos cómo te fue.
            </p>
            <p
              className={
                isDark
                  ? "text-xs text-slate-400 flex items-center gap-1.5"
                  : "text-xs text-slate-500 flex items-center gap-1.5"
              }
            >
              <MapPin size={14} aria-hidden="true" />
              {SITE_CONFIG.addressShort}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
            <a
              href={SITE_CONFIG.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-600 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors shadow-lg shadow-blue-600/20"
            >
              <span>Opinar en Google</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={
                isDark
                  ? "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors"
                  : "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 transition-colors"
              }
            >
              Ver ficha en Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
