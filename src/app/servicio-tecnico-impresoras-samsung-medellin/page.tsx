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
import { SAMSUNG_BRAND_FAQS, buildFaqSchema } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Servicio técnico Samsung en Medellín y el Valle de Aburrá | C&C Especialistas",
  description:
    "Reparación y mantenimiento de impresoras láser Samsung Xpress, ProXpress, ML y SCX en Medellín y el Valle de Aburrá: rodillo pickup, fusor, unidad de imagen y tóner MLT. Diagnóstico en taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-samsung-medellin`,
  },
  openGraph: {
    title: "Servicio técnico Samsung en Medellín y el Valle de Aburrá | C&C Especialistas",
    description:
      "Taller técnico independiente para impresoras láser Samsung en Santa Cruz (Medellín) y a domicilio ($90.000–$120.000 según caso) en el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-samsung-medellin`,
  },
};

export default function ServicioTecnicoSamsungPage() {
  const pageUrl = `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-samsung-medellin`;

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
        { "@type": "ListItem", position: 3, name: "Servicio técnico Samsung", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Reparación y mantenimiento de impresoras láser Samsung en Medellín y el Valle de Aburrá",
      serviceType: "Servicio técnico independiente de impresoras láser Samsung",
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
        "Diagnóstico, mantenimiento preventivo y reparación de impresoras láser Samsung Xpress, ProXpress, ML y SCX en Santa Cruz, Medellín (diagnóstico desde $40.000 abonable) y a domicilio ($90.000–$120.000 según caso).",
    },
    buildFaqSchema(SAMSUNG_BRAND_FAQS, `${pageUrl}#faq`),
  ];

  const samsungFailures = [
    {
      title: "No jala el papel o atora en bandeja (rodillo pickup y solenoide)",
      description:
        "Una falla clásica en Samsung Xpress y ML/SCX es el desgaste de la goma del rodillo pickup o el solenoide pegado que hace jalar dos hojas seguidas. Revisamos ambos componentes en diagnóstico.",
      href: "/impresora-no-jala-papel",
      cta: "Ver guía cuando no jala papel",
    },
    {
      title: "Manchas repetitivas, sombras o rayas negras en impresión láser",
      description:
        "Verificamos si la marca proviene del tambor de imagen (DRUM/Imaging Unit), del cartucho de tóner MLT o del rodillo de calor/presión en la unidad fusora.",
      href: "/impresora-laser-imprime-manchas-rayas",
      cta: "Ver guía de manchas en láser",
    },
    {
      title: "No reconoce el tóner o error de unidad de imagen",
      description:
        "Revisamos contactos del chip, sensores de presencia de cartucho y compatibilidad del tóner MLT instalado antes de sugerir reemplazo.",
      href: "/suministros/toner-hp-samsung",
      cta: "Ver tóner HP y Samsung",
    },
    {
      title: "Mantenimiento preventivo para oficinas y hogares",
      description:
        "Limpieza de polvillo de tóner, lubricación de engranajes del fusor, revisión térmica y pruebas de impresión para extender la vida útil de tu equipo Samsung.",
      href: "/mantenimiento-empresas-valle-aburra",
      cta: "Ver soporte empresarial",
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
              <span className="text-slate-200 font-semibold">Servicio técnico Samsung</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Printer size={14} aria-hidden="true" />
              Impresoras láser • Taller técnico independiente • {SITE_CONFIG.experienceLabel}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Servicio técnico de impresoras Samsung en Medellín y el Valle de Aburrá
            </h1>

            <div className="bg-slate-900/90 border border-blue-500/30 rounded-2xl p-5">
              <p className="text-slate-200 text-base md:text-lg leading-relaxed">
                Reparamos y hacemos mantenimiento preventivo a impresoras láser{" "}
                <strong className="text-white">Samsung Xpress, ProXpress, ML y SCX</strong> (rodillo
                pickup, solenoide, fusor y unidad de imagen) en los 9 municipios del Valle de Aburrá.{" "}
                <strong className="text-white">Diagnóstico en taller desde $40.000 COP abonable</strong>{" "}
                (Santa Cruz, Medellín) o domicilio{" "}
                <strong className="text-white">$90.000–$120.000 COP</strong> según caso; escríbenos
                por WhatsApp al {SITE_CONFIG.phoneFormatted}.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Info size={18} className="text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-white">Aclaración importante:</strong> C&amp;C Especialistas
                es un taller técnico independiente; no somos centro de servicio autorizado ni
                representante oficial de Samsung.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, necesito servicio técnico o tóner para mi impresora láser Samsung. Indico modelo, falla y municipio:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Consultar modelo Samsung por WhatsApp
              </a>
              <a
                href="#solicitar-samsung"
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
              Series láser Samsung que seguimos atendiendo
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Damos continuidad técnica a equipos <strong className="text-white">Samsung Xpress</strong>{" "}
              (M2020, M2070, M2835, M2885), <strong className="text-white">ProXpress</strong> (M3820,
              M4020, M4070) y líneas <strong className="text-white">ML / SCX</strong>, confirmando
              disponibilidad de repuestos y tóner MLT por WhatsApp antes de agendar.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Samsung Xpress M2020 / M2070", "Samsung ProXpress M3820 / M4020", "Samsung ML y SCX", "Tóner MLT original o genérico"].map((line) => (
                <span key={line} className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3.5 py-1.5 rounded-lg font-semibold">
                  {line}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Fallas frecuentes en impresoras láser Samsung
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {samsungFailures.map((failure) => (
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
                <Package size={15} aria-hidden="true" /> Tóner Samsung
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Cotización de tóner Samsung MLT por referencia
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Verificamos la referencia exacta de tu tóner Samsung (D101, D111, D116, D203 y
                equivalentes) por WhatsApp, declarando siempre si la opción cotizada es original o
                genérica.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link href="/suministros/toner-hp-samsung" className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200 bg-slate-950 border border-amber-500/30 px-3 py-1.5 rounded-lg transition">
                  <span>Tóner HP y Samsung</span><ArrowRight size={12} aria-hidden="true" />
                </Link>
                <Link href="/servicios/venta-suministros" className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200 bg-slate-950 border border-amber-500/30 px-3 py-1.5 rounded-lg transition">
                  <span>Ver suministros</span><ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Link href="/servicio-tecnico-impresoras-hp-medellin" className="shrink-0 inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-3.5 rounded-xl border border-slate-700 text-sm transition">
              <span>También atendemos HP</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-slate-900/90 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
              Qué enviar por WhatsApp para revisar tu Samsung
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-200">
              {["1. Modelo exacto Samsung", "2. Falla o luz roja", "3. Tu municipio", "4. Foto de hoja o tóner"].map((item) => (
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
          id="solicitar-samsung"
          defaultDeviceType="Impresora"
          defaultBrandModel="Samsung "
          heading="Solicitar servicio técnico para impresora Samsung"
          subheading="Indica el modelo exacto de tu impresora láser Samsung, la falla y tu municipio para abrir WhatsApp con el mensaje listo."
          variant="dark"
        />

        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre servicio técnico Samsung
          </h2>
          <div className="space-y-4">
            {SAMSUNG_BRAND_FAQS.map((faq) => (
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
                { label: "Tóner HP y Samsung", href: "/suministros/toner-hp-samsung" },
                { label: "Láser con manchas o rayas", href: "/impresora-laser-imprime-manchas-rayas" },
                { label: "No jala papel", href: "/impresora-no-jala-papel" },
                { label: "Servicio técnico HP", href: "/servicio-tecnico-impresoras-hp-medellin" },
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
