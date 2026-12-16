import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";

export default function SoftwareSection() {
  return (
    <section id="software" className="py-14 bg-slate-950 border-t border-slate-800 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-500/30 text-blue-300 flex items-center justify-center shrink-0">
              <Globe size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-300">
                Línea aparte de desarrollo digital
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                ¿También necesitas sitio web o software a medida?
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Además de nuestro taller técnico de impresoras y computadores, contamos con una
                sección dedicada a creación de páginas web, perfilación y mejora de redes sociales,
                SEO local y software propio como CC Manager y PaperFlow.
              </p>
            </div>
          </div>

          <Link
            href="/servicios-web"
            className="shrink-0 inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-blue-50 font-bold px-5 py-3 rounded-xl text-sm transition-colors"
          >
            <span>Ir a Servicios Web</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
