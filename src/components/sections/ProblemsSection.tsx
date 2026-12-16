import Link from "next/link";
import { buildWhatsAppUrl } from "@/config/site";

const PROBLEMS = [
  { title: "Imprime con líneas o sin color", desc: "Inyectores tapados o falta de color en tinta continua.", href: "/destape-cabezales-impresoras", cta: "Destape de cabezales" },
  { title: "Almohadillas o Error 5B00", desc: "Luces parpadeando o bloqueo de tinta residual en Epson y Canon.", href: "/reset-almohadillas-epson", cta: "Almohadillas Epson" },
  { title: "Manchas, rayas o atascos láser", desc: "Fusor, filmina, tambor o rodillos en HP, Brother, Kyocera, Ricoh, Samsung y Lexmark.", href: "/impresora-laser-imprime-manchas-rayas", cta: "Guía láser" },
  { title: "No jala papel o sin WiFi", desc: "Rodillos cristalizados, atascos en bandeja o red 2.4 GHz.", href: "/impresora-no-jala-papel", cta: "Guía de arrastre" },
  { title: "Computador lento o caliente", desc: "Limpieza térmica y actualización con disco sólido SSD y RAM.", href: "/servicios/mantenimiento-computadores", cta: "Soporte PC Windows" },
  { title: "Pantalla o teclado de portátil", desc: "Diagnóstico de panel, cable flex, bisagras y reemplazo por referencia.", href: "/cambio-pantalla-teclado-portatil-medellin", cta: "Pantallas y teclados" },
] as const;

const BRAND_LINKS = [
  { label: "Epson", href: "/servicio-tecnico-impresoras-epson-medellin" },
  { label: "Canon", href: "/servicio-tecnico-impresoras-canon-medellin" },
  { label: "HP", href: "/servicio-tecnico-impresoras-hp-medellin" },
  { label: "Brother", href: "/servicio-tecnico-impresoras-brother-medellin" },
  { label: "Kyocera", href: "/servicio-tecnico-impresoras-kyocera-medellin" },
  { label: "Ricoh", href: "/servicio-tecnico-impresoras-ricoh-medellin" },
  { label: "Samsung", href: "/servicio-tecnico-impresoras-samsung-medellin" },
  { label: "Lexmark", href: "/servicio-tecnico-impresoras-lexmark-medellin" },
] as const;

const GUIDE_LINKS = [
  { label: "Destape de cabezales", href: "/destape-cabezales-impresoras" },
  { label: "Almohadillas Epson", href: "/reset-almohadillas-epson" },
  { label: "Error 5B00 Canon", href: "/error-5b00-canon" },
  { label: "No imprime color", href: "/impresora-no-imprime-color" },
  { label: "Sin WiFi", href: "/impresora-no-conecta-wifi" },
  { label: "No jala papel", href: "/impresora-no-jala-papel" },
  { label: "No reconoce cartucho", href: "/impresora-no-reconoce-cartucho-tinta" },
  { label: "Láser con manchas", href: "/impresora-laser-imprime-manchas-rayas" },
] as const;

export default function ProblemsSection() {
  return (
    <section id="soluciones" className="py-14 bg-brand-dark text-white border-t border-slate-800">
      <div className="container mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold">Fallas frecuentes, marcas y guías</h2>
          <p className="text-sm text-slate-300 mt-2">
            Consulta tu falla o escríbenos por WhatsApp con el modelo y una foto del error.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROBLEMS.map((p) => (
            <Link key={p.title} href={p.href} className="bg-slate-800/60 hover:bg-slate-800 rounded-xl p-4 border border-slate-700 flex flex-col justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-bold">{p.title}</h3>
                <p className="text-slate-300 text-xs mt-1">{p.desc}</p>
              </div>
              <span className="text-xs font-bold text-brand-accent">{p.cta} →</span>
            </Link>
          ))}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm sm:text-base font-bold">Servicio técnico por marca en Medellín</h3>
            <a
              href={buildWhatsAppUrl("Hola C&C Especialistas, tengo una falla en mi equipo.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-emerald-400"
            >
              Otra marca por WhatsApp →
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            {BRAND_LINKS.map((b) => (
              <Link key={b.href} href={b.href} className="text-xs font-bold bg-brand-blue/25 border border-blue-500/40 px-3 py-1.5 rounded-lg">
                Servicio técnico {b.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
            {GUIDE_LINKS.map((g) => (
              <Link key={g.href} href={g.href} className="text-xs text-slate-200 bg-slate-950 border border-slate-700 px-2.5 py-1 rounded-lg">
                {g.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
