import type { Metadata } from "next";
import Link from "next/link";
import {
  Printer,
  AlertTriangle,
  Phone,
  Banknote,
  Clock,
  Camera,
  CheckCircle2,
  ArrowRight,
  Info,
  Package,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import AuthorCredibilityBlock from "@/components/shared/AuthorCredibilityBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { RICOH_BRAND_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Servicio técnico Ricoh en Medellín y el Valle de Aburrá | C&C Especialistas",
  description:
    "Reparación y mantenimiento empresarial de impresoras y multifuncionales Ricoh Aficio MP, SP e IM en Medellín y el Valle de Aburrá: fusor, códigos SC, cilindro OPC y tóner por kilo. Diagnóstico desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-ricoh-medellin`,
  },
  openGraph: {
    title: "Servicio técnico Ricoh en Medellín y el Valle de Aburrá | C&C Especialistas",
    description:
      "Taller técnico independiente para equipos láser Ricoh en Santa Cruz (Medellín) y visitas a domicilio ($90.000–$120.000 según caso) en el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-ricoh-medellin`,
  },
};

export default function ServicioTecnicoRicohPage() {
  const pageUrl = `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-ricoh-medellin`;

  const schemasJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_CONFIG.domainUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Reparación de impresoras",
          item: `${SITE_CONFIG.domainUrl}/servicios/reparacion-impresoras`,
        },
        { "@type": "ListItem", position: 3, name: "Servicio técnico Ricoh", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación y mantenimiento de impresoras Ricoh en Medellín y el Valle de Aburrá",
      serviceType: "Servicio técnico independiente de impresoras y multifuncionales Ricoh",
      url: pageUrl,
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
        "Soporte técnico para impresoras láser y multifuncionales Ricoh en Santa Cruz, Medellín (diagnóstico desde $40.000 abonable) o visita a domicilio en el Valle de Aburrá ($90.000–$120.000 según caso).",
    },
    buildFaqSchema(RICOH_BRAND_FAQS, `${pageUrl}#faq`),
  ];

  const ricohFailures = [
    {
      title: "Códigos SC de fusor o temperatura (SC 541, SC 542 y relacionados)",
      description:
        "Cuando un equipo Ricoh detiene la operación con un código SC de fusión, evaluamos termistores, termostato, lámpara de calor y estado del rodillo fusor antes de restablecer el bloqueo para evitar daños recurrentes.",
      href: "/impresora-laser-imprime-manchas-rayas",
      cta: "Ver guía de fallas láser",
    },
    {
      title: "Copias pálidas, rayas o suciedad en cilindro OPC y revelador",
      description:
        "Revisamos la unidad de imagen (cilindro OPC, cuchilla de limpieza, rodillo de carga y unidad de revelado) y el suministro de tóner para recuperar densidad uniforme en documentos de oficina.",
      href: "/impresora-laser-imprime-manchas-rayas",
      cta: "Ver guía de manchas y rayas",
    },
    {
      title: "Atascos en alimentador ADF, bandeja o unidad dúplex",
      description:
        "Limpiamos y evaluamos rodillos de alimentación, gomas separadoras y sensores de paso en equipos Ricoh de alto tráfico en papelerías, oficinas y despachos.",
      href: "/impresora-no-jala-papel",
      cta: "Ver guía cuando no jala papel",
    },
    {
      title: "Tóner por kilo y mantenimiento preventivo para oficinas",
      description:
        "Cotizamos tóner por kilo y cartuchos compatibles para referencias Ricoh frecuentes y coordinamos mantenimiento preventivo en sitio para reducir paradas operativas.",
      href: "/suministros/toner-por-kilo-ricoh-hp",
      cta: "Ver tóner por kilo Ricoh y HP",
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
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav aria-label="Ruta de navegación" className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-white transition">Inicio</Link>
              <span aria-hidden="true">/</span>
              <Link href="/servicios/reparacion-impresoras" className="hover:text-white transition">Reparación de impresoras</Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">Servicio técnico Ricoh</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Printer size={14} aria-hidden="true" />
              Multifuncionales y láser empresarial • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico de impresoras Ricoh en Medellín y el Valle de Aburrá
            </h1>

            <div className="bg-slate-900/90 border border-blue-500/30 rounded-2xl p-5">
              <p className="text-slate-200 text-base md:text-lg leading-relaxed">
                Atendemos mantenimiento preventivo y reparación de impresoras y multifuncionales{" "}
                <strong className="text-white">Ricoh Aficio MP, SP e IM</strong> (fusor, códigos SC,
                cilindro OPC, ADF y rodillos) en los 9 municipios del Valle de Aburrá.{" "}
                <strong className="text-white">Diagnóstico en taller desde $40.000 COP abonable</strong>{" "}
                (Santa Cruz, Medellín) o visita en sitio{" "}
                <strong className="text-white">$90.000–$120.000 COP</strong> según equipo y
                ubicación; coordina por WhatsApp al {SITE_CONFIG.phoneFormatted}.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Info size={18} className="text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-white">Aclaración importante:</strong> C&amp;C Especialistas
                es un taller técnico independiente; no somos centro de servicio autorizado ni
                representante oficial de Ricoh.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito soporte técnico o tóner para un equipo Ricoh. Indico modelo, código o falla y municipio:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Consultar equipo Ricoh por WhatsApp
              </a>
              <a
                href="#solicitar-ricoh"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud
              </a>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-white">
              Líneas Ricoh que revisamos en taller y en oficina
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Revisamos impresoras de escritorio <strong className="text-white">Ricoh SP</strong> y
              multifuncionales de oficina <strong className="text-white">Aficio MP e IM</strong>{" "}
              frecuentes en pymes, papelerías y áreas administrativas. Para equipos de piso o gran
              peso coordinamos visita técnica programada directamente en tu oficina.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Ricoh SP (láser oficina)", "Ricoh Aficio MP / IM", "Unidades fusoras y cilindro OPC", "Tóner por kilo y cartuchos"].map((line) => (
                <span key={line} className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3.5 py-1.5 rounded-lg font-semibold">
                  {line}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Fallas frecuentes en equipos Ricoh
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ricohFailures.map((failure) => (
                <div key={failure.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-300 flex items-center justify-center">
                      <AlertTriangle size={19} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{failure.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{failure.description}</p>
                  </div>
                  <Link href={failure.href} className="text-xs font-bold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 pt-2">
                    <span>{failure.cta}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Package size={15} aria-hidden="true" /> Suministros Ricoh
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Tóner por kilo y cartuchos Ricoh bajo cotización por referencia
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cotizamos tóner por kilo y cartuchos según tu referencia Ricoh exacta por WhatsApp,
                aclarando siempre si la opción cotizada es original o genérica.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link href="/suministros/toner-por-kilo-ricoh-hp" className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200 bg-slate-950 border border-amber-500/30 px-3 py-1.5 rounded-lg transition">
                  <span>Tóner por kilo Ricoh y HP</span><ArrowRight size={12} aria-hidden="true" />
                </Link>
                <Link href="/servicios/venta-suministros" className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200 bg-slate-950 border border-amber-500/30 px-3 py-1.5 rounded-lg transition">
                  <span>Ver todos los suministros</span><ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Link href="/mantenimiento-empresas-valle-aburra" className="shrink-0 inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-3.5 rounded-xl border border-slate-700 text-sm transition">
              <span>Mantenimiento para empresas</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-slate-900/90 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
              Qué enviar por WhatsApp para evaluar tu Ricoh
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-200">
              {["1. Modelo Ricoh exacto", "2. Código SC o síntoma", "3. Municipio y tipo de equipo", "4. Foto de panel o copia"].map((item) => (
                <div key={item} className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-blue-500/30 p-7 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Banknote className="text-emerald-400 shrink-0 mt-0.5" size={22} aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-base font-extrabold text-white">Tarifas base confirmadas</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{SITE_CONFIG.pricing.workshopDiagnosticDetail}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{SITE_CONFIG.pricing.homeVisitDetail}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="text-brand-accent shrink-0 mt-0.5" size={22} aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-base font-extrabold text-white">Horarios del taller</h2>
                <p className="text-xs text-slate-300">{SITE_CONFIG.schedule.display}</p>
                <p className="text-xs text-amber-300 font-semibold">{SITE_CONFIG.schedule.closedDatesShort}</p>
              </div>
            </div>
          </div>
        </section>

        <ServiceRequestBlock
          id="solicitar-ricoh"
          defaultDeviceType="Impresora"
          defaultBrandModel="Ricoh "
          heading="Solicitar servicio técnico para equipo Ricoh"
          subheading="Comparte el modelo de tu Ricoh, el código SC o falla y tu municipio para coordinar taller o visita en oficina por WhatsApp."
          variant="dark"
        />

        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico Ricoh
          </h2>
          <div className="space-y-4">
            {RICOH_BRAND_FAQS.map((faq) => (
              <div key={faq.question} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
                <h3 className="font-bold text-white text-base sm:text-lg">{faq.question}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <AuthorCredibilityBlock variant="dark" />
        <GoogleReviewBlock variant="dark" />

        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Páginas relacionadas:</span>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Tóner por kilo Ricoh y HP", href: "/suministros/toner-por-kilo-ricoh-hp" },
                { label: "Láser con manchas o rayas", href: "/impresora-laser-imprime-manchas-rayas" },
                { label: "Mantenimiento para empresas", href: "/mantenimiento-empresas-valle-aburra" },
                { label: "Servicio técnico Kyocera", href: "/servicio-tecnico-impresoras-kyocera-medellin" },
                { label: "Servicio técnico Lexmark", href: "/servicio-tecnico-impresoras-lexmark-medellin" },
                { label: "Medellín (Santa Cruz)", href: "/medellin" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1">
                  <span>{link.label}</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
