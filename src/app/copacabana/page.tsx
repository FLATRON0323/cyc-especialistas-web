import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Compass,
  Wrench,
  Laptop,
  Clock,
  Banknote,
  ArrowRight,
  Route,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { COPACABANA_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en Copacabana | C&C Especialistas",
  description:
    "Servicio técnico en Copacabana con recogida programada y coordinación con nuestro taller en Santa Cruz y el corredor norte (Parque Principal, Machado, La Asunción). Taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/copacabana`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en Copacabana | C&C Especialistas",
    description:
      "Atención programada en el corredor norte para impresoras Epson, Canon, HP, Brother y computadores Windows en Copacabana.",
    url: `${SITE_CONFIG.domainUrl}/copacabana`,
  },
};

export default function CopacabanaPage() {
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
          name: "Copacabana",
          item: `${SITE_CONFIG.domainUrl}/copacabana`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras y computadores en Copacabana",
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
        name: "Copacabana, Antioquia",
      },
      description:
        "Servicio técnico en Copacabana con recogida programada en el corredor norte y respaldo de nuestro taller en Santa Cruz (diagnóstico desde $40.000 abonable; domicilio $90.000–$120.000 según caso).",
    },
    buildFaqSchema(COPACABANA_FAQS, `${SITE_CONFIG.domainUrl}/copacabana#faq`),
  ];

  const copacabanaSectors = [
    "Parque Principal",
    "Machado",
    "La Asunción",
    "San Juan",
    "Pedregal",
    "Corredor Autopista Norte",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Copacabana */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Copacabana</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Copacabana y corredor norte • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico en Copacabana con recogida programada
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Coordinamos atención técnica en{" "}
              <strong className="text-white">
                Parque Principal de Copacabana, Machado, La Asunción, San Juan y el corredor de la
                Autopista Norte
              </strong>{" "}
              articulada con nuestro taller en Santa Cruz (zona nororiental de Medellín) y los
              municipios vecinos de Bello y Girardota. Diagnóstico en taller desde{" "}
              <strong className="text-white">$40.000 abonable</strong> y servicio a domicilio{" "}
              <strong className="text-white">$90.000–$120.000</strong> según caso.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito coordinar recogida programada o revisión técnica en Copacabana. Envío foto por este chat si hace falta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Coordinar servicio en Copacabana
              </a>
              <a
                href="#solicitar-copacabana"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Enfoque Copacabana */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Route size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Corredor norte con agenda confirmada</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Articulamos recogidas programadas y visitas en Copacabana junto con Bello y
                Girardota según disponibilidad, o recepción directa en Santa Cruz con cita previa.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Wrench size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Impresoras de colegios, comercios y hogar</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Destape de cabezales Epson y Canon, solución a bloqueo de almohadillas, fallas de
                arrastre de papel y mantenimiento de equipos láser HP y Brother.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Laptop size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Mantenimiento y SSD/RAM en Windows</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Limpieza interna, cambio de pasta térmica, optimización de Windows y actualización
                con disco sólido SSD y memoria RAM para computadores lentos.
              </p>
            </div>
          </div>

          {/* Coordinación en corredor norte */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Compass size={16} aria-hidden="true" /> Conexión práctica con el taller de Santa Cruz
            </div>
            <h2 className="text-xl font-extrabold text-white">
              Opciones disponibles para clientes en Copacabana
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Si te desplazas por la zona norte hacia Medellín, puedes entregar tu equipo
              directamente en nuestro taller de Santa Cruz ({SITE_CONFIG.addressShort}) confirmando
              horario por WhatsApp. Si prefieres no trasladarlo, agendamos recogida programada o
              visita a domicilio según agenda y tipo de falla, siempre con presupuesto claro antes
              de reparar.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {copacabanaSectors.map((sector) => (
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

        {/* Formulario WhatsApp Prefilled Copacabana */}
        <ServiceRequestBlock
          id="solicitar-copacabana"
          defaultMunicipality="Copacabana"
          defaultChannel="Recogida programada"
          heading="Solicitar recogida o servicio en Copacabana por WhatsApp"
          subheading="Indícanos tu sector en Copacabana, el modelo del equipo y la falla para coordinar fecha y modalidad."
          variant="dark"
        />

        {/* Visible FAQ synchronized 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Copacabana
          </h2>
          <div className="space-y-4">
            {COPACABANA_FAQS.map((faq, idx) => (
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
              Corredor norte, servicios y marcas:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/bello"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Bello <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/girardota"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Girardota <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Taller en Medellín (Santa Cruz) <ArrowRight size={12} aria-hidden="true" />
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
