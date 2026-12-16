import type { Metadata } from "next";
import Link from "next/link";
import {
  Printer,
  CheckCircle2,
  XCircle,
  Phone,
  Banknote,
  ClipboardList,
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
import { MANTENIMIENTO_IMPRESORAS_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Mantenimiento preventivo de impresoras en Medellín | C&C Especialistas",
  description:
    "Mantenimiento preventivo y puesta a punto de impresoras Epson, Canon, HP y Brother en Medellín y el Valle de Aburrá. Diagnóstico en taller desde $40.000 abonable y domicilio $90.000–$120.000.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-impresoras`,
  },
  openGraph: {
    title: "Mantenimiento preventivo de impresoras en Medellín | C&C Especialistas",
    description:
      "Limpieza interna, revisión de rodillos, inyectores y almohadillas para impresoras de tinta continua y láser en Santa Cruz, Medellín y el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-impresoras`,
  },
};

export default function MantenimientoImpresorasPage() {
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
          name: "Mantenimiento de impresoras",
          item: `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-impresoras`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Mantenimiento preventivo de impresoras en Medellín y el Valle de Aburrá",
      serviceType: "Mantenimiento preventivo y puesta a punto de impresoras",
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
        "Mantenimiento preventivo y puesta a punto para impresoras Epson, Canon, HP y Brother en taller en Santa Cruz (diagnóstico desde $40.000 abonable) o a domicilio ($90.000–$120.000 según caso).",
    },
    buildFaqSchema(
      MANTENIMIENTO_IMPRESORAS_FAQS,
      `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-impresoras#faq`
    ),
  ];

  const includedItems = [
    "Limpieza interna de polvo, residuos de papel y exceso de tinta o tóner.",
    "Revisión y limpieza de rodillos de arrastre y sensores de papel.",
    "Prueba de inyectores, alineación básica y verificación de flujo de tinta en tanques.",
    "Inspección visual del estado de almohadillas y mecanismos de carro.",
    "Lubricación preventiva de ejes y guías según el diseño del equipo.",
    "Pruebas de impresión antes de entregar y recomendaciones de cuidado.",
  ];

  const excludedItems = [
    "Repuestos nuevos o piezas desgastadas que deban sustituirse (se cotizan aparte si el diagnóstico lo indica).",
    "Reparaciones correctivas profundas por cabezal quemado, daño electrónico o golpes físicos.",
    "Tintas o cartuchos de tóner adicionales (se cotizan por referencia aclarando original o genérico).",
    "Intervenciones sin aprobación previa del presupuesto por parte del cliente.",
  ];

  const processSteps = [
    {
      step: "1",
      title: "Consulta por WhatsApp",
      detail:
        "Nos indicas marca, modelo, uso habitual y municipio. Confirmamos si conviene taller en Santa Cruz, domicilio o recogida programada.",
    },
    {
      step: "2",
      title: "Diagnóstico y presupuesto",
      detail:
        "Revisamos el estado general del equipo (diagnóstico en taller desde $40.000 abonable al costo final) y te confirmamos el valor antes de intervenir.",
    },
    {
      step: "3",
      title: "Mantenimiento preventivo",
      detail:
        "Con tu aprobación ejecutamos la limpieza interna, ajuste de arrastre, revisión de inyectores y lubricación preventiva.",
    },
    {
      step: "4",
      title: "Pruebas y entrega",
      detail:
        "Validamos hojas de prueba y te entregamos el equipo con indicaciones prácticas para prolongar su buen desempeño.",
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
              <span className="text-slate-200 font-semibold">Mantenimiento de impresoras</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <Printer size={14} aria-hidden="true" />
              Mantenimiento preventivo • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Mantenimiento preventivo de impresoras en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Medellín y el Valle de Aburrá
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Ponemos a punto tu impresora de tinta continua o láser antes de que aparezcan atascos,
              rayas o bloqueos por suciedad acumulada. Trabajamos con{" "}
              <strong className="text-white">Epson, Canon, HP, Brother, Kyocera, Ricoh, Samsung y Lexmark</strong>{" "}
              en los 9 municipios del Valle de Aburrá, con{" "}
              <strong className="text-white">diagnóstico en taller desde $40.000 COP abonable</strong>{" "}
              y <strong className="text-white">domicilio entre $90.000 y $120.000 COP</strong>{" "}
              según caso; agéndalo por WhatsApp al <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, quiero agendar mantenimiento preventivo para mi impresora. Marca y modelo:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Agendar mantenimiento por WhatsApp
              </a>
              <Link
                href="/servicios/reparacion-impresoras"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                ¿Ya tiene una falla? Ver reparación
              </Link>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Content */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          {/* Brands & Intent Clarity */}
          <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-white">
              Marcas atendidas y cuándo elegir mantenimiento preventivo
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              El mantenimiento preventivo está pensado para impresoras que siguen funcionando pero
              acumulan polvo, papelillo o desgaste por uso continuo en casa u oficina. Atendemos
              principalmente <strong className="text-white">Epson, Canon, HP y Brother</strong>; si tu
              equipo es de otra marca, confírmanos el modelo exacto por WhatsApp para validar soporte.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Epson", "Canon", "HP", "Brother", "Otras marcas según modelo"].map((brand) => (
                <span
                  key={brand}
                  className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3.5 py-1.5 rounded-lg font-semibold"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          {/* Included vs Excluded */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                <CheckCircle2 size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
                Qué incluye el mantenimiento preventivo
              </h2>
              <ul className="space-y-3 text-sm text-slate-300">
                {includedItems.map((item, idx) => (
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
              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                <XCircle size={20} className="text-amber-300 shrink-0" aria-hidden="true" />
                Qué no incluye el preventivo básico
              </h2>
              <ul className="space-y-3 text-sm text-slate-300">
                {excludedItems.map((item, idx) => (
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

          {/* Process */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
              <ClipboardList size={22} className="text-blue-400" aria-hidden="true" />
              Cómo realizamos el proceso paso a paso
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20 text-blue-300 font-extrabold text-sm">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Confirmed Pricing & Hours */}
          <div className="bg-slate-900 border border-blue-500/30 p-7 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Banknote className="text-emerald-400 shrink-0 mt-0.5" size={22} aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-base font-extrabold text-white">Tarifas base confirmadas</h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {SITE_CONFIG.pricing.workshopDiagnosticDetail}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {SITE_CONFIG.pricing.homeVisitDetail}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="text-brand-accent shrink-0 mt-0.5" size={22} aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-base font-extrabold text-white">Horarios del taller</h2>
                <p className="text-xs text-slate-300">{SITE_CONFIG.schedule.display}</p>
                <p className="text-xs text-amber-300 font-semibold">
                  {SITE_CONFIG.schedule.closedDatesShort}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Prefilled WhatsApp Form */}
        <ServiceRequestBlock
          id="solicitar-mantenimiento-impresoras"
          defaultDeviceType="Impresora"
          heading="Solicitar mantenimiento preventivo de impresora"
          subheading="Indica marca, modelo, municipio y modalidad preferida para enviarnos tu solicitud por WhatsApp."
          variant="dark"
        />

        {/* Visible SSR FAQs synced 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre mantenimiento preventivo de impresoras
          </h2>
          <div className="space-y-4">
            {MANTENIMIENTO_IMPRESORAS_FAQS.map((faq, idx) => (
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
              Servicios y guías relacionadas:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/servicio-tecnico-impresoras-epson-medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico Epson <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicio-tecnico-impresoras-canon-medellin"
                className="text-xs text-rose-300 hover:text-rose-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio técnico Canon <ArrowRight size={12} aria-hidden="true" />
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
                href="/servicios/reparacion-impresoras"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Reparación de impresoras <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/destape-cabezales-impresoras"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Destape de cabezales <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/reset-almohadillas-epson"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Almohadillas Epson <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/error-5b00-canon"
                className="text-xs text-rose-300 hover:text-rose-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Error 5B00 Canon <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/impresora-no-conecta-wifi"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Impresora sin WiFi <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/impresora-no-reconoce-cartucho-tinta"
                className="text-xs text-purple-300 hover:text-purple-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                No reconoce cartucho <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/impresora-no-jala-papel"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                No jala papel <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/impresora-no-imprime-color"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                No imprime color <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/impresora-laser-imprime-manchas-rayas"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Láser con manchas o rayas <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Medellín (Santa Cruz) <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/bello"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Bello <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/domicilio-recogida-videollamada"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Domicilio, recogida y videollamada <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
