import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Building2,
  Stethoscope,
  Laptop,
  Clock,
  Banknote,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { ENVIGADO_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en Envigado | C&C Especialistas",
  description:
    "Servicio técnico preventivo y correctivo para hogares, oficinas, consultorios y pymes en Envigado (Zúñiga, Jardines, Otraparte, El Dorado, Alcalá). Diagnóstico en taller desde $40.000 abonable y domicilio $90.000–$120.000.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/envigado`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en Envigado | C&C Especialistas",
    description:
      "Atención programada para impresoras Epson, Canon, HP, Brother y computadores Windows en oficinas, consultorios y hogares de Envigado.",
    url: `${SITE_CONFIG.domainUrl}/envigado`,
  },
};

export default function EnvigadoPage() {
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
          name: "Envigado",
          item: `${SITE_CONFIG.domainUrl}/envigado`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras y computadores en Envigado",
      serviceType: "Mantenimiento preventivo y correctivo de impresoras y computadores",
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
        name: SITE_CONFIG.name,
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        url: SITE_CONFIG.domainUrl,
      },
      areaServed: {
        "@type": "City",
        name: "Envigado, Antioquia",
      },
      description:
        "Servicio técnico para hogares, oficinas, consultorios y pymes en Envigado. Diagnóstico en taller desde $40.000 abonable y domicilio entre $90.000 y $120.000 según caso.",
    },
    buildFaqSchema(ENVIGADO_FAQS, `${SITE_CONFIG.domainUrl}/envigado#faq`),
  ];

  const envigadoSectors = [
    "Zúñiga",
    "Jardines",
    "Otraparte",
    "El Dorado",
    "Alcalá",
    "Parque de Envigado",
    "La Magnolia",
    "San Marcos",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Envigado */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Envigado</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Envigado (hogares, consultorios, oficinas y pymes) • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico para hogares y empresas en Envigado
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Apoyamos oficinas, consultorios médicos, pymes y usuarios de hogar en{" "}
              <strong className="text-white">
                Zúñiga, Jardines, Otraparte, El Dorado, Alcalá y Parque de Envigado
              </strong>{" "}
              con mantenimiento preventivo y reparación correctiva de impresoras (tinta continua y
              láser) y computadores Windows. Visita a domicilio{" "}
              <strong className="text-white">$90.000–$120.000</strong> según complejidad, equipo y
              ubicación, recogida programada o diagnóstico en nuestro taller de Santa Cruz desde{" "}
              <strong className="text-white">$40.000 abonable</strong>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico para impresora o computador en Envigado. Envío foto por este chat si hace falta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Solicitar atención en Envigado
              </a>
              <a
                href="#solicitar-envigado"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Enfoque Envigado */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Stethoscope size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Consultorios y oficinas en Envigado</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mantenimiento preventivo y correctivo para impresoras láser HP, Brother, Kyocera, Ricoh, Samsung y Lexmark o
                multifuncionales de tinta continua que operan a diario en consultorios y despachos.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Building2 size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Mantenimiento preventivo para pymes</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Programación de revisiones periódicas por agenda para limpieza de rodillos,
                verificación de fusores, cabezales y cotización transparente de tintas y tóner.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Laptop size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Hogares y equipos Windows</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Limpieza interna y térmica, optimización de Windows, cambio de pantalla o teclado
                en portátiles y actualización a disco sólido SSD y memoria RAM.
              </p>
            </div>
          </div>

          {/* Cómo trabajamos en Envigado */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white">
              Atención preventiva y correctiva según tu necesidad en Envigado
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              En Envigado combinamos tres opciones según la falla: visita técnica programada en tu
              oficina, consultorio u hogar; recogida programada hacia nuestro taller en Santa Cruz (
              {SITE_CONFIG.addressShort}) para reparaciones que exigen banco de pruebas (lavado
              profundo de cabezales, cambio físico de almohadillas o intervención de fusor); o
              recepción directa en taller con presupuesto claro antes de reparar.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-200">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Diagnóstico claro y cotización aprobada por WhatsApp antes de intervenir.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Suministros (tintas y tóner) indicando siempre si son originales o genéricos.</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {envigadoSectors.map((sector) => (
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

        {/* Formulario WhatsApp Prefilled Envigado */}
        <ServiceRequestBlock
          id="solicitar-envigado"
          defaultMunicipality="Envigado"
          defaultChannel="Domicilio"
          heading="Solicitar servicio técnico en Envigado por WhatsApp"
          subheading="Indica tu sector en Envigado, marca y modelo del equipo para coordinar domicilio, recogida programada o diagnóstico en taller."
          variant="dark"
        />

        {/* Visible FAQ synchronized 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Envigado
          </h2>
          <div className="space-y-4">
            {ENVIGADO_FAQS.map((faq, idx) => (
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
              Servicios, marcas y zonas cercanas:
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
                href="/servicios/venta-suministros"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Tintas y tóner <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/mantenimiento-empresas-valle-aburra"
                className="text-xs text-emerald-300 hover:text-emerald-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento para empresas <ArrowRight size={12} aria-hidden="true" />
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
                href="/sabaneta"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Sabaneta <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/itagui"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Itagüí <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Taller en Medellín (Santa Cruz) <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
