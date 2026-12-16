import type { Metadata } from "next";
import Link from "next/link";
import {
  Printer,
  AlertTriangle,
  Phone,
  Banknote,
  Clock,
  Camera,
  CheckCircle2,
  ArrowRight,
  Info,
  Package,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import AuthorCredibilityBlock from "@/components/shared/AuthorCredibilityBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { EPSON_BRAND_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Servicio técnico Epson en Medellín y el Valle de Aburrá | C&C Especialistas",
  description:
    "Reparación y mantenimiento de impresoras Epson EcoTank y líneas de oficina en Medellín y el Valle de Aburrá: almohadillas, cabezal tapado, falta de color, WiFi y atascos. Diagnóstico en taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-epson-medellin`,
  },
  openGraph: {
    title: "Servicio técnico Epson en Medellín y el Valle de Aburrá | C&C Especialistas",
    description:
      "Taller técnico independiente especializado en impresoras Epson en Santa Cruz (Medellín) y a domicilio ($90.000–$120.000 según caso) en el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-epson-medellin`,
  },
};

export default function ServicioTecnicoEpsonPage() {
  const pageUrl = `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-epson-medellin`;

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
          name: "Reparación de impresoras",
          item: `${SITE_CONFIG.domainUrl}/servicios/reparacion-impresoras`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Servicio técnico Epson",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras Epson en Medellín y el Valle de Aburrá",
      serviceType: "Servicio técnico independiente de impresoras Epson",
      url: pageUrl,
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
        "Diagnóstico, mantenimiento preventivo y reparación correctiva para impresoras Epson EcoTank y líneas frecuentes en Santa Cruz, Medellín (diagnóstico desde $40.000 abonable) o a domicilio ($90.000–$120.000 según caso).",
    },
    buildFaqSchema(EPSON_BRAND_FAQS, `${pageUrl}#faq`),
  ];

  const epsonFailures = [
    {
      title: "Almohadillas llenas y luces parpadeando",
      description:
        "Cuando la impresora se detiene con luces alternas o aviso de almohadillas al final de su vida útil, revisamos el estado físico de las esponjas para evitar derrames internos y realizamos el procedimiento completo según el modelo.",
      href: "/reset-almohadillas-epson",
      cta: "Ver guía de almohadillas Epson",
    },
    {
      title: "Cabezal tapado o líneas blancas",
      description:
        "Si las hojas salen rayadas, borrosas o incompletas tras semanas sin uso, evaluamos en diagnóstico si el cabezal es recuperable mediante purga y limpieza especializada sin forzar ciclos repetidos desde el computador.",
      href: "/destape-cabezales-impresoras",
      cta: "Ver guía de destape de cabezales",
    },
    {
      title: "No imprime un color (cian, magenta, amarillo o negro)",
      description:
        "Revisamos entrada de aire en mangueras, estado de dampers, flujo de tinta desde los tanques y respuesta de inyectores antes de cotizar limpieza profunda o reemplazo.",
      href: "/impresora-no-imprime-color",
      cta: "Ver guía cuando no imprime color",
    },
    {
      title: "No conecta a WiFi o aparece offline",
      description:
        "Orientación para redes de 2.4 GHz, cambios de router o contraseña, cola de impresión pausada y reinstalación de controladores en Windows. Según el caso, te indicamos si conviene videollamada, domicilio o taller.",
      href: "/impresora-no-conecta-wifi",
      cta: "Ver guía de impresora sin WiFi",
    },
    {
      title: "Atascos frecuentes o no jala papel",
      description:
        "Inspección de rodillos de arrastre, separadores desgastados, sensores de paso y objetos pequeños en la bandeja que impiden alimentar las hojas correctamente.",
      href: "/impresora-no-jala-papel",
      cta: "Ver guía cuando no jala papel",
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
            <nav
              aria-label="Ruta de navegación"
              className="text-xs text-slate-400 flex flex-wrap items-center gap-2"
            >
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/servicios/reparacion-impresoras" className="hover:text-white transition">
                Reparación de impresoras
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Servicio técnico Epson</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <Printer size={14} aria-hidden="true" />
              Taller técnico independiente • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Reparación de impresoras Epson
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Servicio técnico especializado para impresoras{" "}
              <strong className="text-white">Epson EcoTank</strong> y líneas frecuentes de hogar y
              oficina en Medellín y los 9 municipios del Valle de Aburrá. Atendemos en nuestro
              taller de Santa Cruz (
              <strong className="text-white">diagnóstico desde $40.000 COP abonable</strong> al
              costo final) o a domicilio (
              <strong className="text-white">$90.000–$120.000 COP</strong> según complejidad,
              equipo y ubicación); solicítalo por WhatsApp al{" "}
              <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            {/* Independent Workshop Disclaimer */}
            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Info size={18} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-white">Aclaración importante:</strong> C&amp;C Especialistas
                es un taller técnico independiente especializado en mantenimiento y reparación de
                impresoras; no somos centro de servicio autorizado ni representante oficial de Epson.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico para mi impresora Epson. Te comparto modelo, falla, municipio y foto de luces o prueba de impresión:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Enviar modelo Epson y foto por WhatsApp
              </a>
              <a
                href="#solicitar-epson"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Main Content */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          {/* Lines */}
          <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-white">
              Líneas Epson que revisamos habitualmente
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Trabajamos con impresoras de tanque continuo <strong className="text-white">Epson EcoTank</strong>{" "}
              (series L de color y series M monocromáticas) así como referencias de oficina de la
              línea WorkForce. Si tienes otra referencia Epson, envíanos el modelo exacto por
              WhatsApp para confirmar soporte y viabilidad antes de trasladar el equipo.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Epson EcoTank (Serie L)",
                "Epson EcoTank Monocromática (Serie M)",
                "Epson WorkForce",
                "Otras referencias Epson según modelo",
              ].map((line) => (
                <span
                  key={line}
                  className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3.5 py-1.5 rounded-lg font-semibold"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>

          {/* Common Failures */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                Fallas frecuentes en impresoras Epson
              </h2>
              <p className="text-slate-300 text-sm md:text-base">
                Cada caso se confirma mediante diagnóstico técnico para explicarte la causa real y
                cotizarte antes de intervenir.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {epsonFailures.map((failure) => (
                <div
                  key={failure.title}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-300 flex items-center justify-center">
                      <AlertTriangle size={19} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{failure.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{failure.description}</p>
                  </div>
                  <Link
                    href={failure.href}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 pt-2"
                  >
                    <span>{failure.cta}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Tintas por referencia */}
          <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Package size={15} aria-hidden="true" /> Suministros por referencia
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Tintas para Epson cotizadas según modelo y disponibilidad
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cotizamos botellas de tinta para tu referencia Epson por WhatsApp, confirmando
                disponibilidad y precio vigente antes de comprar y aclarando siempre si la opción
                ofrecida es <strong className="text-white">original o genérica marca Premier</strong>.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: "Tinta Epson 504", href: "/suministros/tinta-epson-504" },
                  { label: "Tinta Epson 544", href: "/suministros/tinta-epson-544" },
                  { label: "Tinta Epson 664", href: "/suministros/tinta-epson-664" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200 bg-slate-950 border border-amber-500/30 px-3 py-1.5 rounded-lg transition"
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/servicios/venta-suministros"
              className="shrink-0 inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-3.5 rounded-xl border border-slate-700 text-sm transition"
            >
              <span>Consultar tintas Epson</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Qué enviar por WhatsApp */}
          <div className="bg-slate-900/90 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
              Qué enviarnos por WhatsApp para evaluar tu Epson
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-200">
              {[
                "1. Modelo exacto Epson",
                "2. Falla o mensaje",
                "3. Tu municipio",
                "4. Foto de luces o prueba",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold flex items-center gap-2"
                >
                  <CheckCircle2
                    size={14}
                    className="text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & Hours */}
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

        {/* Prefilled ServiceRequestBlock */}
        <ServiceRequestBlock
          id="solicitar-epson"
          defaultDeviceType="Impresora"
          defaultBrandModel="Epson "
          heading="Solicitar servicio técnico para impresora Epson"
          subheading="Completa el modelo exacto, la falla y tu municipio para abrir WhatsApp con el mensaje listo. Puedes adjuntar foto de las luces o de la prueba de inyectores."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico Epson
          </h2>
          <div className="space-y-4">
            {EPSON_BRAND_FAQS.map((faq) => (
              <div
                key={faq.question}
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
              Guías y páginas relacionadas:
            </span>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Almohadillas Epson", href: "/reset-almohadillas-epson", cls: "text-amber-300 hover:text-amber-200" },
                { label: "Destape de cabezales", href: "/destape-cabezales-impresoras", cls: "text-cyan-400 hover:text-cyan-300" },
                { label: "No imprime color", href: "/impresora-no-imprime-color", cls: "text-blue-400 hover:text-blue-300" },
                { label: "No conecta a WiFi", href: "/impresora-no-conecta-wifi", cls: "text-blue-400 hover:text-blue-300" },
                { label: "No jala papel", href: "/impresora-no-jala-papel", cls: "text-blue-400 hover:text-blue-300" },
                { label: "Reparación de impresoras", href: "/servicios/reparacion-impresoras", cls: "text-emerald-400 hover:text-emerald-300" },
                { label: "Tintas por referencia", href: "/servicios/venta-suministros", cls: "text-amber-300 hover:text-amber-200" },
                { label: "Medellín (Santa Cruz)", href: "/medellin", cls: "text-slate-200 hover:text-white" },
                { label: "Bello", href: "/bello", cls: "text-emerald-400 hover:text-emerald-300" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs ${link.cls} font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1`}
                >
                  <span>{link.label}</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
