import Link from "next/link";
import {
  Wrench,
  CheckCircle2,
  Sparkles,
  Phone,
  AlertCircle,
  BookOpen,
  Banknote,
  Clock,
  ShieldAlert,
  ArrowRight,
  Camera,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import AuthorCredibilityBlock from "@/components/shared/AuthorCredibilityBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export interface GuideStep {
  title: string;
  description: string;
  accent?: string;
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface GuideWarningBlock {
  title: string;
  subtitle?: string;
  items: string[];
  ctaHref?: string;
  ctaLabel?: string;
}

export interface GuidePageProps {
  slug: string;
  breadcrumbName?: string;
  badgeText: string;
  h1Title: string;
  h1Highlight?: string;
  directAnswer: string;
  articleHeadline: string;
  articleDescription: string;
  serviceName: string;
  serviceDescription: string;
  whatsappText: string;
  whatsappButtonLabel: string;
  whatsappChecklist?: string[];
  stepsSectionBadge: string;
  stepsSectionTitle: string;
  stepsSectionSubtitle: string;
  steps: GuideStep[];
  warningBlock?: GuideWarningBlock;
  workshopTitle: string;
  workshopItems: string[];
  serviceRequestId?: string;
  serviceRequestHeading?: string;
  serviceRequestSubheading?: string;
  defaultBrandModel?: string;
  defaultIssue?: string;
  defaultChannel?:
    | "Taller (Santa Cruz, Medellín)"
    | "Domicilio"
    | "Recogida programada"
    | "Videollamada"
    | "No sé / necesito orientación";
  faqs: GuideFAQ[];
  internalLinks: { label: string; href: string; colorClass?: string }[];
}

export default function GuidePageTemplate(props: GuidePageProps) {
  const {
    slug,
    breadcrumbName,
    badgeText,
    h1Title,
    h1Highlight,
    directAnswer,
    articleHeadline,
    articleDescription,
    serviceName,
    serviceDescription,
    whatsappText,
    whatsappButtonLabel,
    whatsappChecklist,
    stepsSectionBadge,
    stepsSectionTitle,
    stepsSectionSubtitle,
    steps,
    warningBlock,
    workshopTitle,
    workshopItems,
    serviceRequestId = "solicitar-diagnostico",
    serviceRequestHeading = "Solicitar diagnóstico técnico por WhatsApp",
    serviceRequestSubheading = "Compártenos marca, modelo, falla y tu municipio en el Valle de Aburrá. Al abrir WhatsApp puedes adjuntar foto del error o de la hoja de prueba.",
    defaultBrandModel = "",
    defaultIssue = "",
    defaultChannel,
    faqs,
    internalLinks,
  } = props;

  const pageUrl = `${SITE_CONFIG.domainUrl}${slug}`;
  const crumbLabel = breadcrumbName || articleHeadline;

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
          name: "Reparación de impresoras",
          item: `${SITE_CONFIG.domainUrl}/servicios/reparacion-impresoras`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: crumbLabel,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: articleHeadline,
      description: articleDescription,
      url: pageUrl,
      inLanguage: "es-CO",
      author: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domainUrl,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domainUrl,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.domainUrl}/logo.webp`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: serviceName,
      serviceType: "Mantenimiento y reparación técnica de impresoras",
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
      description: serviceDescription,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  const stepIcons = [Wrench, Sparkles, CheckCircle2];
  const stepColors = [
    "bg-blue-500/10 text-blue-400",
    "bg-cyan-500/10 text-cyan-400",
    "bg-emerald-500/10 text-emerald-400",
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
        <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            <nav
              aria-label="Ruta de navegación"
              className="text-xs text-slate-400 flex flex-wrap items-center gap-2"
            >
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/servicios/reparacion-impresoras" className="hover:text-white transition">
                Reparación de impresoras
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">{crumbLabel}</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <BookOpen size={14} className="text-brand-accent" aria-hidden="true" /> {badgeText}
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {h1Title}
              {h1Highlight ? (
                <>
                  {" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                    {h1Highlight}
                  </span>
                </>
              ) : null}
            </h1>

            {/* Respuesta directa */}
            <div className="bg-slate-900/90 border border-blue-500/30 rounded-2xl p-5 md:p-6 space-y-2.5">
              <p className="text-xs font-black uppercase tracking-wider text-blue-400">
                Orientación Técnica Directa
              </p>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed">{directAnswer}</p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Atendemos en taller (Santa Cruz, Medellín) con{" "}
                <strong className="text-white">diagnóstico desde $40.000 COP abonable</strong> o a
                domicilio (<strong className="text-white">$90.000–$120.000 COP</strong> según caso)
                en los 9 municipios del Valle de Aburrá; solicítalo por WhatsApp al{" "}
                <strong className="text-white">{SITE_CONFIG.phoneFormatted}</strong>.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> {whatsappButtonLabel}
              </a>
              <a
                href={`#${serviceRequestId}`}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Pasos / Causas */}
        <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
          <div className="space-y-2">
            <span className="inline-block text-xs font-black uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              {stepsSectionBadge}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              {stepsSectionTitle}
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {stepsSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, index) => {
              const Icon = stepIcons[index % stepIcons.length];
              const color = step.accent || stepColors[index % stepColors.length];
              return (
                <div
                  key={step.title}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center font-bold`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-white text-lg leading-snug">{step.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>

          {/* Bloque opcional de advertencia o modalidad */}
          {warningBlock ? (
            <div className="bg-amber-500/10 border border-amber-400/30 p-7 rounded-3xl space-y-4">
              <div className="flex items-center gap-3">
                <ShieldAlert size={22} className="text-amber-300 shrink-0" aria-hidden="true" />
                <h2 className="text-xl md:text-2xl font-bold text-white">{warningBlock.title}</h2>
              </div>
              {warningBlock.subtitle ? (
                <p className="text-slate-200 text-sm leading-relaxed">{warningBlock.subtitle}</p>
              ) : null}
              <ul className="space-y-2.5 text-slate-200 text-sm md:text-base leading-relaxed list-disc pl-5">
                {warningBlock.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {warningBlock.ctaHref && warningBlock.ctaLabel ? (
                <div className="pt-2">
                  <Link
                    href={warningBlock.ctaHref}
                    className="inline-flex items-center gap-2 text-xs font-bold text-amber-200 hover:text-white bg-slate-950/70 border border-amber-400/30 px-4 py-2.5 rounded-xl transition"
                  >
                    <span>{warningBlock.ctaLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Cuándo traerla al taller */}
          <div className="bg-slate-900/80 border border-slate-800 p-7 md:p-8 rounded-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AlertCircle size={22} className="text-amber-400 shrink-0" aria-hidden="true" />
              <h2 className="text-xl md:text-2xl font-bold text-white">{workshopTitle}</h2>
            </div>
            <ul className="space-y-2.5 text-slate-300 text-sm md:text-base leading-relaxed list-disc pl-5">
              {workshopItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 pt-2 border-t border-slate-800">
              Taller principal: {SITE_CONFIG.address} · WhatsApp directo: {SITE_CONFIG.phoneFormatted}
            </p>
          </div>

          {/* Qué enviar por WhatsApp */}
          {whatsappChecklist && whatsappChecklist.length > 0 ? (
            <div className="bg-slate-900/90 border border-emerald-500/30 p-7 rounded-3xl space-y-4">
              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
                Qué datos enviar por WhatsApp para agilizar la revisión
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-200">
                {whatsappChecklist.map((item) => (
                  <div
                    key={item}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold flex items-center gap-2"
                  >
                    <CheckCircle2
                      size={14}
                      className="text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Tarifas y Horarios confirmados */}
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
                <h2 className="text-base font-extrabold text-white">Horarios del taller</h2>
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
          id={serviceRequestId}
          defaultDeviceType="Impresora"
          defaultBrandModel={defaultBrandModel}
          defaultIssue={defaultIssue}
          defaultChannel={defaultChannel}
          heading={serviceRequestHeading}
          subheading={serviceRequestSubheading}
          variant="dark"
        />

        {/* Preguntas Frecuentes SSR 1:1 con JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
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

        {/* Interlinking */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Servicios y guías relacionadas:
            </span>
            <div className="flex flex-wrap gap-3">
              {internalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs ${
                    link.colorClass || "text-blue-400 hover:text-blue-300"
                  } font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1`}
                >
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
