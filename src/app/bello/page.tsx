import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, CheckCircle2, Clock, Wrench, Truck, Banknote, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { BELLO_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Mantenimiento y reparación de impresoras en Bello | C&C Especialistas",
  description:
    "Reparación de impresoras y computadores en Bello (Niquía, Cabañas, Navarra, Parque de Bello) con recogida programada, domicilio ($90.000–$120.000 según caso) y taller en Santa Cruz desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/bello`,
  },
  openGraph: {
    title: "Mantenimiento y reparación de impresoras en Bello | C&C Especialistas",
    description:
      "Atención programada para impresoras Epson, Canon, HP, Brother y computadores en Bello y norte del Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/bello`,
  },
};

export default function BelloPage() {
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
          name: "Bello",
          item: `${SITE_CONFIG.domainUrl}/bello`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Mantenimiento y reparación de impresoras y computadores en Bello",
      serviceType: "Mantenimiento y reparación técnica de impresoras y computadores",
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
        name: SITE_CONFIG.name,
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        url: SITE_CONFIG.domainUrl,
      },
      areaServed: {
        "@type": "City",
        name: "Bello, Antioquia",
      },
      description:
        "Servicio técnico de impresoras y computadores en Bello con recogida programada, domicilio entre $90.000 y $120.000 según caso y diagnóstico en taller desde $40.000 abonable.",
    },
    buildFaqSchema(BELLO_FAQS, `${SITE_CONFIG.domainUrl}/bello#faq`),
  ];

  const belloSectors = [
    "Niquía",
    "Parque de Bello",
    "Cabañas",
    "Navarra",
    "Alcalá",
    "Zamora",
    "Santa Ana",
    "Madera",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Bello */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Bello</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Bello y norte del Valle de Aburrá • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Impresoras y computadores en Bello, con{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
                recogida programada
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Atendemos hogares, consultorios y oficinas en{" "}
              <strong className="text-white">
                Niquía, Parque de Bello, Cabañas, Navarra, Alcalá y Zamora
              </strong>{" "}
              con visita a domicilio (<strong className="text-white">$90.000–$120.000</strong> según
              complejidad, equipo y ubicación), recogida programada o recepción directa en nuestro
              taller de Santa Cruz (<strong className="text-white">diagnóstico desde $40.000 abonable</strong>).
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico o recogida programada en Bello. Envío foto por este chat si hace falta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Coordinar servicio en Bello
              </a>
              <a
                href="#solicitar-bello"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Servicios y Modalidad en Bello */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Wrench size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Destape de cabezales Epson y Canon</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Revisión y limpieza especializada de inyectores cuando tu impresora imprime con
                líneas blancas, falta de color o tinta seca.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Almohadillas y atascos de papel</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cambio físico de esponjas receptoras, reinicio del contador según modelo y
                mantenimiento de rodillos de arrastre.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Truck size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Computadores Windows (SSD y RAM)</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mantenimiento preventivo, limpieza térmica y actualización con disco sólido SSD y
                memoria RAM para equipos lentos en Bello.
              </p>
            </div>
          </div>

          {/* Cómo coordinamos en Bello */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white">
              Cómo funciona la recogida programada y el domicilio en Bello
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Nos escribes por WhatsApp con el modelo de tu impresora o computador, la falla y tu
              barrio en Bello. Te confirmamos disponibilidad de franja para visita a domicilio o
              recogida hacia nuestro taller en Santa Cruz ({SITE_CONFIG.addressShort}), donde
              hacemos el diagnóstico completo y te enviamos presupuesto antes de reparar.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {belloSectors.map((sector) => (
                <span
                  key={sector}
                  className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-medium"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          {/* Tarifas y Horarios */}
          <div className="bg-slate-900 border border-emerald-500/30 p-7 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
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

        {/* Formulario WhatsApp Prefilled Bello */}
        <ServiceRequestBlock
          id="solicitar-bello"
          defaultMunicipality="Bello"
          defaultChannel="Recogida programada"
          heading="Solicitar servicio en Bello por WhatsApp"
          subheading="Completa los datos básicos de tu equipo y barrio en Bello para abrir WhatsApp con el mensaje listo."
          variant="dark"
        />

        {/* Visible FAQ synchronized with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Bello
          </h2>
          <div className="space-y-4">
            {BELLO_FAQS.map((faq, idx) => (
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

        {/* Ethical Google Review Block */}
        <GoogleReviewBlock variant="dark" />

        {/* Internal Links */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Otras zonas y guías técnicas:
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
                href="/domicilio-recogida-videollamada"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Recogida y domicilio <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Taller en Medellín (Santa Cruz) <ArrowRight size={12} aria-hidden="true" />
              </Link>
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
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Impresora sin WiFi <ArrowRight size={12} aria-hidden="true" />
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
                href="/impresora-no-reconoce-cartucho-tinta"
                className="text-xs text-purple-300 hover:text-purple-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                No reconoce cartucho <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/impresora-laser-imprime-manchas-rayas"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Láser con manchas o rayas <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/contacto"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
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
