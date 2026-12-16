import type { Metadata } from "next";
import Link from "next/link";
import {
  UserCheck,
  Wrench,
  MapPin,
  CheckCircle2,
  Phone,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Sobre Camilo y el taller en Santa Cruz, Medellín | C&C Especialistas",
  description:
    "Conoce a Camilo, técnico fundador con 18+ años de experiencia en mantenimiento y reparación de impresoras y computadores en Santa Cruz, Medellín y el Valle de Aburrá.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/nosotros`,
  },
  openGraph: {
    title: "Sobre Camilo y el taller en Santa Cruz, Medellín | C&C Especialistas",
    description:
      "Taller técnico en Santa Cruz, Medellín liderado por Camilo (18+ años de experiencia personal). Diagnóstico transparente y opciones originales o genéricas siempre declaradas.",
    url: `${SITE_CONFIG.domainUrl}/nosotros`,
  },
};

export default function NosotrosPage() {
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
          name: "Nosotros",
          item: `${SITE_CONFIG.domainUrl}/nosotros`,
        },
      ],
    },
  ];

  const workPrinciples = [
    {
      title: "Diagnóstico claro antes de reparar",
      text: "Explicamos qué falla presenta tu impresora o computador y te enviamos presupuesto por WhatsApp antes de ejecutar cualquier trabajo. El diagnóstico en taller inicia desde $40.000 COP y es abonable al costo final si apruebas la reparación.",
    },
    {
      title: "Original vs genérico siempre declarado",
      text: "Al cotizar tintas, tóner o repuestos aclaramos siempre si la opción disponible es original o genérica para que decidas con información honesta según tu equipo y presupuesto.",
    },
    {
      title: "Pruebas verificables antes de entregar",
      text: "Cada impresora o computador que pasa por el taller en Santa Cruz se entrega tras validar su funcionamiento real con hojas de prueba o pruebas de estabilidad del sistema.",
    },
    {
      title: "Trato directo con quien repara tu equipo",
      text: "No pasas por intermediarios anónimos: conversas directamente por WhatsApp con el taller para revisar fotos de errores, etiquetas de modelo y opciones de atención.",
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
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Nosotros</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <UserCheck size={14} aria-hidden="true" />
              Técnico fundador: {SITE_CONFIG.founderName} • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Quién está detrás de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                C&amp;C Especialistas
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Nuestro taller en Santa Cruz, Medellín es liderado por{" "}
              <strong className="text-white">{SITE_CONFIG.founderName}</strong>, técnico fundador con{" "}
              <strong className="text-white">{SITE_CONFIG.experienceLabel}</strong> personal en el
              mantenimiento y reparación de impresoras de tinta continua, equipos láser y computadores
              Windows para hogares, oficinas y pymes del Valle de Aburrá.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola Camilo / C&C Especialistas, quiero consultar sobre un equipo para revisar en el taller."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Hablar por WhatsApp
              </a>
              <Link
                href="/servicios"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Ver servicios del taller
              </Link>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Workshop & Principles */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="bg-slate-900 border border-slate-800 p-7 sm:p-9 rounded-3xl space-y-4">
            <div className="flex items-center gap-2.5 text-blue-400">
              <Wrench size={20} aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">Taller físico en Medellín</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              Sede en Santa Cruz con atención en los 9 municipios del Valle de Aburrá
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Trabajamos desde nuestra sede física en{" "}
              <strong className="text-white">{SITE_CONFIG.address}</strong>, equipada para diagnóstico
              en banco, limpieza de cabezales, cambio físico de almohadillas, revisión de unidades
              fusoras y mantenimiento o actualización SSD/RAM de computadores Windows. Cuando lo
              necesitas, también coordinamos visitas a domicilio ($90.000–$120.000 COP según caso) o
              recogida programada.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <MapPin size={14} className="text-emerald-400" aria-hidden="true" />
                {SITE_CONFIG.addressShort}
              </span>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 font-bold underline"
              >
                Ver ficha en Google Maps <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">
              Nuestra forma de trabajar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workPrinciples.map((principle) => (
                <div
                  key={principle.title}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3"
                >
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>{principle.title}</span>
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{principle.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoogleReviewBlock variant="dark" />

        {/* Internal Links */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Continúa explorando:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/servicios"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicios técnicos <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/contacto"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Contacto y horarios <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Medellín <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/bello"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Bello <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/domicilio-recogida-videollamada"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Modalidades de atención <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
