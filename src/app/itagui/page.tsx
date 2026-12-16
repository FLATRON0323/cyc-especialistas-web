import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Factory,
  Wrench,
  Laptop,
  Clock,
  Banknote,
  ArrowRight,
  CalendarCheck,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { ITAGUI_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en Itagüí | C&C Especialistas",
  description:
    "Servicio técnico en Itagüí para talleres comerciales, oficinas, bodegas y hogares (Ditaires, Santa María, San Fernando, Centro). Diagnóstico en taller desde $40.000 abonable y domicilio $90.000–$120.000.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/itagui`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en Itagüí | C&C Especialistas",
    description:
      "Atención programada por agenda y equipo para impresoras Epson, Canon, HP, Brother y computadores Windows en Itagüí.",
    url: `${SITE_CONFIG.domainUrl}/itagui`,
  },
};

export default function ItaguiPage() {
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
          name: "Itagüí",
          item: `${SITE_CONFIG.domainUrl}/itagui`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras y computadores en Itagüí",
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
        name: "Itagüí, Antioquia",
      },
      description:
        "Servicio técnico en Itagüí para talleres comerciales, oficinas, bodegas y hogares con visitas o recogida programada según agenda y equipo. Diagnóstico en taller desde $40.000 abonable y domicilio $90.000–$120.000.",
    },
    buildFaqSchema(ITAGUI_FAQS, `${SITE_CONFIG.domainUrl}/itagui#faq`),
  ];

  const itaguiSectors = [
    "Ditaires",
    "Santa María",
    "San Fernando",
    "Centro de Itagüí",
    "Calatrava",
    "San Pío",
    "Simón Bolívar",
    "Viviendas del Sur",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Itagüí */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Itagüí</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Itagüí (talleres, oficinas, bodegas y hogares) • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico en Itagüí para hogares y empresas
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Atendemos talleres comerciales, oficinas administrativas, bodegas y hogares en{" "}
              <strong className="text-white">
                Ditaires, Santa María, San Fernando, Centro de Itagüí, Calatrava y San Pío
              </strong>{" "}
              mediante visitas o recogida programada según agenda y tipo de equipo. Diagnóstico en
              nuestro taller de Santa Cruz desde{" "}
              <strong className="text-white">$40.000 abonable</strong> y servicio a domicilio{" "}
              <strong className="text-white">$90.000–$120.000</strong> según complejidad, equipo y
              ubicación.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico para impresora o computador en Itagüí. Envío foto por este chat si hace falta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Coordinar servicio en Itagüí
              </a>
              <a
                href="#solicitar-itagui"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Enfoque Itagüí */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Factory size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Bodegas y talleres comerciales</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Revisión de impresoras de oficina y equipos administrativos expuestos a polvo o
                uso continuo: rodillos de arrastre, unidades fusoras y limpieza preventiva.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Wrench size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Impresoras Epson, Canon, HP y Brother</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Destape de cabezales, solución a líneas blancas o falta de color, cambio físico de
                almohadillas con reinicio del contador y mantenimiento de equipos láser.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Laptop size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Equipos Windows lentos o recalentados</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Limpieza térmica interna, optimización de Windows y actualización con disco sólido
                SSD y memoria RAM para puestos de trabajo y equipos de hogar en Itagüí.
              </p>
            </div>
          </div>

          {/* Cómo coordinamos por agenda en Itagüí */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
              <CalendarCheck size={16} aria-hidden="true" /> Programación honesta por agenda y equipo
            </div>
            <h2 className="text-xl font-extrabold text-white">
              Visitas a domicilio o recogida programada en Itagüí
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              En lugar de prometer horarios imposibles, revisamos por WhatsApp la marca, el modelo
              y la falla de tu equipo para definir la modalidad más conveniente: visita programada
              en sitio para mantenimiento o revisión inicial, recogida programada hacia nuestro
              taller de Santa Cruz ({SITE_CONFIG.addressShort}) cuando se requiere banco de pruebas,
              o recepción directa en taller.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {itaguiSectors.map((sector) => (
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

        {/* Formulario WhatsApp Prefilled Itagüí */}
        <ServiceRequestBlock
          id="solicitar-itagui"
          defaultMunicipality="Itagüí"
          defaultChannel="Recogida programada"
          heading="Solicitar servicio técnico en Itagüí por WhatsApp"
          subheading="Cuéntanos tu sector en Itagüí, marca y modelo del equipo para coordinar visita o recogida según disponibilidad."
          variant="dark"
        />

        {/* Visible FAQ synchronized 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Itagüí
          </h2>
          <div className="space-y-4">
            {ITAGUI_FAQS.map((faq, idx) => (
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
              Servicios, marcas y municipios vecinos:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/mantenimiento-empresas-valle-aburra"
                className="text-xs text-emerald-300 hover:text-emerald-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento para empresas <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/itagui-sabaneta"
                className="text-xs text-purple-300 hover:text-purple-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Hub Itagüí y Sabaneta <ArrowRight size={12} aria-hidden="true" />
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
