import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Factory,
  Home,
  Wrench,
  Clock,
  Banknote,
  ArrowRight,
  Compass,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { ITAGUI_SABANETA_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en Itagüí y Sabaneta | C&C Especialistas",
  description:
    "Hub de servicio técnico en el sur del Valle de Aburrá para Itagüí y Sabaneta. Reparación de impresoras Epson, Canon, HP, Brother y computadores Windows. Taller desde $40.000 abonable y domicilio $90.000–$120.000.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/itagui-sabaneta`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en Itagüí y Sabaneta | C&C Especialistas",
    description:
      "Atención programada para hogares, oficinas, bodegas y pymes en Itagüí y Sabaneta con respaldo de nuestro taller en Santa Cruz.",
    url: `${SITE_CONFIG.domainUrl}/itagui-sabaneta`,
  },
};

export default function ItaguiSabanetaPage() {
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
          name: "Itagüí y Sabaneta",
          item: `${SITE_CONFIG.domainUrl}/itagui-sabaneta`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras y computadores en Itagüí y Sabaneta",
      serviceType: "Mantenimiento y reparación técnica de impresoras y computadores",
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
        name: SITE_CONFIG.name,
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        url: SITE_CONFIG.domainUrl,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Itagüí, Antioquia",
        },
        {
          "@type": "City",
          name: "Sabaneta, Antioquia",
        },
      ],
      description:
        "Hub de servicio técnico programado para impresoras de tinta continua y láser y computadores Windows en Itagüí y Sabaneta, con diagnóstico en taller desde $40.000 abonable y domicilio $90.000–$120.000 según caso.",
    },
    buildFaqSchema(ITAGUI_SABANETA_FAQS, `${SITE_CONFIG.domainUrl}/itagui-sabaneta#faq`),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Itagüí y Sabaneta */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Itagüí y Sabaneta</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Corredor Sur del Valle de Aburrá • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico en Itagüí y Sabaneta para hogares y empresas
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Coordinamos mantenimiento preventivo y reparación de impresoras (Epson, Canon, HP,
              Brother y equipos láser) y computadores Windows para el corredor sur entre{" "}
              <strong className="text-white">Itagüí y Sabaneta</strong>, con programación previa
              por WhatsApp según agenda y tipo de equipo. Diagnóstico en taller desde{" "}
              <strong className="text-white">$40.000 abonable</strong> y domicilio{" "}
              <strong className="text-white">$90.000–$120.000</strong> según caso.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito coordinar servicio técnico en Itagüí o Sabaneta. Envío foto por este chat si hace falta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Coordinar en Itagüí o Sabaneta
              </a>
              <a
                href="#solicitar-sur"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Hub selector destacado Itagüí vs Sabaneta */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Elige tu municipio en el corredor sur
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-3xl leading-relaxed">
              Aunque coordinamos agenda conjunta para el sur del Valle de Aburrá, cada municipio
              tiene su propia página con detalles de sectores y modalidades recomendadas:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <Link
                href="/itagui"
                className="group bg-slate-900 border border-blue-500/30 hover:border-blue-400 p-7 rounded-3xl space-y-3 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                  <Factory size={22} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-extrabold text-white group-hover:text-blue-300 transition flex items-center gap-2">
                  Servicio técnico en Itagüí <ArrowRight size={18} aria-hidden="true" />
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Orientado a talleres comerciales, bodegas, oficinas administrativas y hogares en
                  Ditaires, Santa María, San Fernando, Centro de Itagüí y Calatrava.
                </p>
              </Link>

              <Link
                href="/sabaneta"
                className="group bg-slate-900 border border-emerald-500/30 hover:border-emerald-400 p-7 rounded-3xl space-y-3 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Home size={22} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-extrabold text-white group-hover:text-emerald-300 transition flex items-center gap-2">
                  Servicio técnico en Sabaneta <ArrowRight size={18} aria-hidden="true" />
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Enfocado en conjuntos residenciales, trabajo remoto, consultorios y pymes en
                  Parque de Sabaneta, Aves María, Mayorca, Las Lomitas y La Doctora.
                </p>
              </Link>
            </div>
          </div>

          {/* Qué atendemos en el corredor sur */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <Wrench size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Impresoras de tinta continua</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Destape de cabezales, recuperación de color, cambio físico de almohadillas y
                reinicio del contador según modelo en Epson, Canon, HP y Brother.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Factory size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Impresoras láser de oficina</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Revisión de manchas, rayas, atascos de papel, rodillos de arrastre y unidades
                fusoras en equipos láser HP, Brother, Kyocera, Ricoh y Samsung.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Compass size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Computadores Windows</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mantenimiento preventivo, limpieza térmica, optimización de Windows y actualización
                con disco sólido SSD y memoria RAM para equipos de oficina o estudio.
              </p>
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

        {/* Formulario WhatsApp */}
        <ServiceRequestBlock
          id="solicitar-sur"
          defaultMunicipality="Itagüí"
          defaultChannel="Recogida programada"
          heading="Solicitar servicio en Itagüí o Sabaneta por WhatsApp"
          subheading="Selecciona tu municipio en el formulario (Itagüí o Sabaneta) y cuéntanos el modelo y la falla para coordinar según agenda."
          variant="dark"
        />

        {/* Visible FAQ synchronized 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Itagüí y Sabaneta
          </h2>
          <div className="space-y-4">
            {ITAGUI_SABANETA_FAQS.map((faq, idx) => (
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
              Municipios del sur, servicios y marcas:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/itagui"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Itagüí <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/sabaneta"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Sabaneta <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/envigado"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Envigado <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/la-estrella"
                className="text-xs text-amber-300 hover:text-amber-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en La Estrella <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/caldas"
                className="text-xs text-purple-300 hover:text-purple-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Caldas <ArrowRight size={12} aria-hidden="true" />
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
