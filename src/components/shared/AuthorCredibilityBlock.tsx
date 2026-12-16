import { SITE_CONFIG } from "@/config/site";

interface AuthorCredibilityBlockProps {
  variant?: "dark" | "light";
}

export default function AuthorCredibilityBlock({
  variant = "dark",
}: AuthorCredibilityBlockProps) {
  const isDark = variant === "dark";

  return (
    <section
      aria-label="Autoría técnica"
      className={
        isDark
          ? "py-8 px-6 bg-slate-950 border-t border-slate-800"
          : "py-10 px-6 bg-white border-t border-slate-200"
      }
    >
      <div className="max-w-5xl mx-auto">
        <div
          className={
            isDark
              ? "rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              : "rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          }
        >
          <div className="space-y-1">
            <p className={isDark ? "text-sm sm:text-base font-bold text-white" : "text-sm sm:text-base font-bold text-slate-900"}>
              Atendido por {SITE_CONFIG.founderName}, técnico con {SITE_CONFIG.experienceLabel}
            </p>
            <p className={isDark ? "text-xs sm:text-sm text-slate-300" : "text-xs sm:text-sm text-slate-600"}>
              Diagnóstico y reparación real desde Santa Cruz (Medellín) para los 9 municipios del
              Valle de Aburrá, con guías prácticas en video.
            </p>
          </div>
          <a
            href={SITE_CONFIG.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl"
          >
            Canal de YouTube ↗
          </a>
        </div>
      </div>
    </section>
  );
}
