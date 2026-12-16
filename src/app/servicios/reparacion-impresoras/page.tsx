import type { Metadata } from "next";
import Link from "next/link";
import {
  Wrench,
  AlertTriangle,
  Phone,
  Banknote,
  Camera,
  CheckCircle2,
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
import { REPARACION_IMPRESORAS_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras en Medellín y Valle de Aburrá | C&C Especialistas",
  description:
    "Reparación correctiva de impresoras Epson, Canon, HP y Brother: cabezal tapado, almohadillas, atascos de papel, falta de color y manchas láser. Diagnóstico en taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicios/reparacion-impresoras`,
  },
  openGraph: {
    title: "Reparación de impresoras en Medellín y Valle de Aburrá | C&C Especialistas",
    description:
      "Diagnóstico claro, cotización previa y reparación de fallas de impresión en nuestro taller de Santa Cruz (Medellín) o a domicilio ($90.000–$120.000 según caso).",
    url: `${SITE_CONFIG.domainUrl}/servicios/reparacion-impresoras`,
  },
};

export default function ReparacionImpresorasPage() {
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
          name: "Reparación de impresoras",
          item: `${SITE_CONFIG.domainUrl}/servicios/reparacion-impresoras`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras en Medellín y el Valle de Aburrá",
      serviceType: "Reparación correctiva técnica de impresoras",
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
        "Reparación correctiva de impresoras de tinta continua y láser: cabezal tapado, almohadillas, falta de color, atascos de papel y manchas láser. Diagnóstico en taller desde $40.000 abonable y domicilio entre $90.000 y $120.000.",
    },
    buildFaqSchema(
      REPARACION_IMPRESORAS_FAQS,
      `${SITE_CONFIG.domainUrl}/servicios/reparacion-impresoras#faq`
    ),
  ];

  const commonFailures = [
    {
      title: "Cabezal tapado o líneas blancas",
      description:
        "Impresiones incompletas, rayas horizontales o tinta seca tras semanas sin uso. Evaluamos si el cabezal es recuperable mediante lavado especializado.",
      guideHref: "/destape-cabezales-impresoras",
      guideLabel: "Ver guía de destape de cabezales",
    },
    {
      title: "Almohadillas llenas y luces parpadeando",
      description:
        "Bloqueo con aviso de almohadillas al final de su vida útil. Realizamos cambio físico de esponjas receptoras y reinicio del contador según modelo.",
      guideHref: "/reset-almohadillas-epson",
      guideLabel: "Ver guía de almohadillas Epson",
    },
    {
      title: "No imprime un color o sale distorsionado",
      description:
        "Falta de negro, cian, magenta o amarillo por aire en mangueras, dampers obstruidos o inyectores taponados.",
      guideHref: "/impresora-no-imprime-color",
      guideLabel: "Ver guía cuando no imprime color",
    },
    {
      title: "Atascos constantes o no jala papel",
      description:
        "Desgaste en rodillos de arrastre, separadores vencidos u objetos extraños en la bandeja que impiden el paso limpio de la hoja.",
      guideHref: "/impresora-no-jala-papel",
      guideLabel: "Ver guía cuando no jala papel",
    },
    {
      title: "Manchas, rayas o papel arrugado en láser",
      description:
        "Revisión de unidad fusora, filmina térmica, rodillo de presión y cartucho de tóner en equipos láser de oficina.",
      guideHref: "/impresora-laser-imprime-manchas-rayas",
      guideLabel: "Ver guía de manchas en láser",
    },
    {
      title: "Error 5B00 Canon, sin WiFi o no reconoce cartucho",
      description:
        "Revisión del absorbente de tinta en Canon, conectividad WiFi/offline y errores de lectura de cartuchos o chips.",
      guideHref: "/error-5b00-canon",
      guideLabel: "Ver guía de error 5B00 Canon",
    },
  ];

  const repairWorkflow = [
    { step: "1", title: "Diagnóstico", text: "Revisamos la falla en taller (desde $40.000 abonable) o en visita a domicilio ($90.000–$120.000 según caso)." },
    { step: "2", title: "Cotización", text: "Te explicamos qué pieza o mecanismo falla y el valor exacto por WhatsApp." },
    { step: "3", title: "Aprobación", text: "Solo procedemos si apruebas el presupuesto. Sin cargos sorpresa." },
    { step: "4", title: "Reparación", text: "Ejecutamos la intervención técnica y el reemplazo de piezas acordadas." },
    { step: "5", title: "Pruebas", text: "Verificamos calidad de impresión, arrastre de papel y estabilidad del equipo." },
    { step: "6", title: "Entrega", text: "Entregamos en taller en Santa Cruz o coordinamos devolución programada." },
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
              <span className="text-slate-200 font-semibold">Reparación de impresoras</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <Wrench size={14} aria-hidden="true" />
              Reparación correctiva • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Reparación de impresoras en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
                Medellín y el Valle de Aburrá
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Si tu impresora dejó de imprimir bien, parpadean las luces, atasca hojas o saca manchas,
              realizamos diagnóstico técnico y reparación correctiva en nuestro taller de Santa Cruz
              (<strong className="text-white">diagnóstico desde $40.000 COP abonable al costo final</strong>)
              o a domicilio (<strong className="text-white">$90.000–$120.000 COP</strong> según caso)
              en los 9 municipios del Valle de Aburrá; solicítalo por WhatsApp al{" "}
              <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito reparar mi impresora. Te comparto marca, modelo, falla, municipio y foto del error:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Enviar marca, modelo y foto por WhatsApp
              </a>
              <Link
                href="/servicios/mantenimiento-impresoras"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Ver mantenimiento preventivo
              </Link>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Common Failures */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Fallas frecuentes que reparamos en impresoras
            </h2>
            <p className="text-slate-300 text-sm md:text-base">
              Atendemos equipos de tinta continua y láser de marcas Epson, Canon, HP y Brother (otras
              marcas confirmadas según modelo por WhatsApp).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {commonFailures.map((failure) => (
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
                  href={failure.guideHref}
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 pt-2"
                >
                  {failure.guideLabel} <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          {/* What to send on WhatsApp */}
          <div className="bg-slate-900/90 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
              Qué enviarnos por WhatsApp para agilizar tu diagnóstico
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 text-xs text-slate-200">
              {[
                "1. Marca del equipo",
                "2. Modelo exacto",
                "3. Falla o luces",
                "4. Tu municipio",
                "5. Foto de prueba o error",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold flex items-center gap-2"
                >
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 6-step workflow */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">
              Proceso transparente de reparación
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {repairWorkflow.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-xs">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.text}</p>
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
                <h2 className="text-base font-extrabold text-white">Horarios de atención</h2>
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
          id="solicitar-reparacion-impresoras"
          defaultDeviceType="Impresora"
          heading="Solicitar reparación de impresora por WhatsApp"
          subheading="Cuéntanos la marca, modelo, falla y tu municipio; al abrir el chat puedes adjuntar foto del error o de la hoja de prueba."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre reparación de impresoras
          </h2>
          <div className="space-y-4">
            {REPARACION_IMPRESORAS_FAQS.map((faq, idx) => (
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
              Servicios y páginas relacionadas:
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
                href="/servicios/mantenimiento-impresoras"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento preventivo <ArrowRight size={12} aria-hidden="true" />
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
                href="/domicilio-recogida-videollamada"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Taller, domicilio y recogida <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
