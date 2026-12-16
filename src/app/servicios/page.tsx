import type { Metadata } from "next";
import Link from "next/link";
import {
  Printer,
  Wrench,
  Monitor,
  Keyboard,
  Package,
  Building2,
  Truck,
  Globe,
  ArrowRight,
  Phone,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Servicios técnicos de impresoras y computadores en Medellín | C&C Especialistas",
  description:
    "Catálogo de servicios técnicos en Medellín y el Valle de Aburrá: mantenimiento y reparación de impresoras, computadores Windows, pantalla y teclado, suministros, empresas y modalidades de atención.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicios`,
  },
  openGraph: {
    title: "Servicios técnicos de impresoras y computadores en Medellín | C&C Especialistas",
    description:
      "Encuentra el servicio que necesitas: mantenimiento preventivo, reparación correctiva, computadores Windows, suministros, atención a empresas y modalidades de taller o domicilio.",
    url: `${SITE_CONFIG.domainUrl}/servicios`,
  },
};

export default function ServiciosHubPage() {
  const schemasJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: SITE_CONFIG.domainUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Servicios",
          item: `${SITE_CONFIG.domainUrl}/servicios`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Servicios técnicos de C&C Especialistas en Medellín y el Valle de Aburrá",
      url: `${SITE_CONFIG.domainUrl}/servicios`,
      description:
        "Índice de servicios técnicos de mantenimiento y reparación de impresoras, computadores Windows, cambio de pantalla y teclado, suministros, mantenimiento a empresas y modalidades de atención.",
    },
  ];

  const coreServices = [
    {
      category: "Impresoras • Preventivo",
      title: "Mantenimiento preventivo de impresoras",
      description:
        "Limpieza interna, calibración, revisión de rodillos e inyectores para equipos Epson, Canon, HP y Brother. Ideal para evitar fallas antes de que el equipo se detenga.",
      href: "/servicios/mantenimiento-impresoras",
      cta: "Ver mantenimiento preventivo",
      icon: Printer,
      accent: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    },
    {
      category: "Impresoras • Correctivo",
      title: "Reparación de impresoras",
      description:
        "Diagnóstico y solución para fallas activas: cabezales tapados, aviso de almohadillas, falta de color, atascos de papel y manchas o rayas en equipos láser.",
      href: "/servicios/reparacion-impresoras",
      cta: "Ver reparación de impresoras",
      icon: Wrench,
      accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      category: "Computadores Windows",
      title: "Mantenimiento y reparación de computadores",
      description:
        "Solución para portátiles y PC Windows lentos: limpieza interna y térmica, actualización con disco sólido SSD y memoria RAM compatible, y optimización del sistema.",
      href: "/servicios/mantenimiento-computadores",
      cta: "Ver soporte de computadores",
      icon: Monitor,
      accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      category: "Portátiles Windows",
      title: "Cambio de pantalla y teclado de portátil",
      description:
        "Diagnóstico de pantalla frente a cable flex o bisagra, identificación exacta por modelo y reemplazo de teclados según distribución e idioma.",
      href: "/cambio-pantalla-teclado-portatil-medellin",
      cta: "Ver cambio de pantalla y teclado",
      icon: Keyboard,
      accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      category: "Suministros por referencia",
      title: "Venta y cotización de suministros",
      description:
        "Tintas (Epson, Canon, Brother, HP) y tóner (Ricoh, Lexmark, Samsung, HP, Canon) por marca y modelo, declarando siempre si la opción es original o genérica.",
      href: "/servicios/venta-suministros",
      cta: "Consultar suministros",
      icon: Package,
      accent: "text-amber-300 bg-amber-500/10 border-amber-500/20",
    },
    {
      category: "Pymes y oficinas",
      title: "Mantenimiento para empresas en el Valle de Aburrá",
      description:
        "Visitas preventivas programadas, levantamiento de inventario de impresoras y computadores Windows, informe de estado y suministro por referencia.",
      href: "/mantenimiento-empresas-valle-aburra",
      cta: "Ver servicio para empresas",
      icon: Building2,
      accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    },
    {
      category: "Cómo te atendemos",
      title: "Taller, domicilio, recogida y videollamada",
      description:
        "Compara nuestras modalidades: taller en Santa Cruz (desde $40.000 abonable), domicilio ($90.000–$120.000 según caso), recogida programada y orientación por videollamada.",
      href: "/domicilio-recogida-videollamada",
      cta: "Comparar modalidades",
      icon: Truck,
      accent: "text-teal-400 bg-teal-500/10 border-teal-500/20",
    },
  ];

  const brandPages = [
    {
      label: "Servicio técnico Epson en Medellín",
      href: "/servicio-tecnico-impresoras-epson-medellin",
    },
    {
      label: "Servicio técnico Canon en Medellín",
      href: "/servicio-tecnico-impresoras-canon-medellin",
    },
    {
      label: "Servicio técnico HP en Medellín",
      href: "/servicio-tecnico-impresoras-hp-medellin",
    },
    {
      label: "Servicio técnico Brother en Medellín",
      href: "/servicio-tecnico-impresoras-brother-medellin",
    },
  ];

  const technicalGuides = [
    { label: "Destape de cabezales de impresoras", href: "/destape-cabezales-impresoras" },
    { label: "Almohadillas Epson llenas y luces", href: "/reset-almohadillas-epson" },
    { label: "Error 5B00 / 5B02 en Canon", href: "/error-5b00-canon" },
    { label: "Mi impresora no imprime un color", href: "/impresora-no-imprime-color" },
    { label: "Impresora no conecta a WiFi u offline", href: "/impresora-no-conecta-wifi" },
    { label: "Impresora no jala papel o se atasca", href: "/impresora-no-jala-papel" },
    { label: "Impresora no reconoce cartucho o tinta", href: "/impresora-no-reconoce-cartucho-tinta" },
    { label: "Impresora láser imprime con manchas o rayas", href: "/impresora-laser-imprime-manchas-rayas" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Servicios</span>
            </nav>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicios técnicos de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                impresoras y computadores
              </span>{" "}
              en el Valle de Aburrá
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Selecciona el servicio según lo que necesita tu equipo hoy. Atendemos en nuestro taller
              en <strong className="text-white">{SITE_CONFIG.addressShort}</strong> (diagnóstico desde{" "}
              <strong className="text-white">$40.000 COP abonable al costo final</strong>) y mediante
              visita a domicilio (<strong className="text-white">$90.000–$120.000 COP</strong> según
              complejidad, equipo y ubicación) o recogida programada en los 9 municipios del Valle de Aburrá.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito orientación para elegir el servicio técnico adecuado para mi equipo."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Consultar por WhatsApp
              </a>
              <Link
                href="/domicilio-recogida-videollamada"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Ver taller, domicilio y recogida
              </Link>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Core Services Grid */}
        <section className="max-w-6xl mx-auto px-6 py-16 space-y-12">
          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Servicios del taller y soporte técnico
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-3xl">
              Organizamos cada especialidad por intención de uso para que encuentres rápido qué incluye
              el servicio, cómo se cotiza y cuál es la mejor modalidad para tu equipo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.href}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-7 rounded-3xl flex flex-col justify-between gap-6 transition"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${service.accent}`}
                      >
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-white leading-snug">{service.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{service.description}</p>
                  </div>
                  <Link
                    href={service.href}
                    className="inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-blue-300 pt-4 border-t border-slate-800 transition"
                  >
                    <span>{service.cta}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          {/* Brand Pages & Technical Guides */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-5">
            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-extrabold text-white">
                Páginas por marca y guías técnicas de impresoras
              </h2>
              <p className="text-slate-300 text-sm">
                Consulta atención especializada por marca (taller técnico independiente) o nuestras
                8 guías de diagnóstico para fallas frecuentes:
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {brandPages.map((brand) => (
                <Link
                  key={brand.href}
                  href={brand.href}
                  className="text-xs font-bold text-white bg-brand-blue/20 border border-blue-500/40 hover:border-blue-400 px-4 py-2.5 rounded-xl transition inline-flex items-center gap-1.5"
                >
                  <Printer size={14} className="text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{brand.label}</span>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              {technicalGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="text-xs font-bold text-slate-200 hover:text-white bg-slate-950 border border-slate-700 hover:border-blue-500/50 px-4 py-2.5 rounded-xl transition inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{guide.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Separate Line: Web & Software */}
          <div className="bg-slate-900 border border-slate-700/80 p-7 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <Globe size={15} aria-hidden="true" /> Línea aparte del taller físico
              </span>
              <h2 className="text-xl font-extrabold text-white">
                Servicios web y software a medida
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                De forma independiente al taller de impresoras y computadores, también desarrollamos
                sitios web informativos, SEO local y herramientas web a medida para negocios.
              </p>
            </div>
            <Link
              href="/servicios-web"
              className="shrink-0 inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-3.5 rounded-xl border border-slate-700 text-sm transition"
            >
              <span>Ir a /servicios-web</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <ServiceRequestBlock
          id="solicitar-servicios"
          heading="¿No sabes qué servicio corresponde a tu falla?"
          subheading="Cuéntanos tu equipo, marca, modelo y falla para orientarte por WhatsApp antes de agendar."
          variant="dark"
        />

        <GoogleReviewBlock variant="dark" />

        {/* Internal Links */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Cobertura y contacto:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Medellín (Santa Cruz) <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/bello"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Bello <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/nosotros"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Sobre Camilo y el taller <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/contacto"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Contacto y horarios <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
