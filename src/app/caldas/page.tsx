import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Layers,
  Wrench,
  Laptop,
  Clock,
  Banknote,
  ArrowRight,
  CalendarClock,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { CALDAS_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en Caldas, Antioquia | C&C",
  description:
    "Servicio técnico en Caldas, Antioquia con recogida programada y recepción en taller de Santa Cruz desde $40.000 abonable. Recomendación de agrupar equipos o agendar con antelación.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/caldas`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en Caldas, Antioquia | C&C",
    description:
      "Atención programada para impresoras Epson, Canon, HP, Brother y computadores Windows en Caldas y extremo sur del Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/caldas`,
  },
};

export default function CaldasPage() {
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
          name: "Caldas",
          item: `${SITE_CONFIG.domainUrl}/caldas`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras y computadores en Caldas, Antioquia",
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
        name: "Caldas, Antioquia",
      },
      description:
        "Servicio técnico en Caldas, Antioquia con recogida programada con antelación o entrega en taller de Santa Cruz (desde $40.000 abonable) y domicilio $90.000–$120.000 según caso.",
    },
    buildFaqSchema(CALDAS_FAQS, `${SITE_CONFIG.domainUrl}/caldas#faq`),
  ];

  const caldasSectors = [
    "Parque Principal de Caldas",
    "La Tablaza",
    "La Valeria",
    "Andalucía",
    "La Raya",
    "Corredor Sur",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Caldas */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Caldas</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Caldas, Antioquia (extremo sur del Valle de Aburrá) • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico en Caldas con recogida programada
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Caldas es el municipio más al sur del Valle de Aburrá. Para que el traslado y los
              tiempos te resulten prácticos, te recomendamos{" "}
              <strong className="text-white">
                agendar recogida con anticipación, agrupar equipos si tienes más de uno
              </strong>{" "}
              (impresora y computador) o coordinar entrega directa en nuestro taller de Santa Cruz
              (diagnóstico desde <strong className="text-white">$40.000 abonable</strong>; domicilio{" "}
              <strong className="text-white">$90.000–$120.000</strong> según complejidad, equipo y
              ubicación).
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, estoy en Caldas (Antioquia) y quiero coordinar recogida programada o revisión técnica con anticipación."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Agendar desde Caldas por WhatsApp
              </a>
              <a
                href="#solicitar-caldas"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Enfoque Caldas */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <Layers size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Agrupa tus equipos en una coordinación</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Si en tu oficina, comercio o casa en Caldas tienes una impresora y un computador
                Windows por revisar, coordinarlos en la misma fecha optimiza la logística.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Wrench size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Cabezales, almohadillas y láser</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Limpieza de inyectores Epson y Canon, cambio físico de almohadillas con reinicio del
                contador según modelo, atascos de papel y mantenimiento de impresoras láser.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <Laptop size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Computadores Windows con SSD y RAM</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mantenimiento térmico preventivo, optimización de Windows y ampliación con disco
                sólido SSD y memoria RAM confirmando compatibilidad por WhatsApp antes de mover el
                equipo.
              </p>
            </div>
          </div>

          {/* Recomendación honesta para Caldas */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <CalendarClock size={16} aria-hidden="true" /> Expectativas claras para el extremo sur
            </div>
            <h2 className="text-xl font-extrabold text-white">
              Planificación anticipada para Caldas y La Tablaza
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              No manejamos desplazamientos improvisados ni recogida gratuita hacia Caldas. Escríbenos
              con tiempo por WhatsApp con el modelo exacto y una foto de la falla para confirmar si
              conviene recogida programada, visita a domicilio o entrega directa en nuestro taller
              de Santa Cruz ({SITE_CONFIG.addressShort}).
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {caldasSectors.map((sector) => (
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

        {/* Formulario WhatsApp Prefilled Caldas */}
        <ServiceRequestBlock
          id="solicitar-caldas"
          defaultMunicipality="Caldas"
          defaultChannel="Recogida programada"
          heading="Solicitar recogida programada en Caldas por WhatsApp"
          subheading="Cuéntanos tu sector en Caldas y los equipos que deseas revisar para coordinar fecha con antelación."
          variant="dark"
        />

        {/* Visible FAQ synchronized 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Caldas
          </h2>
          <div className="space-y-4">
            {CALDAS_FAQS.map((faq, idx) => (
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

        {/* Google Review Block */}
        <GoogleReviewBlock variant="dark" />

        {/* Internal Links */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Municipios vecinos, servicios y marcas:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/la-estrella"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en La Estrella <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/sabaneta"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Sabaneta <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/itagui-sabaneta"
                className="text-xs text-purple-300 hover:text-purple-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Hub Itagüí y Sabaneta <ArrowRight size={12} aria-hidden="true" />
              </Link>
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
                href="/servicios/venta-suministros"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Tintas y tóner <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/domicilio-recogida-videollamada"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Domicilio, recogida y videollamada <ArrowRight size={12} aria-hidden="true" />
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
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
