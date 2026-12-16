import Link from "next/link";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const COL1 = [
  { label: "Servicios", href: "/servicios" },
  { label: "Mantenimiento impresoras", href: "/servicios/mantenimiento-impresoras" },
  { label: "Reparación impresoras", href: "/servicios/reparacion-impresoras" },
  { label: "Computadores Windows", href: "/servicios/mantenimiento-computadores" },
  { label: "Tintas y tóner", href: "/servicios/venta-suministros" },
  { label: "Empresas Valle de Aburrá", href: "/mantenimiento-empresas-valle-aburra" },
  { label: "Medellín (Santa Cruz)", href: "/medellin" },
  { label: "Contacto y horarios", href: "/contacto" },
] as const;

const COL2 = [
  { label: "Epson", href: "/servicio-tecnico-impresoras-epson-medellin" },
  { label: "Canon", href: "/servicio-tecnico-impresoras-canon-medellin" },
  { label: "HP", href: "/servicio-tecnico-impresoras-hp-medellin" },
  { label: "Brother", href: "/servicio-tecnico-impresoras-brother-medellin" },
  { label: "Kyocera", href: "/servicio-tecnico-impresoras-kyocera-medellin" },
  { label: "Ricoh", href: "/servicio-tecnico-impresoras-ricoh-medellin" },
  { label: "Samsung", href: "/servicio-tecnico-impresoras-samsung-medellin" },
  { label: "Lexmark", href: "/servicio-tecnico-impresoras-lexmark-medellin" },
  { label: "Servicios Web →", href: "/servicios-web" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-12 pb-8 border-t border-slate-800 text-slate-300 text-xs">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <p className="font-bold text-base text-white">C&amp;C Especialistas</p>
            <p className="leading-relaxed">
              Taller liderado por {SITE_CONFIG.founderName} ({SITE_CONFIG.experienceLabel}) en
              Medellín y los 9 municipios del Valle de Aburrá.
            </p>
            <div className="flex flex-wrap gap-2 font-bold">
              <a href={SITE_CONFIG.youtube} target="_blank" rel="noopener noreferrer" className="px-2 py-1 rounded bg-slate-800 text-white">YouTube</a>
              <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" className="px-2 py-1 rounded bg-slate-800 text-white">Facebook</a>
              <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="px-2 py-1 rounded bg-slate-800 text-white">Instagram</a>
              <a href={SITE_CONFIG.tiktok} target="_blank" rel="noopener noreferrer" className="px-2 py-1 rounded bg-slate-800 text-white">TikTok</a>
            </div>
          </div>

          <div>
            <p className="text-white font-bold mb-3 uppercase">Servicios y Cobertura</p>
            <ul className="space-y-1.5">
              {COL1.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="hover:text-brand-accent">{i.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-bold mb-3 uppercase">Marcas y Digital</p>
            <ul className="space-y-1.5">
              {COL2.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="hover:text-brand-accent">{i.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-white font-bold uppercase">Contacto y Horarios</p>
            <p>{SITE_CONFIG.address}</p>
            <p>{SITE_CONFIG.schedule.display}</p>
            <p className="text-amber-300 font-semibold">{SITE_CONFIG.schedule.closedDatesShort}</p>
            <p>
              <a href={buildWhatsAppUrl("Hola C&C Especialistas, necesito información.")} target="_blank" rel="noopener noreferrer" className="text-white font-bold underline">
                WhatsApp: {SITE_CONFIG.phoneFormatted}
              </a>
            </p>
            <p className="flex gap-3">
              <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">Google Maps</a>
              <a href={SITE_CONFIG.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 underline">Opinar en Google</a>
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-5 flex flex-col sm:flex-row justify-between text-slate-400 gap-2">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Medellín, Colombia.</p>
          <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">{SITE_CONFIG.email}</a>
        </div>
      </div>
    </footer>
  );
}
