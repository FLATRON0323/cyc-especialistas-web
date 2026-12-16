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
import { BROTHER_BRAND_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Servicio técnico Brother en Medellín y el Valle de Aburrá | C&C Especialistas",
  description:
    "Reparación y mantenimiento de impresoras Brother InkBenefit Tank y láser en Medellín y el Valle de Aburrá: absorbente de tinta, tambor y tóner, rodillos, falta de color y WiFi. Diagnóstico en taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-brother-medellin`,
  },
  openGraph: {
    title: "Servicio técnico Brother en Medellín y el Valle de Aburrá | C&C Especialistas",
    description:
      "Taller técnico independiente especializado en impresoras Brother en Santa Cruz (Medellín) y a domicilio ($90.000–$120.000 según caso) en el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-brother-medellin`,
  },
};

export default function ServicioTecnicoBrotherPage() {
  const pageUrl = `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-brother-medellin`;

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
          name: "Servicio técnico Brother",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras Brother en Medellín y el Valle de Aburrá",
      serviceType: "Servicio técnico independiente de impresoras Brother",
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
        "Diagnóstico, mantenimiento preventivo y reparación correctiva para impresoras Brother InkBenefit Tank y láser en Santa Cruz, Medellín (diagnóstico desde $40.000 abonable) o a domicilio ($90.000–$120.000 según caso).",
    },
    buildFaqSchema(BROTHER_BRAND_FAQS, `${pageUrl}#faq`),
  ];

  const brotherFailures = [
    {
      title: "Aviso de absorbente o caja de tinta llena",
      description:
        "En impresoras Brother de tanque continuo, el aviso de absorbente lleno indica que el equipo alcanzó su límite preventivo de tinta residual. En taller inspeccionamos físicamente el depósito para evitar derrames internos y te explicamos el procedimiento técnico seguro según el modelo.",
      href: "/servicios/reparacion-impresoras",
      cta: "Ver proceso de reparación en taller",
    },
    {
      title: "Tambor (drum), tóner y manchas en Brother láser",
      description:
        "Cuando una impresora láser Brother imprime con líneas repetitivas, fondo gris o manchas, evaluamos si la causa está en el cartucho de tóner, la unidad de tambor (drum), los rodillos o la unidad fusora.",
      href: "/impresora-laser-imprime-manchas-rayas",
      cta: "Ver guía de manchas en láser",
    },
    {
      title: "Rodillos desgastados y atascos de papel",
      description:
        "Revisión de rodillos de alimentación en casete o bandeja trasera, almohadillas separadoras y sensores de paso cuando la hoja patina, sale torcida o marca atasco repetido.",
      href: "/impresora-no-jala-papel",
      cta: "Ver guía cuando no jala papel",
    },
    {
      title: "No imprime un color o salen líneas incompletas",
      description:
        "En equipos Brother InkBenefit Tank evaluamos aire en mangueras, obstrucción de inyectores y calidad de tinta antes de insistir con limpiezas automáticas que saturan el absorbente.",
      href: "/impresora-no-imprime-color",
      cta: "Ver guía cuando no imprime color",
    },
    {
      title: "No conecta a WiFi o aparece offline",
      description:
        "Orientación para redes de 2.4 GHz, cambios de router o clave, cola de impresión bloqueada y reinstalación de controladores en Windows. Según el caso, definimos si conviene videollamada, domicilio o taller.",
      href: "/impresora-no-conecta-wifi",
      cta: "Ver guía de impresora sin WiFi",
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
              <span className="text-slate-200 font-semibold">Servicio técnico Brother</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <Printer size={14} aria-hidden="true" />
              Taller técnico independiente • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Reparación de impresoras Brother
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Diagnóstico técnico, mantenimiento preventivo y reparación correctiva para impresoras{" "}
              <strong className="text-white">Brother InkBenefit Tank</strong> y{" "}
              <strong className="text-white">Brother láser</strong> en Medellín y los 9 municipios
              del Valle de Aburrá. Atendemos en nuestro taller de Santa Cruz (
              <strong className="text-white">diagnóstico desde $40.000 COP abonable</strong> al
              costo final) o a domicilio (
              <strong className="text-white">$90.000–$120.000 COP</strong> según complejidad,
              equipo y ubicación); solicítalo por WhatsApp al{" "}
              <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            {/* Independent Workshop Disclaimer */}
            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Info size={18} className="text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-white">Aclaración importante:</strong> C&amp;C Especialistas
                es un taller técnico independiente especializado en mantenimiento y reparación de
                impresoras; no somos centro de servicio autorizado ni representante oficial de Brother.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico para mi impresora Brother. Te comparto modelo, falla, municipio y foto de la pantalla o prueba de impresión:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Enviar modelo Brother y foto por WhatsApp
              </a>
              <a
                href="#solicitar-brother"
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
              Líneas Brother que revisamos habitualmente
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Trabajamos con multifuncionales de tanque continuo{" "}
              <strong className="text-white">Brother InkBenefit Tank</strong> (series DCP-T y MFC-T)
              así como impresoras y multifuncionales{" "}
              <strong className="text-white">Brother láser</strong> (series HL, DCP y MFC). Si tienes
              otra referencia Brother, envíanos el modelo exacto por WhatsApp para confirmar soporte
              y viabilidad antes de trasladar el equipo.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Brother InkBenefit Tank (DCP-T / MFC-T)",
                "Brother Láser (HL / DCP / MFC)",
                "Multifuncionales de oficina",
                "Otras referencias Brother según modelo",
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
                Fallas frecuentes en impresoras Brother
              </h2>
              <p className="text-slate-300 text-sm md:text-base">
                Evaluamos cada falla físicamente en diagnóstico técnico para identificar el origen
                real y cotizar con claridad antes de intervenir.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {brotherFailures.map((failure) => (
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

          {/* Tintas y tóner por referencia */}
          <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Package size={15} aria-hidden="true" /> Suministros por referencia
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Tintas y tóner Brother cotizados por referencia y disponibilidad
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cotizamos botellas de tinta, cartuchos de tóner y consumibles según el modelo exacto
                de tu impresora Brother y la disponibilidad vigente, aclarando siempre si la opción
                ofrecida es <strong className="text-white">original o genérica</strong>.
              </p>
            </div>
            <Link
              href="/servicios/venta-suministros"
              className="shrink-0 inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-3.5 rounded-xl border border-slate-700 text-sm transition"
            >
              <span>Consultar suministros Brother</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Qué enviar por WhatsApp */}
          <div className="bg-slate-900/90 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
              Qué enviarnos por WhatsApp para evaluar tu Brother
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-200">
              {[
                "1. Modelo exacto Brother",
                "2. Falla o aviso en pantalla",
                "3. Tu municipio",
                "4. Foto de hoja o pantalla",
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
          id="solicitar-brother"
          defaultDeviceType="Impresora"
          defaultBrandModel="Brother "
          heading="Solicitar servicio técnico para impresora Brother"
          subheading="Indica el modelo exacto de tu Brother InkBenefit Tank o láser, la falla y tu municipio para abrir WhatsApp con el mensaje listo y adjuntar foto de la pantalla o hoja impresa."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico Brother
          </h2>
          <div className="space-y-4">
            {BROTHER_BRAND_FAQS.map((faq) => (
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
                { label: "Láser con manchas o rayas", href: "/impresora-laser-imprime-manchas-rayas", cls: "text-cyan-400 hover:text-cyan-300" },
                { label: "No jala papel", href: "/impresora-no-jala-papel", cls: "text-blue-400 hover:text-blue-300" },
                { label: "No imprime color", href: "/impresora-no-imprime-color", cls: "text-blue-400 hover:text-blue-300" },
                { label: "No conecta a WiFi", href: "/impresora-no-conecta-wifi", cls: "text-blue-400 hover:text-blue-300" },
                { label: "Reparación de impresoras", href: "/servicios/reparacion-impresoras", cls: "text-emerald-400 hover:text-emerald-300" },
                { label: "Tintas y tóner por referencia", href: "/servicios/venta-suministros", cls: "text-amber-300 hover:text-amber-200" },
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
