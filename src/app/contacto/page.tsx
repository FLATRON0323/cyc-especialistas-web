import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Banknote,
  ExternalLink,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, VALLE_DE_ABURRA_MUNICIPALITIES, buildWhatsAppUrl } from "@/config/site";
import { CONTACTO_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Contacto, dirección y horarios del taller en Medellín | C&C Especialistas",
  description:
    "Dirección del taller en Santa Cruz, Medellín (Cl. 102 #49C-53 Int. 301), WhatsApp +57 305 456 8996, correo mantenimientoimpresorass@gmail.com, horarios y tarifas base confirmadas.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/contacto`,
  },
  openGraph: {
    title: "Contacto, dirección y horarios del taller en Medellín | C&C Especialistas",
    description:
      "Ubica nuestro taller en Santa Cruz (Medellín) o coordina visita a domicilio o recogida programada en los 9 municipios del Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/contacto`,
  },
};

export default function ContactoPage() {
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
          name: "Contacto",
          item: `${SITE_CONFIG.domainUrl}/contacto`,
        },
      ],
    },
    buildFaqSchema(CONTACTO_FAQS, `${SITE_CONFIG.domainUrl}/contacto#faq`),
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
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Contacto</span>
            </nav>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Contacto, taller en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Santa Cruz (Medellín)
              </span>{" "}
              y horarios
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Escríbenos por WhatsApp al <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>{" "}
              para agendar recepción en nuestro taller en{" "}
              <strong className="text-white">{SITE_CONFIG.addressShort}</strong> o coordinar visita a
              domicilio o recogida programada en cualquiera de los 9 municipios del Valle de Aburrá.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, quiero agendar recepción en taller o servicio técnico."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <MessageCircle size={18} aria-hidden="true" /> Escribir por WhatsApp
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition inline-flex items-center gap-2 text-sm sm:text-base"
              >
                Ver ubicación en Google Maps <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Verified NAP, Hours & Base Prices */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <MapPin size={22} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-extrabold text-white">Dirección del taller</h2>
              <p className="text-slate-300 text-sm leading-relaxed">{SITE_CONFIG.address}</p>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 underline"
              >
                Abrir en Google Maps <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Phone size={22} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-extrabold text-white">WhatsApp y correo</h2>
              <p className="text-sm">
                <a
                  href={buildWhatsAppUrl("Hola C&C Especialistas, necesito información sobre servicio técnico.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-extrabold text-white hover:text-emerald-400 transition"
                >
                  {SITE_CONFIG.phoneFormatted}
                </a>
              </p>
              <p className="text-xs text-slate-300 flex items-center gap-2 break-all">
                <Mail size={14} className="text-slate-400 shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition">
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-300 flex items-center justify-center">
                <Clock size={22} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-extrabold text-white">Horarios de atención</h2>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li>
                  <strong className="text-white">Lunes a viernes:</strong> {SITE_CONFIG.schedule.weekdays}
                </li>
                <li>
                  <strong className="text-white">Sábados:</strong> {SITE_CONFIG.schedule.saturdays}
                </li>
                <li>
                  <strong className="text-white">Domingos:</strong> {SITE_CONFIG.schedule.sundays}
                </li>
              </ul>
              <p className="text-xs text-amber-300 font-semibold pt-1">
                {SITE_CONFIG.schedule.closedDatesShort}
              </p>
            </div>
          </div>

          {/* Base Prices + Coverage */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-blue-500/30 p-7 rounded-3xl space-y-3">
              <div className="flex items-center gap-2">
                <Banknote className="text-emerald-400 shrink-0" size={22} aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-white">Tarifas base confirmadas</h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {SITE_CONFIG.pricing.workshopDiagnosticDetail}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {SITE_CONFIG.pricing.homeVisitDetail}
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-3">
              <h2 className="text-lg font-extrabold text-white">
                Cobertura en el Valle de Aburrá (9 municipios)
              </h2>
              <div className="flex flex-wrap gap-2">
                {VALLE_DE_ABURRA_MUNICIPALITIES.map((mun) => (
                  <span
                    key={mun}
                    className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-medium"
                  >
                    {mun}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ServiceRequestBlock
          id="formulario-contacto"
          heading="Enviar solicitud directa por WhatsApp"
          subheading="Prepara tu mensaje con equipo, marca/modelo, falla, municipio y canal preferido para recibir respuesta más rápido."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre contacto y horarios
          </h2>
          <div className="space-y-4">
            {CONTACTO_FAQS.map((faq, idx) => (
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

        <GoogleReviewBlock variant="dark" />

        {/* Internal Links */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Explora nuestros servicios:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/servicios"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Ver todos los servicios <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/domicilio-recogida-videollamada"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Taller, domicilio y recogida <ArrowRight size={12} aria-hidden="true" />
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
                href="/nosotros"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Nosotros <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
