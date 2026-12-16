import type { Metadata } from "next";
import Link from "next/link";
import {
  Monitor,
  Keyboard,
  Camera,
  Wrench,
  CheckCircle2,
  Phone,
  Banknote,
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
import { CAMBIO_PANTALLA_TECLADO_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Cambio de pantalla y teclado para portátil en Medellín | C&C Especialistas",
  description:
    "Diagnóstico y cambio de pantalla o teclado para portátiles Windows por modelo exacto en Medellín y el Valle de Aburrá. Identificamos repuesto por etiqueta o foto antes de cotizar.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/cambio-pantalla-teclado-portatil-medellin`,
  },
  openGraph: {
    title: "Cambio de pantalla y teclado para portátil en Medellín | C&C Especialistas",
    description:
      "Evaluamos si la falla es pantalla, cable flex o bisagra, y verificamos idioma y distribución exacta del teclado en nuestro taller de Santa Cruz, Medellín.",
    url: `${SITE_CONFIG.domainUrl}/cambio-pantalla-teclado-portatil-medellin`,
  },
};

export default function CambioPantallaTecladoPage() {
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
          name: "Cambio de pantalla y teclado",
          item: `${SITE_CONFIG.domainUrl}/cambio-pantalla-teclado-portatil-medellin`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Cambio de pantalla y teclado para portátil Windows en Medellín",
      serviceType: "Diagnóstico y reemplazo de pantallas y teclados para portátiles",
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
        "Diagnóstico técnico y cambio de pantalla o teclado por modelo exacto para portátiles Windows en Santa Cruz, Medellín y el Valle de Aburrá.",
    },
    buildFaqSchema(
      CAMBIO_PANTALLA_TECLADO_FAQS,
      `${SITE_CONFIG.domainUrl}/cambio-pantalla-teclado-portatil-medellin#faq`
    ),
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
              <span className="text-slate-200 font-semibold">Cambio de pantalla y teclado</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Keyboard size={14} aria-hidden="true" />
              Repuestos por modelo exacto • Portátiles Windows
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Cambio de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                pantalla y teclado para portátil
              </span>{" "}
              en Medellín
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Si la pantalla de tu portátil Windows se quebró, muestra manchas, parpadea al abrir la
              tapa o el teclado dejó de responder, verificamos la referencia exacta por modelo antes de
              cotizar en Medellín y los 9 municipios del Valle de Aburrá. Diagnóstico en taller (Santa
              Cruz) desde <strong className="text-white">$40.000 COP abonable al costo final</strong>;
              solicita orientación por WhatsApp al <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito cotizar cambio de pantalla o teclado para mi portátil. Te envío foto de la etiqueta del modelo y del daño:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Enviar foto del modelo por WhatsApp
              </a>
              <Link
                href="/servicios/mantenimiento-computadores"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Ver mantenimiento de computadores
              </Link>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Technical Distinction */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Screen vs Cable/Hinge */}
            <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <Monitor size={22} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Pantalla dañada vs cable flex o bisagra
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                No toda falla de imagen requiere cambiar el panel completo. Durante el diagnóstico en
                taller diferenciamos:
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Panel fisurado o con manchas negras:</strong> suele
                    requerir cambio de pantalla por número de parte (tamaño, resolución y conector).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Imagen que aparece al mover la tapa:</strong> puede
                    tratarse del cable flex de video o tensión por bisagras flojas o fracturadas.
                  </span>
                </li>
              </ul>
            </div>

            {/* Keyboard Layout & Language */}
            <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Keyboard size={22} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Teclado por idioma, distribución y ensamble
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Para evitar incompatibilidades al cotizar un teclado de portátil verificamos:
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Distribución e idioma:</strong> español latinoamericano
                    (con tecla Ñ y forma exacta de Enter) o distribución en inglés.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Tipo de montaje:</strong> teclado desmontable, con
                    retroiluminación o remachado al marco superior del portátil.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* How to Identify Part */}
          <div className="bg-slate-900/90 border border-cyan-500/30 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-cyan-400 shrink-0" aria-hidden="true" />
              Cómo identificar la pieza exacta antes de cotizar
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Envíanos por WhatsApp dos fotos simples: la <strong className="text-white">etiqueta inferior del portátil</strong>{" "}
              (donde se lee el modelo o serie) y una <strong className="text-white">foto del daño en la pantalla o del teclado completo</strong>.
              Con esa información confirmamos disponibilidad y te damos orientación; cuando el modelo
              tiene varias variantes internas, confirmamos el número de parte durante el diagnóstico en
              taller antes de ordenar el repuesto.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <Wrench size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
              <span>
                El valor del repuesto y la instalación se confirman por WhatsApp según el modelo exacto.
              </span>
            </div>
          </div>

          {/* Pricing & Hours */}
          <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <h2 className="text-base font-extrabold text-white">Taller y horarios</h2>
                <p className="text-xs text-slate-300">{SITE_CONFIG.addressShort}</p>
                <p className="text-xs text-slate-300">{SITE_CONFIG.schedule.display}</p>
              </div>
            </div>
          </div>
        </section>

        <ServiceRequestBlock
          id="solicitar-pantalla-teclado"
          defaultDeviceType="Computador / portátil"
          heading="Cotizar cambio de pantalla o teclado por WhatsApp"
          subheading="Indica la marca y modelo de tu portátil Windows; al abrir WhatsApp puedes adjuntar foto de la etiqueta y del daño."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre cambio de pantalla y teclado
          </h2>
          <div className="space-y-4">
            {CAMBIO_PANTALLA_TECLADO_FAQS.map((faq, idx) => (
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
                href="/servicios/mantenimiento-computadores"
                className="text-xs text-indigo-400 hover:text-indigo-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento de computadores <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/domicilio-recogida-videollamada"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Taller y recogida programada <ArrowRight size={12} aria-hidden="true" />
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
                href="/servicios"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Todos los servicios <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
