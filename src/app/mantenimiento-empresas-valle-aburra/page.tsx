import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  ClipboardCheck,
  CalendarClock,
  Printer,
  Monitor,
  Package,
  Phone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import AuthorCredibilityBlock from "@/components/shared/AuthorCredibilityBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, VALLE_DE_ABURRA_MUNICIPALITIES, buildWhatsAppUrl } from "@/config/site";
import { MANTENIMIENTO_EMPRESAS_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Mantenimiento preventivo para empresas en el Valle de Aburrá | C&C Especialistas",
  description:
    "Mantenimiento preventivo programado de impresoras y computadores Windows para pymes, oficinas y consultorios en Medellín y los 9 municipios del Valle de Aburrá.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/mantenimiento-empresas-valle-aburra`,
  },
  openGraph: {
    title: "Mantenimiento preventivo para empresas en el Valle de Aburrá | C&C Especialistas",
    description:
      "Levantamiento de inventario, visitas programadas, informe de estado con recomendaciones y suministros por referencia para oficinas y pymes del Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/mantenimiento-empresas-valle-aburra`,
  },
};

export default function MantenimientoEmpresasPage() {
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
          name: "Mantenimiento para empresas",
          item: `${SITE_CONFIG.domainUrl}/mantenimiento-empresas-valle-aburra`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Mantenimiento preventivo para empresas y pymes en el Valle de Aburrá",
      serviceType: "Mantenimiento preventivo programado de impresoras y computadores para empresas",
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
        "Soporte preventivo programado para pymes y oficinas en el Valle de Aburrá: inventario de equipos, mantenimiento de impresoras y computadores Windows, informe de estado y suministros por referencia.",
    },
    buildFaqSchema(
      MANTENIMIENTO_EMPRESAS_FAQS,
      `${SITE_CONFIG.domainUrl}/mantenimiento-empresas-valle-aburra#faq`
    ),
  ];

  const pillars = [
    {
      title: "Levantamiento de inventario de equipos",
      description:
        "Registramos marca, modelo, ubicación y estado actual de las impresoras y computadores Windows de tu oficina para planear las intervenciones con orden.",
      icon: ClipboardCheck,
    },
    {
      title: "Visitas preventivas programadas",
      description:
        "Acordamos fechas y horarios según disponibilidad para limpiar, ajustar y revisar los equipos reduciendo paradas inesperadas en la jornada laboral.",
      icon: CalendarClock,
    },
    {
      title: "Impresoras y computadores Windows",
      description:
        "Cubrimos mantenimiento preventivo de impresoras de tinta continua y láser (Epson, Canon, HP, Brother, Kyocera, Ricoh, Samsung y Lexmark) y equipos Windows.",
      icon: Printer,
    },
    {
      title: "Informe de estado y recomendaciones",
      description:
        "Al finalizar cada jornada compartimos un resumen claro de hallazgos, desgaste detectado y prioridades de mejora (como actualizaciones SSD o RAM).",
      icon: Monitor,
    },
    {
      title: "Suministros por referencia",
      description:
        "Cotizamos tintas y tóner según marca y modelo de los equipos de tu empresa, declarando siempre si la opción cotizada es original o genérica.",
      icon: Package,
    },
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
              <span className="text-slate-200 font-semibold">Mantenimiento para empresas</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
              <Building2 size={14} aria-hidden="true" />
              Pymes, oficinas y consultorios • Valle de Aburrá
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Mantenimiento preventivo para{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                empresas en el Valle de Aburrá
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Acompañamos a pymes, oficinas, consultorios y comercios en los{" "}
              <strong className="text-white">9 municipios del Valle de Aburrá</strong> con jornadas
              preventivas programadas para impresoras (tinta continua y láser) y computadores Windows,
              con diagnóstico en taller desde <strong className="text-white">$40.000 COP abonable</strong>{" "}
              o visitas a domicilio (<strong className="text-white">$90.000–$120.000 COP</strong> según
              caso); coordínalo por WhatsApp al <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, quiero coordinar mantenimiento preventivo para los equipos de mi empresa en el Valle de Aburrá."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Solicitar orientación para empresas
              </a>
              <a
                href="#solicitar-empresas"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Enviar listado inicial por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Pillars */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Cómo apoyamos la operación de tu oficina o pyme
            </h2>
            <p className="text-slate-300 text-sm md:text-base">
              Un esquema claro y directo, liderado desde nuestro taller en Santa Cruz (Medellín),
              sin promesas irreales y con presupuestos aprobados antes de cada intervención.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>

          {/* Coverage & Scope */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white">
              Municipios atendidos para visitas programadas
            </h2>
            <div className="flex flex-wrap gap-2">
              {VALLE_DE_ABURRA_MUNICIPALITIES.map((mun) => (
                <span
                  key={mun}
                  className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-medium inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 size={13} className="text-emerald-400" aria-hidden="true" />
                  {mun}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-400 pt-2">
              Cada propuesta se ajusta según cantidad de equipos, modelos de impresoras y computadores
              Windows y ubicación en el Valle de Aburrá.
            </p>
          </div>
        </section>

        <ServiceRequestBlock
          id="solicitar-empresas"
          defaultDeviceType="Empresa"
          defaultChannel="Domicilio"
          heading="Solicitar plan preventivo para tu empresa"
          subheading="Cuéntanos en qué municipio está tu oficina, cuántos equipos manejan y qué marcas de impresoras utilizan."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre mantenimiento para empresas
          </h2>
          <div className="space-y-4">
            {MANTENIMIENTO_EMPRESAS_FAQS.map((faq, idx) => (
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
              Servicios relacionados:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/servicios/mantenimiento-impresoras"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento de impresoras <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicio-tecnico-impresoras-hp-medellin"
                className="text-xs text-cyan-300 hover:text-cyan-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico HP <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicio-tecnico-impresoras-brother-medellin"
                className="text-xs text-indigo-300 hover:text-indigo-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico Brother <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicio-tecnico-impresoras-kyocera-medellin"
                className="text-xs text-cyan-300 hover:text-cyan-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico Kyocera <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicio-tecnico-impresoras-ricoh-medellin"
                className="text-xs text-blue-300 hover:text-blue-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico Ricoh <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicio-tecnico-impresoras-samsung-medellin"
                className="text-xs text-indigo-300 hover:text-indigo-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico Samsung <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicio-tecnico-impresoras-lexmark-medellin"
                className="text-xs text-emerald-300 hover:text-emerald-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico Lexmark <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicios/mantenimiento-computadores"
                className="text-xs text-indigo-400 hover:text-indigo-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento de computadores <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicios/venta-suministros"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Suministros por referencia <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/domicilio-recogida-videollamada"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Modalidades de atención <ArrowRight size={12} aria-hidden="true" />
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
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
