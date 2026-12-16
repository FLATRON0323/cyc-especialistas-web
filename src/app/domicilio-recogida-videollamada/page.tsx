import type { Metadata } from "next";
import Link from "next/link";
import {
  Wrench,
  Home,
  Truck,
  Video,
  CheckCircle2,
  XCircle,
  Phone,
  ArrowRight,
  Clock,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import AuthorCredibilityBlock from "@/components/shared/AuthorCredibilityBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { DOMICILIO_RECOGIDA_VIDEOLLAMADA_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Taller, domicilio, recogida programada y videollamada | C&C Especialistas",
  description:
    "Compara nuestras modalidades de atención en Medellín y el Valle de Aburrá: taller en Santa Cruz (desde $40.000 abonable), domicilio ($90.000–$120.000), recogida programada y videollamada.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/domicilio-recogida-videollamada`,
  },
  openGraph: {
    title: "Taller, domicilio, recogida programada y videollamada | C&C Especialistas",
    description:
      "Elige la mejor modalidad para tu impresora o computador en el Valle de Aburrá y conoce qué sí y qué no puede resolverse por videollamada.",
    url: `${SITE_CONFIG.domainUrl}/domicilio-recogida-videollamada`,
  },
};

export default function DomicilioRecogidaVideollamadaPage() {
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
        {
          "@type": "ListItem",
          position: 3,
          name: "Domicilio, recogida y videollamada",
          item: `${SITE_CONFIG.domainUrl}/domicilio-recogida-videollamada`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Modalidades de atención: taller, domicilio, recogida programada y videollamada",
      serviceType: "Servicio técnico en taller, a domicilio, recogida programada y orientación por videollamada",
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
        name: SITE_CONFIG.name,
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        url: SITE_CONFIG.domainUrl,
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Valle de Aburrá, Antioquia",
      },
      description:
        "Atención en taller en Santa Cruz (diagnóstico desde $40.000 abonable), servicio a domicilio ($90.000–$120.000 según caso), recogida programada y orientación por videollamada para casos de software y configuración.",
    },
    buildFaqSchema(
      DOMICILIO_RECOGIDA_VIDEOLLAMADA_FAQS,
      `${SITE_CONFIG.domainUrl}/domicilio-recogida-videollamada#faq`
    ),
  ];

  const modalities = [
    {
      title: "1. Taller en Santa Cruz, Medellín",
      badge: "Desde $40.000 (abonable)",
      description:
        "Nuestra opción más completa para diagnósticos en banco, lavado profundo de cabezales, cambio físico de almohadillas, reparación de fusores, actualizaciones SSD/RAM y cambio de pantalla o teclado.",
      note: SITE_CONFIG.addressShort,
      icon: Wrench,
    },
    {
      title: "2. Servicio técnico a domicilio",
      badge: "$90.000–$120.000 según caso",
      description:
        "Visita programada a tu hogar u oficina en los 9 municipios del Valle de Aburrá. Ideal para revisiones en sitio, mantenimiento básico y configuraciones locales cuando no puedes trasladar el equipo.",
      note: "Tarifa según complejidad, equipo y ubicación.",
      icon: Home,
    },
    {
      title: "3. Recogida programada",
      badge: "Según disponibilidad de ruta",
      description:
        "Coordinamos fecha y franja horaria por WhatsApp para recoger tu impresora o computador, llevarlo al taller en Santa Cruz, diagnosticarlo y enviarte presupuesto antes de reparar.",
      note: "Se programa previamente por WhatsApp según sector.",
      icon: Truck,
    },
    {
      title: "4. Orientación por videollamada",
      badge: "Solo configuración y software",
      description:
        "Acompañamiento remoto paso a paso para problemas de conexión, drivers o configuración en los que no se requiere desarme físico. Disponibilidad y condiciones se confirman por WhatsApp.",
      note: "No reemplaza el diagnóstico físico en hardware.",
      icon: Video,
    },
  ];

  const videoCanSolve = [
    "Conexión y configuración de impresora en red WiFi.",
    "Instalación o reinstalación de drivers y utilidades oficiales.",
    "Destrabar cola de impresión bloqueada en Windows.",
    "Configuración básica del escáner y carpetas de destino.",
    "Orientación guiada paso a paso para validar síntomas antes de traer el equipo.",
  ];

  const videoCannotSolve = [
    "Daños físicos, golpes, piezas rotas o bisagras sueltas.",
    "Cabezales severamente tapados o con tinta seca.",
    "Cambio físico de almohadillas saturadas de tinta.",
    "Fallas en unidad fusora, filminas o rodillos de arrastre desgastados.",
    "Pantallas quebradas, teclados dañados, reemplazo de repuestos o fallas electrónicas.",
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
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/servicios" className="hover:text-white transition">
                Servicios
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Domicilio, recogida y videollamada</span>
            </nav>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Taller, domicilio, recogida programada y{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
                videollamada
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Atendemos impresoras y computadores Windows en los 9 municipios del Valle de Aburrá con
              cuatro modalidades: taller en Santa Cruz (<strong className="text-white">diagnóstico desde $40.000 COP abonable</strong>),
              domicilio (<strong className="text-white">$90.000–$120.000 COP según caso</strong>),
              recogida programada o videollamada de software; coordínalo por WhatsApp al{" "}
              <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, quiero confirmar qué modalidad (taller, domicilio, recogida o videollamada) conviene para mi equipo."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Consultar modalidad por WhatsApp
              </a>
              <a
                href="#solicitar-modalidad"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud
              </a>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* 4 Modalities Grid */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modalities.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-950 border border-slate-700 text-emerald-300">
                      {mod.badge}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-white">{mod.title}</h2>
                  <p className="text-slate-300 text-sm leading-relaxed">{mod.description}</p>
                  <p className="text-xs text-slate-400 font-medium pt-1">{mod.note}</p>
                </div>
              );
            })}
          </div>

          {/* Videollamada: Can vs Cannot Solve */}
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-white">
              Qué sí y qué no puede resolver la videollamada
            </h2>
            <p className="text-slate-300 text-sm">
              Para evitar falsas expectativas, diferenciamos claramente entre fallas de configuración
              (software) y fallas físicas o electrónicas (hardware):
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
                <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
                  Sí se puede abordar por videollamada
                </h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  {videoCanSolve.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={16}
                        className="text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
                <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <XCircle size={20} className="text-amber-300 shrink-0" aria-hidden="true" />
                  NO se puede resolver por videollamada
                </h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  {videoCannotSolve.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <XCircle
                        size={16}
                        className="text-amber-300 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Schedule note */}
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Clock size={20} className="text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-sm font-extrabold text-white">Horarios de coordinación y recepción</h2>
                <p className="text-xs text-slate-300">{SITE_CONFIG.schedule.display}</p>
              </div>
            </div>
            <span className="text-xs text-amber-300 font-semibold">
              {SITE_CONFIG.schedule.closedDatesShort}
            </span>
          </div>
        </section>

        <ServiceRequestBlock
          id="solicitar-modalidad"
          defaultChannel="No sé / necesito orientación"
          heading="Coordinar taller, domicilio, recogida o videollamada"
          subheading="Indica tu equipo, falla, municipio y canal preferido para orientarte por WhatsApp según disponibilidad."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre modalidades de atención
          </h2>
          <div className="space-y-4">
            {DOMICILIO_RECOGIDA_VIDEOLLAMADA_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2"
              >
                <h3 className="font-bold text-white text-base sm:text-lg">{faq.question}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <AuthorCredibilityBlock variant="dark" />
        <GoogleReviewBlock variant="dark" />

        {/* Internal Links */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Servicios y sedes relacionadas:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/servicios"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Todos los servicios <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicios/mantenimiento-impresoras"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento de impresoras <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicios/reparacion-impresoras"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Reparación de impresoras <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicios/mantenimiento-computadores"
                className="text-xs text-indigo-400 hover:text-indigo-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Computadores Windows <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Medellín <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/bello"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Bello <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/contacto"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Contacto <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
