import Link from "next/link";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const MUNICIPALITY_LINKS = [
  { name: "Medellín", href: "/medellin", note: "Taller en Santa Cruz + domicilio" },
  { name: "Bello", href: "/bello", note: "Niquía, Parque, Cabañas y norte" },
  { name: "Envigado", href: "/envigado", note: "Oficinas, consultorios y hogares" },
  { name: "Itagüí", href: "/itagui", note: "Talleres, bodegas y oficinas" },
  { name: "Sabaneta", href: "/sabaneta", note: "Hogares, trabajo remoto y pymes" },
  { name: "La Estrella", href: "/la-estrella", note: "Domicilio y recogida programada" },
  { name: "Caldas", href: "/caldas", note: "Cobertura programada sur" },
  { name: "Copacabana", href: "/copacabana", note: "Cobertura programada norte" },
  { name: "Girardota", href: "/girardota", note: "Cobertura programada norte" },
] as const;

export default function CoverageSection() {
  return (
    <section id="cobertura" className="py-14 bg-slate-900 border-t border-slate-800 text-white">
      <div className="container mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-brand-accent font-bold text-xs uppercase bg-white/10 px-3 py-1 rounded-full">
            Cobertura Valle de Aburrá
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold mt-3">
            Atención en los 9 municipios del Valle de Aburrá
          </h2>
          <p className="text-slate-300 mt-2 text-sm">
            Taller principal en {SITE_CONFIG.addressShort}. Diagnóstico en taller desde $40.000
            (abonable) y domicilio $90.000–$120.000 según caso.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {MUNICIPALITY_LINKS.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 p-4 flex items-center justify-between gap-2"
            >
              <span>
                <strong className="block text-sm sm:text-base">{m.name}</strong>
                <span className="block text-xs text-slate-300 mt-0.5">{m.note}</span>
              </span>
              <span aria-hidden="true" className="text-blue-400 font-bold">→</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 text-xs font-bold">
          <a
            href={buildWhatsAppUrl("Hola C&C Especialistas, quiero confirmar cobertura en el Valle de Aburrá.")}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl"
          >
            Agendar por WhatsApp ({SITE_CONFIG.phoneDisplay})
          </a>
          <Link href="/domicilio-recogida-videollamada" className="bg-slate-800 text-slate-200 px-5 py-2.5 rounded-xl border border-slate-700">
            Taller, domicilio y recogida →
          </Link>
        </div>
      </div>
    </section>
  );
}
