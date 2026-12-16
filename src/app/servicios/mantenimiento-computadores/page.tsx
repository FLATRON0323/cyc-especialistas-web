import type { Metadata } from "next";
import Link from "next/link";
import {
  Monitor,
  Cpu,
  HardDrive,
  Fan,
  Phone,
  Banknote,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import AuthorCredibilityBlock from "@/components/shared/AuthorCredibilityBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { MANTENIMIENTO_COMPUTADORES_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Mantenimiento y reparación de computadores Windows en Medellín | C&C Especialistas",
  description:
    "Mantenimiento preventivo, limpieza térmica, optimización de Windows y actualización con SSD y RAM para computadores y portátiles en Medellín y el Valle de Aburrá.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-computadores`,
  },
  openGraph: {
    title: "Mantenimiento y reparación de computadores Windows en Medellín | C&C Especialistas",
    description:
      "Atendemos portátiles y computadores Windows lentos o con sobrecalentamiento en Santa Cruz, Medellín y el Valle de Aburrá. Diagnóstico en taller desde $40.000 abonable.",
    url: `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-computadores`,
  },
};

export default function MantenimientoComputadoresPage() {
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
          name: "Servicios",
          item: `${SITE_CONFIG.domainUrl}/servicios`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Mantenimiento de computadores",
          item: `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-computadores`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Mantenimiento y reparación de computadores Windows en Medellín y el Valle de Aburrá",
      serviceType: "Mantenimiento preventivo y mejora de rendimiento de computadores Windows",
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
        name: SITE_CONFIG.name,
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        url: SITE_CONFIG.domainUrl,
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Valle de Aburrá, Antioquia",
      },
      description:
        "Mantenimiento preventivo, limpieza interna y térmica, optimización de Windows y actualización con discos SSD y memoria RAM para computadores y portátiles Windows.",
    },
    buildFaqSchema(
      MANTENIMIENTO_COMPUTADORES_FAQS,
      `${SITE_CONFIG.domainUrl}/servicios/mantenimiento-computadores#faq`
    ),
  ];

  const computerServices = [
    {
      title: "Limpieza interna y mantenimiento térmico",
      description:
        "Retiro de polvo en ventiladores, rejillas y disipadores, junto con renovación de pasta térmica según el estado del equipo para reducir temperaturas y ruido.",
      icon: Fan,
    },
    {
      title: "Actualización con disco sólido (SSD)",
      description:
        "Evaluamos compatibilidad SATA o NVMe de tu portátil o PC de escritorio Windows para sustituir discos lentos y mejorar tiempos de arranque y carga.",
      icon: HardDrive,
    },
    {
      title: "Ampliación de memoria RAM",
      description:
        "Revisamos la capacidad y tipo de módulo compatible con tu placa para mejorar el trabajo con múltiples pestañas, documentos y programas cotidianos.",
      icon: Cpu,
    },
    {
      title: "Optimización y reinstalación de Windows",
      description:
        "Depuración de procesos de inicio, instalación de controladores esenciales y puesta a punto del sistema operativo para un funcionamiento estable.",
      icon: Monitor,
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
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/servicios" className="hover:text-white transition">
                Servicios
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Mantenimiento de computadores</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <Monitor size={14} aria-hidden="true" />
              Computadores y portátiles Windows • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Mantenimiento y reparación de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
                computadores Windows
              </span>{" "}
              en Medellín
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Si tu portátil o computador de escritorio Windows está lento, se calienta o tarda en
              encender, realizamos mantenimiento preventivo, limpieza térmica, optimización del sistema
              y actualizaciones con SSD y RAM en los 9 municipios del Valle de Aburrá. Diagnóstico en
              taller (Santa Cruz, Medellín) desde <strong className="text-white">$40.000 COP abonable</strong>{" "}
              o domicilio entre <strong className="text-white">$90.000 y $120.000 COP</strong> según caso;
              solicítalo por WhatsApp al <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito mantenimiento o mejora de rendimiento para mi computador o portátil Windows."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Consultar por WhatsApp
              </a>
              <Link
                href="/cambio-pantalla-teclado-portatil-medellin"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                ¿Pantalla o teclado dañado? Ver servicio
              </Link>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Services Grid */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {computerServices.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-extrabold text-white">{item.title}</h2>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Signs your PC needs maintenance */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white">
              Señales de que tu portátil o PC necesita revisión técnica
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
              {[
                "El equipo tarda varios minutos en iniciar Windows o abrir programas básicos.",
                "El ventilador suena fuerte de forma constante o la base se siente muy caliente.",
                "El sistema se bloquea al trabajar con varias pestañas o documentos.",
                "Lleva más de un año sin limpieza interna ni revisión térmica.",
              ].map((sign, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 pt-2">
              El valor de discos SSD, módulos RAM y procedimientos adicionales se cotiza por WhatsApp
              según la compatibilidad y el modelo exacto de tu equipo, siempre antes de intervenir.
            </p>
          </div>

          {/* Pricing & Hours */}
          <div className="bg-slate-900 border border-indigo-500/30 p-7 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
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

        <ServiceRequestBlock
          id="solicitar-computadores"
          defaultDeviceType="Computador / portátil"
          heading="Solicitar mantenimiento de computador por WhatsApp"
          subheading="Indica la marca, modelo de tu equipo Windows, el síntoma principal y tu municipio para orientarte."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre mantenimiento de computadores Windows
          </h2>
          <div className="space-y-4">
            {MANTENIMIENTO_COMPUTADORES_FAQS.map((faq, idx) => (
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

        <AuthorCredibilityBlock variant="dark" />
        <GoogleReviewBlock variant="dark" />

        {/* Internal Links */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Servicios relacionados:
            </span>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/cambio-pantalla-teclado-portatil-medellin"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Cambio de pantalla y teclado <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/domicilio-recogida-videollamada"
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Domicilio, recogida y videollamada <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Medellín (Santa Cruz) <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/bello"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Bello <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/servicios"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Todos los servicios <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
