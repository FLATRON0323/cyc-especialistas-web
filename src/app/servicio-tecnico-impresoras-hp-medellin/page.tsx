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
import { HP_BRAND_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Servicio técnico HP en Medellín y el Valle de Aburrá | C&C Especialistas",
  description:
    "Reparación y mantenimiento de impresoras HP Smart Tank y LaserJet en Medellín y el Valle de Aburrá: cabezal o cartucho, manchas láser, atascos de papel y WiFi. Diagnóstico en taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-hp-medellin`,
  },
  openGraph: {
    title: "Servicio técnico HP en Medellín y el Valle de Aburrá | C&C Especialistas",
    description:
      "Taller técnico independiente especializado en impresoras HP en Santa Cruz (Medellín) y a domicilio ($90.000–$120.000 según caso) en el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-hp-medellin`,
  },
};

export default function ServicioTecnicoHpPage() {
  const pageUrl = `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-hp-medellin`;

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
          name: "Servicio técnico HP",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras HP en Medellín y el Valle de Aburrá",
      serviceType: "Servicio técnico independiente de impresoras HP",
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
        "Diagnóstico, mantenimiento preventivo y reparación correctiva para impresoras HP Smart Tank y LaserJet en Santa Cruz, Medellín (diagnóstico desde $40.000 abonable) o a domicilio ($90.000–$120.000 según caso).",
    },
    buildFaqSchema(HP_BRAND_FAQS, `${pageUrl}#faq`),
  ];

  const hpFailures = [
    {
      title: "Error de cabezal o no reconoce el cartucho",
      description:
        "Cuando tu HP Smart Tank o de cartuchos muestra aviso de cabezal, error de tinta o no detecta un cartucho recién instalado, revisamos contactos, pines lectores del carro y flujo de tinta antes de cotizar limpieza o reemplazo.",
      href: "/impresora-no-reconoce-cartucho-tinta",
      cta: "Ver guía cuando no reconoce cartucho",
    },
    {
      title: "Manchas, rayas o tóner suelto en HP LaserJet",
      description:
        "Evaluamos si el defecto proviene del cartucho de tóner, tambor de imagen, rodillos contaminados o desgaste en la unidad fusora (filmina y rodillo de presión) en equipos láser HP.",
      href: "/impresora-laser-imprime-manchas-rayas",
      cta: "Ver guía de manchas en láser",
    },
    {
      title: "Atascos frecuentes o no jala papel",
      description:
        "Revisión de rodillos de arrastre cristalizados, almohadillas separadoras, sensores de paso y objetos pequeños en la bandeja que impiden alimentar las hojas con normalidad.",
      href: "/impresora-no-jala-papel",
      cta: "Ver guía cuando no jala papel",
    },
    {
      title: "No conecta a WiFi o aparece offline",
      description:
        "Ayuda con redes WiFi de 2.4 GHz, cambios de router o clave, cola de impresión pausada y reinstalación de controladores en Windows. Según el caso, te orientamos entre videollamada, domicilio o taller.",
      href: "/impresora-no-conecta-wifi",
      cta: "Ver guía de impresora sin WiFi",
    },
    {
      title: "Líneas blancas o pérdida de color en Smart Tank",
      description:
        "Si las impresiones salen incompletas o con franjas tras días sin uso, revisamos entrada de aire en las mangueras y estado de los cabezales antes de repetir ciclos que desperdicien tinta.",
      href: "/destape-cabezales-impresoras",
      cta: "Ver guía de destape de cabezales",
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
              <span className="text-slate-200 font-semibold">Servicio técnico HP</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Printer size={14} aria-hidden="true" />
              Taller técnico independiente • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Reparación de impresoras HP
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Diagnóstico técnico, mantenimiento preventivo y reparación correctiva para impresoras{" "}
              <strong className="text-white">HP Smart Tank</strong> y{" "}
              <strong className="text-white">HP LaserJet</strong> en Medellín y los 9 municipios del
              Valle de Aburrá. Atendemos en nuestro taller de Santa Cruz (
              <strong className="text-white">diagnóstico desde $40.000 COP abonable</strong> al
              costo final) o a domicilio (
              <strong className="text-white">$90.000–$120.000 COP</strong> según complejidad,
              equipo y ubicación); solicítalo por WhatsApp al{" "}
              <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            {/* Independent Workshop Disclaimer */}
            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Info size={18} className="text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-white">Aclaración importante:</strong> C&amp;C Especialistas
                es un taller técnico independiente especializado en mantenimiento y reparación de
                impresoras; no somos centro de servicio autorizado ni representante oficial de HP.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico para mi impresora HP. Te comparto modelo, falla, municipio y foto del error o hoja impresa:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Enviar modelo HP y foto por WhatsApp
              </a>
              <a
                href="#solicitar-hp"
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
              Líneas HP que atendemos con frecuencia
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Revisamos equipos de tanque continuo <strong className="text-white">HP Smart Tank</strong>{" "}
              (y línea Ink Tank) así como impresoras y multifuncionales{" "}
              <strong className="text-white">HP LaserJet</strong> de hogar y oficina. Si tienes otra
              referencia HP, envíanos el modelo exacto por WhatsApp para confirmar soporte y
              viabilidad antes de trasladar el equipo.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "HP Smart Tank / Ink Tank",
                "HP LaserJet (Láser)",
                "HP OfficeJet / DeskJet según modelo",
                "Otras referencias HP según modelo",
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
                Fallas frecuentes en impresoras HP
              </h2>
              <p className="text-slate-300 text-sm md:text-base">
                Confirmamos la causa real en diagnóstico técnico para explicarte qué componente
                requiere atención y cotizarte antes de intervenir.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {hpFailures.map((failure) => (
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
                Tintas y tóner HP cotizados por referencia y disponibilidad
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cotizamos botellas de tinta y cartuchos de tóner según el modelo exacto de tu
                impresora HP y la disponibilidad vigente, aclarando siempre de forma explícita si la
                opción ofrecida es <strong className="text-white">original o genérica</strong>.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: "Tinta HP GT52 y GT53", href: "/suministros/tinta-hp-gt52-gt53" },
                  { label: "Tóner HP y Samsung", href: "/suministros/toner-hp-samsung" },
                  { label: "Tóner por kilo Ricoh y HP", href: "/suministros/toner-por-kilo-ricoh-hp" },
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
              <span>Consultar suministros HP</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Qué enviar por WhatsApp */}
          <div className="bg-slate-900/90 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
              Qué enviarnos por WhatsApp para evaluar tu HP
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-200">
              {[
                "1. Modelo exacto HP",
                "2. Falla o aviso",
                "3. Tu municipio",
                "4. Foto de hoja o error",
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
          id="solicitar-hp"
          defaultDeviceType="Impresora"
          defaultBrandModel="HP "
          heading="Solicitar servicio técnico para impresora HP"
          subheading="Indica el modelo exacto de tu HP Smart Tank o LaserJet, la falla y tu municipio para abrir WhatsApp con el mensaje listo y adjuntar foto del error o hoja impresa."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico HP
          </h2>
          <div className="space-y-4">
            {HP_BRAND_FAQS.map((faq) => (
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
                { label: "No reconoce cartucho", href: "/impresora-no-reconoce-cartucho-tinta", cls: "text-purple-300 hover:text-purple-200" },
                { label: "Láser con manchas o rayas", href: "/impresora-laser-imprime-manchas-rayas", cls: "text-cyan-400 hover:text-cyan-300" },
                { label: "No jala papel", href: "/impresora-no-jala-papel", cls: "text-blue-400 hover:text-blue-300" },
                { label: "No conecta a WiFi", href: "/impresora-no-conecta-wifi", cls: "text-blue-400 hover:text-blue-300" },
                { label: "Destape de cabezales", href: "/destape-cabezales-impresoras", cls: "text-cyan-400 hover:text-cyan-300" },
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
