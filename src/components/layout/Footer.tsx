import Link from "next/link";
import { MapPin, Phone, Mail, Youtube, Facebook, Instagram, Lock, ExternalLink } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-slate-800 text-slate-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg flex-shrink-0">
                C&amp;C
              </div>
              <span className="font-extrabold text-xl tracking-tight leading-none text-white uppercase w-auto">
                C&amp;C Especialistas
                <br />
                <span className="text-sm font-semibold text-brand-blue normal-case">
                  En Impresión y Computadores
                </span>
              </span>
            </div>
            <p className="text-sm mb-6 leading-relaxed font-medium text-slate-300">
              Taller liderado por {SITE_CONFIG.founderName}, con {SITE_CONFIG.experienceLabel} en
              mantenimiento y reparación de impresoras y computadores en Medellín y los 9 municipios
              del Valle de Aburrá.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Canal de YouTube de C&C Especialistas"
                className="w-11 h-11 rounded-full bg-slate-800/80 flex items-center justify-center text-white hover:bg-red-600 hover:-translate-y-1 transition-all shadow-lg"
              >
                <Youtube size={18} />
              </a>
              <a
                href={SITE_CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Página de Facebook de C&C Especialistas"
                className="w-11 h-11 rounded-full bg-slate-800/80 flex items-center justify-center text-white hover:bg-brand-blue hover:-translate-y-1 transition-all shadow-lg"
              >
                <Facebook size={18} />
              </a>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de Instagram de C&C Especialistas"
                className="w-11 h-11 rounded-full bg-slate-800/80 flex items-center justify-center text-white hover:bg-pink-600 hover:-translate-y-1 transition-all shadow-lg"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SITE_CONFIG.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cuenta de TikTok de C&C Especialistas"
                className="w-11 h-11 rounded-full bg-slate-800/80 flex items-center justify-center text-white hover:bg-cyan-600 hover:-translate-y-1 transition-all shadow-lg"
              >
                <span className="font-extrabold text-xs">TT</span>
              </a>
            </div>
          </div>

          {/* Servicios y Cobertura (SEO Internal Linking) */}
          <div>
            <p className="text-white font-black mb-6 text-sm uppercase tracking-widest">
              Servicios y Cobertura
            </p>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/servicios"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
                  Todos los servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/mantenimiento-impresoras"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  Mantenimiento de impresoras
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/reparacion-impresoras"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Reparación de impresoras
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/mantenimiento-computadores"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                  Computadores Windows
                </Link>
              </li>
              <li>
                <Link
                  href="/cambio-pantalla-teclado-portatil-medellin"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  Pantalla y teclado de portátil
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/venta-suministros"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Tintas y tóner por referencia
                </Link>
              </li>
              <li>
                <Link
                  href="/mantenimiento-empresas-valle-aburra"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  Mantenimiento para empresas
                </Link>
              </li>
              <li>
                <Link
                  href="/domicilio-recogida-videollamada"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  Taller, domicilio y recogida
                </Link>
              </li>
              <li>
                <Link
                  href="/medellin"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
                  Medellín (Santa Cruz)
                </Link>
              </li>
              <li>
                <Link
                  href="/bello"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Servicio Técnico en Bello
                </Link>
              </li>
              <li>
                <Link
                  href="/nosotros"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  Sobre Camilo y el taller
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300"></span>
                  Contacto y horarios
                </Link>
              </li>
            </ul>
          </div>

          {/* Marcas y Guías Técnicas (SEO Internal Linking) */}
          <div>
            <p className="text-white font-black mb-6 text-sm uppercase tracking-widest">
              Marcas y Guías
            </p>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/servicio-tecnico-impresoras-epson-medellin"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  Servicio técnico Epson
                </Link>
              </li>
              <li>
                <Link
                  href="/servicio-tecnico-impresoras-canon-medellin"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                  Servicio técnico Canon
                </Link>
              </li>
              <li>
                <Link
                  href="/servicio-tecnico-impresoras-hp-medellin"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300"></span>
                  Servicio técnico HP
                </Link>
              </li>
              <li>
                <Link
                  href="/servicio-tecnico-impresoras-brother-medellin"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                  Servicio técnico Brother
                </Link>
              </li>
              <li>
                <Link
                  href="/destape-cabezales-impresoras"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  Destape de cabezales
                </Link>
              </li>
              <li>
                <Link
                  href="/reset-almohadillas-epson"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Almohadillas Epson
                </Link>
              </li>
              <li>
                <Link
                  href="/error-5b00-canon"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-300"></span>
                  Error 5B00 Canon
                </Link>
              </li>
              <li>
                <Link
                  href="/impresora-no-imprime-color"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  No imprime color
                </Link>
              </li>
              <li>
                <Link
                  href="/impresora-no-conecta-wifi"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-300"></span>
                  Impresora sin WiFi / offline
                </Link>
              </li>
              <li>
                <Link
                  href="/impresora-no-jala-papel"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300"></span>
                  No jala papel / atascos
                </Link>
              </li>
              <li>
                <Link
                  href="/impresora-no-reconoce-cartucho-tinta"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  No reconoce cartucho
                </Link>
              </li>
              <li>
                <Link
                  href="/impresora-laser-imprime-manchas-rayas"
                  className="text-slate-300 hover:text-brand-accent transition flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  Láser con manchas o rayas
                </Link>
              </li>
              <li className="pt-2 border-t border-slate-800">
                <Link
                  href="/servicios-web"
                  className="text-brand-accent hover:underline flex items-center gap-1 text-xs"
                >
                  Servicios Web y Software (línea aparte) →
                </Link>
              </li>
            </ul>
          </div>

          {/* Schedule & Coverage */}
          <div>
            <p className="text-white font-black mb-6 text-sm uppercase tracking-widest">
              Horarios y Tarifas Base
            </p>
            <ul className="space-y-3 text-sm font-medium mb-5">
              <li className="flex items-center justify-between border-b border-slate-700 pb-2">
                <span>Lunes a viernes:</span>
                <strong className="text-white">{SITE_CONFIG.schedule.weekdays}</strong>
              </li>
              <li className="flex items-center justify-between border-b border-slate-700 pb-2">
                <span>Sábados:</span>
                <strong className="text-white">{SITE_CONFIG.schedule.saturdays}</strong>
              </li>
              <li className="flex items-center justify-between pb-1">
                <span>Domingos:</span>
                <strong className="text-white">{SITE_CONFIG.schedule.sundays}</strong>
              </li>
            </ul>
            <p className="text-xs text-amber-300 font-semibold mb-3">
              {SITE_CONFIG.schedule.closedDatesShort}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Diagnóstico en taller desde $40.000 (abonable). Domicilio $90.000–$120.000 según
              caso en los 9 municipios del Valle de Aburrá.
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-black mb-6 text-sm uppercase tracking-widest">
              Contacto Directo
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-4 bg-slate-800/50 p-4 rounded-xl">
                <MapPin className="text-brand-accent flex-shrink-0" size={22} aria-hidden="true" />
                <div>
                  <b className="text-white block mb-1">Taller en Medellín:</b>
                  <span>{SITE_CONFIG.address}</span>
                  <div className="mt-2 flex flex-col gap-1.5">
                    <a
                      href={SITE_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-bold underline"
                    >
                      Ver ubicación en Google Maps <ExternalLink size={12} aria-hidden="true" />
                    </a>
                    <a
                      href={SITE_CONFIG.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white font-semibold underline"
                    >
                      Opinar en Google <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-4 border border-slate-800 p-4 rounded-xl">
                <Phone className="text-brand-whatsapp flex-shrink-0" size={20} aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl("Hola C&C Especialistas, necesito información sobre servicio técnico.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-black text-white text-base tracking-wide hover:text-brand-accent transition"
                >
                  {SITE_CONFIG.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-4 px-2">
                <Mail className="text-slate-500 flex-shrink-0" size={18} aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-brand-accent font-medium transition break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 font-semibold tracking-wide gap-4">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Medellín, Colombia.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              Sitio Seguro SSL <Lock size={12} className="text-green-500" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
