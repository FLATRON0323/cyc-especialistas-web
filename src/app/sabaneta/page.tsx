import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Home,
  Briefcase,
  Truck,
  Clock,
  Banknote,
  ArrowRight,
  Video,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { SABANETA_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en Sabaneta | C&C Especialistas",
  description:
    "Servicio técnico en Sabaneta con recogida programada y domicilio para hogares, unidades residenciales y pymes (Parque de Sabaneta, Aves María, Mayorca, Las Lomitas, La Doctora). Taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/sabaneta`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en Sabaneta | C&C Especialistas",
    description:
      "Atención programada para impresoras Epson, Canon, HP, Brother y computadores Windows en hogares y oficinas de Sabaneta.",
    url: `${SITE_CONFIG.domainUrl}/sabaneta`,
  },
};

export default function SabanetaPage() {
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
          name: "Sabaneta",
          item: `${SITE_CONFIG.domainUrl}/sabaneta`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación de impresoras y computadores en Sabaneta",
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
        name: "Sabaneta, Antioquia",
      },
      description:
        "Servicio técnico en Sabaneta con recogida programada, domicilio ($90.000–$120.000 según caso) y diagnóstico en taller desde $40.000 abonable para impresoras y computadores Windows.",
    },
    buildFaqSchema(SABANETA_FAQS, `${SITE_CONFIG.domainUrl}/sabaneta#faq`),
  ];

  const sabanetaSectors = [
    "Parque de Sabaneta",
    "Aves María",
    "Sector Mayorca",
    "Las Lomitas",
    "La Doctora",
    "Calle Larga",
    "Holanda",
    "San José",
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        {/* Hero Sabaneta */}
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Sabaneta</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <MapPin size={14} aria-hidden="true" />
              Sabaneta (unidades residenciales, trabajo remoto y pymes) • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico en Sabaneta con recogida programada
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Atendemos conjuntos residenciales, trabajo desde casa, consultorios y pequeñas
              oficinas en{" "}
              <strong className="text-white">
                Parque de Sabaneta, Aves María, Mayorca, Las Lomitas, La Doctora y Calle Larga
              </strong>
              . Coordinamos recogida programada hacia nuestro taller en Santa Cruz (diagnóstico
              desde <strong className="text-white">$40.000 abonable</strong>) o visita a domicilio (
              <strong className="text-white">$90.000–$120.000</strong> según complejidad, equipo y
              ubicación), siempre con cita confirmada por WhatsApp.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito coordinar recogida programada o servicio técnico en Sabaneta. Envío foto por este chat si hace falta."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Coordinar servicio en Sabaneta
              </a>
              <a
                href="#solicitar-sabaneta"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Seasonal Notice */}
        <SeasonalNoticeBanner variant="dark" />

        {/* Enfoque Sabaneta */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Home size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Hogares y trabajo remoto</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Recuperación de impresoras Epson EcoTank, Canon MegaTank, HP Smart Tank y Brother
                que dejaron de imprimir color o muestran bloqueo de almohadillas.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Briefcase size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Oficinas y pymes de Sabaneta</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mantenimiento preventivo y correctivo para multifuncionales láser y portátiles
                Windows con limpieza térmica y actualización de disco SSD y memoria RAM.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <Video size={20} aria-hidden="true" />
              </div>
              <h2 className="font-bold text-white text-lg">Orientación previa por WhatsApp</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Si tu falla es de red WiFi, drivers o cola de impresión, evaluamos si aplica
                videollamada antes de agendar recogida o visita a domicilio.
              </p>
            </div>
          </div>

          {/* Cómo funciona la recogida programada en Sabaneta */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Truck size={16} aria-hidden="true" /> Logística clara sin promesas irreales
            </div>
            <h2 className="text-xl font-extrabold text-white">
              Recogida programada en Sabaneta hacia nuestro taller en Santa Cruz
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Cuando tu impresora requiere limpieza profunda de cabezales, cambio físico de
              almohadillas o desarme interno, coordinamos por WhatsApp fecha y franja de recogida
              según disponibilidad (no es un servicio gratuito ni con paso fijo todos los días).
              También puedes traer tu equipo directamente a nuestro taller en{" "}
              {SITE_CONFIG.addressShort}.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {sabanetaSectors.map((sector) => (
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

        {/* Formulario WhatsApp Prefilled Sabaneta */}
        <ServiceRequestBlock
          id="solicitar-sabaneta"
          defaultMunicipality="Sabaneta"
          defaultChannel="Recogida programada"
          heading="Solicitar recogida o servicio en Sabaneta por WhatsApp"
          subheading="Completa los datos de tu equipo y barrio en Sabaneta para confirmar fecha y modalidad por WhatsApp."
          variant="dark"
        />

        {/* Visible FAQ synchronized 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico en Sabaneta
          </h2>
          <div className="space-y-4">
            {SABANETA_FAQS.map((faq, idx) => (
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
              Municipios cercanos, servicios y marcas:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/itagui-sabaneta"
                className="text-xs text-purple-300 hover:text-purple-200 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Hub Itagüí y Sabaneta <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/itagui"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Itagüí <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/envigado"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en Envigado <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/la-estrella"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Servicio en La Estrella <ArrowRight size={12} aria-hidden="true" />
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
