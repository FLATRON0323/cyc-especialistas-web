import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, CheckCircle2, Clock, Wrench, Monitor, Banknote, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { MEDELLIN_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en Medellín | C&C Especialistas",
  description:
    "Taller técnico en Santa Cruz (Medellín) con 18+ años de experiencia. Diagnóstico en taller desde $40.000 abonable y domicilio en Medellín entre $90.000 y $120.000 según caso. WhatsApp +57 305 456 8996.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/medellin`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en Medellín | C&C Especialistas",
    description:
      "Taller en Santa Cruz y visitas o recogida programada en El Poblado, Laureles, Belén, Centro, Robledo, Castilla y todo Medellín.",
    url: `${SITE_CONFIG.domainUrl}/medellin`,
  },
};

export default function MedellinPage() {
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
          name: "Medellín",
          item: `${SITE_CONFIG.domainUrl}/medellin`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras y computadores en Medellín",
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
        name: "Medellín, Antioquia",
      },
      description:
        "Servicio técnico en taller en Santa Cruz (Medellín) desde $40.000 abonable y visitas a domicilio entre $90.000 y $120.000 según complejidad, equipo y ubicación.",
    },
    buildFaqSchema(MEDELLIN_FAQS, `${SITE_CONFIG.domainUrl}/medellin#faq`),
  ];

  const medellinSectors = [
    "Santa Cruz (Taller)",
    "El Poblado",
    "Laureles - Estadio",
    "Belén",
    "La Candelaria (Centro)",
    "Robledo",
    "Castilla",
    "Aranjuez",
    "Buenos Aires",
    "Guayabal",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Medellín */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Medellín</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Sede física en Santa Cruz • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico en Medellín desde{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Santa Cruz
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Nuestro taller principal está en <strong className="text-white">{SITE_CONFIG.address}</strong>.
              Atendemos reparación y mantenimiento de impresoras (Epson, Canon, HP, Brother, Kyocera,
              Ricoh, Samsung y Lexmark) y computadores Windows para hogares, oficinas y empresas en Medellín,
              con <strong className="text-white">diagnóstico en taller desde $40.000 (abonable al costo final)</strong>{" "}
              y <strong className="text-white">domicilio entre $90.000 y $120.000</strong> según complejidad,
              equipo y ubicación.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico en Medellín. Envío foto por este chat si hace falta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Solicitar servicio en Medellín
              </a>
              <a
                href="#solicitar-medellin"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar mensaje por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Hub Local Santa Cruz vs Domicilio */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Wrench size={22} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Atención presencial en taller (Santa Cruz)
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Ideal cuando tu impresora o portátil requiere banco de pruebas, limpieza profunda de
                cabezales, cambio físico de almohadillas, revisión de fusor o actualización con SSD y
                RAM. Antes de intervenir te confirmamos el presupuesto por WhatsApp.
              </p>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Dirección: {SITE_CONFIG.addressShort}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Diagnóstico en taller desde $40.000 COP (abonable si apruebas la reparación)</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Monitor size={22} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Domicilio y recogida programada en Medellín
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Coordinamos visitas técnicas o recogida programada según disponibilidad para oficinas,
                consultorios y hogares en los principales sectores de Medellín. Si el equipo requiere
                herramientas de taller, acordamos el traslado y la devolución.
              </p>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Domicilio entre $90.000 y $120.000 COP según complejidad, equipo y ubicación</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Opciones originales o genéricas siempre aclaradas al cotizar suministros</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Sectores de Medellín */}
          <div className="bg-slate-900/70 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white">
              Sectores de Medellín que atendemos con programación
            </h2>
            <div className="flex flex-wrap gap-2">
              {medellinSectors.map((sector) => (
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
                <h2 className="text-base font-extrabold text-white">Horarios en Medellín</h2>
                <p className="text-xs text-slate-300">{SITE_CONFIG.schedule.display}</p>
                <p className="text-xs text-amber-300 font-semibold">
                  {SITE_CONFIG.schedule.closedDatesShort}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Formulario WhatsApp Prefilled Medellín */}
        <ServiceRequestBlock
          id="solicitar-medellin"
          defaultMunicipality="Medellín"
          heading="Solicitar servicio técnico en Medellín por WhatsApp"
          subheading="Indica tu equipo, falla y barrio en Medellín para abrir WhatsApp con el mensaje listo."
          variant="dark"
        />

        {/* Visible FAQ synchronized with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Medellín
          </h2>
          <div className="space-y-4">
            {MEDELLIN_FAQS.map((faq, idx) => (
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
              Otras páginas y guías técnicas:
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
                Domicilio, recogida y videollamada <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/bello"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Bello <ArrowRight size={12} aria-hidden="true" />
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
