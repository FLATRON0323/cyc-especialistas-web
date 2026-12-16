import type { Metadata } from "next";
import Link from "next/link";
import {
  Package,
  Phone,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Clock,
  Camera,
  ShieldCheck,
  Droplets,
  Layers,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import {
  SITE_CONFIG,
  VALLE_DE_ABURRA_MUNICIPALITIES,
  buildWhatsAppUrl,
} from "@/config/site";
import { buildFaqSchema } from "@/data/faqs";
import { SupplyItem, getSupplyBySlug } from "@/data/supplies";

export function buildSupplyMetadata(supply: SupplyItem): Metadata {
  const canonicalUrl = `${SITE_CONFIG.domainUrl}/suministros/${supply.slug}`;
  return {
    title: supply.metaTitle,
    description: supply.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: supply.metaTitle,
      description: supply.metaDescription,
      url: canonicalUrl,
    },
  };
}

export function SupplyReferenceVisual({ supply }: { supply: SupplyItem }) {
  return (
    <figure className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xl">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold">
          {supply.category === "tintas" ? (
            <Droplets size={13} aria-hidden="true" />
          ) : (
            <Layers size={13} aria-hidden="true" />
          )}
          {supply.visualBadge}
        </span>
        <span className="text-slate-400 font-semibold">{supply.typeLabel}</span>
      </div>

      <div className="relative rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 p-5 flex items-center justify-center overflow-hidden">
        {supply.visualVariant === "ink-bottles" && (
          <svg
            viewBox="0 0 360 190"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label={`Diagrama ilustrativo de botellas para ${supply.shortName}`}
          >
            <defs>
              <linearGradient id="bgGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e293b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="352" height="182" rx="16" fill="url(#bgGlow)" stroke="#334155" strokeWidth="1.5" />

            {[
              { x: 38, color: "#0f172a", band: "#e2e8f0", label: "BK", stroke: "#64748b" },
              { x: 118, color: "#0891b2", band: "#22d3ee", label: "C", stroke: "#06b6d4" },
              { x: 198, color: "#be185d", band: "#f472b6", label: "M", stroke: "#ec4899" },
              { x: 278, color: "#ca8a04", band: "#facc15", label: "Y", stroke: "#eab308" },
            ].map((bottle) => (
              <g key={bottle.label}>
                {/* Cap */}
                <rect x={bottle.x + 12} y="22" width="22" height="14" rx="4" fill="#334155" stroke={bottle.stroke} strokeWidth="1.2" />
                {/* Neck */}
                <rect x={bottle.x + 8} y="36" width="30" height="9" rx="3" fill="#1e293b" />
                {/* Body */}
                <rect x={bottle.x} y="45" width="46" height="92" rx="10" fill={bottle.color} stroke={bottle.stroke} strokeWidth="1.5" />
                {/* Label band */}
                <rect x={bottle.x + 4} y="64" width="38" height="42" rx="5" fill="#0f172a" fillOpacity="0.85" />
                <rect x={bottle.x + 4} y="64" width="38" height="7" rx="2" fill={bottle.band} />
                <text
                  x={bottle.x + 23}
                  y="94"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="13"
                  fontWeight="800"
                  fontFamily="system-ui, sans-serif"
                >
                  {bottle.label}
                </text>
              </g>
            ))}

            <rect x="28" y="150" width="304" height="24" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
            <text
              x="180"
              y="166"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="12"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
              letterSpacing="1"
            >
              {supply.visualCode}
            </text>
          </svg>
        )}

        {supply.visualVariant === "toner-cartridge" && (
          <svg
            viewBox="0 0 360 190"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label={`Diagrama ilustrativo de cartucho de tóner para ${supply.shortName}`}
          >
            <rect x="4" y="4" width="352" height="182" rx="16" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            {/* Cartridge main body */}
            <rect x="34" y="48" width="292" height="68" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
            {/* Left & right gears/caps */}
            <rect x="24" y="58" width="16" height="48" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
            <rect x="320" y="58" width="16" height="48" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
            {/* Drum strip */}
            <rect x="52" y="96" width="256" height="12" rx="5" fill="#10b981" fillOpacity="0.75" />
            {/* Center badge */}
            <rect x="92" y="60" width="176" height="28" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
            <text
              x="180"
              y="79"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="12"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
              letterSpacing="0.8"
            >
              {supply.visualCode}
            </text>
            {/* Chip indicator */}
            <rect x="278" y="64" width="22" height="18" rx="3" fill="#f59e0b" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="1.2" />
            <line x1="283" y1="70" x2="295" y2="70" stroke="#fbbf24" strokeWidth="1.2" />
            <line x1="283" y1="76" x2="295" y2="76" stroke="#fbbf24" strokeWidth="1.2" />

            <rect x="28" y="138" width="304" height="30" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
            <text
              x="180"
              y="157"
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="11"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              Validar código exacto del cartucho por WhatsApp
            </text>
          </svg>
        )}

        {supply.visualVariant === "toner-bulk" && (
          <svg
            viewBox="0 0 360 190"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label={`Diagrama ilustrativo de tóner por kilo para ${supply.shortName}`}
          >
            <rect x="4" y="4" width="352" height="182" rx="16" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            {/* Bulk 1KG pouch/container */}
            <path
              d="M112 36 L248 36 L262 142 C263 150 256 156 248 156 L112 156 C104 156 97 150 98 142 Z"
              fill="#1e293b"
              stroke="#64748b"
              strokeWidth="1.8"
            />
            {/* Top seal */}
            <rect x="116" y="24" width="128" height="14" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
            {/* Label */}
            <rect x="118" y="60" width="124" height="72" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.3" />
            <text
              x="180"
              y="88"
              textAnchor="middle"
              fill="#38bdf8"
              fontSize="20"
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
            >
              1 KG
            </text>
            <text
              x="180"
              y="108"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="11"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              RICOH / HP
            </text>
            <text
              x="180"
              y="123"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              TÓNER EN POLVO
            </text>
            {/* Side badges */}
            <rect x="22" y="66" width="66" height="36" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
            <text x="55" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
              RICOH
            </text>
            <rect x="272" y="66" width="66" height="36" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
            <text x="305" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
              HP
            </text>
          </svg>
        )}
      </div>

      <figcaption className="flex flex-col gap-1.5 text-xs border-t border-slate-800 pt-3">
        <span className="text-slate-300 font-semibold leading-snug">{supply.visualSubtitle}</span>
        <span className="text-amber-300 font-bold uppercase tracking-wider">
          Imagen ilustrativa de referencia
        </span>
      </figcaption>
    </figure>
  );
}

export default function SupplyPageTemplate({ supply }: { supply: SupplyItem }) {
  const pageUrl = `${SITE_CONFIG.domainUrl}/suministros/${supply.slug}`;
  const siblingSupplies = supply.siblingSlugs
    .map((slug) => getSupplyBySlug(slug))
    .filter((item): item is SupplyItem => Boolean(item));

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
          name: "Suministros",
          item: `${SITE_CONFIG.domainUrl}/servicios/venta-suministros`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: supply.shortName,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: supply.serviceSchemaName,
      serviceType: `Asesoría y cotización de ${supply.shortName}`,
      url: pageUrl,
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
        name: SITE_CONFIG.name,
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        url: SITE_CONFIG.domainUrl,
      },
      areaServed: VALLE_DE_ABURRA_MUNICIPALITIES.map((municipality) => ({
        "@type": "City",
        name: `${municipality}, Antioquia`,
      })),
      description: supply.serviceSchemaDescription,
    },
    buildFaqSchema(supply.faqs, `${pageUrl}#faq`),
  ];

  const internalLinks = [
    {
      label: "Ver todos los suministros",
      href: "/servicios/venta-suministros",
      colorClass: "text-amber-300 hover:text-amber-200",
    },
    supply.brandPageLink,
    ...supply.failureGuideLinks,
    {
      label: "Medellín (Santa Cruz)",
      href: "/medellin",
      colorClass: "text-slate-200 hover:text-white",
    },
    {
      label: "Bello",
      href: "/bello",
      colorClass: "text-emerald-400 hover:text-emerald-300",
    },
    {
      label: "Domicilio, recogida y videollamada",
      href: "/domicilio-recogida-videollamada",
      colorClass: "text-blue-400 hover:text-blue-300",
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
        <section className="py-14 md:py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav
                aria-label="Ruta de navegación"
                className="text-xs text-slate-400 flex flex-wrap items-center gap-2"
              >
                <Link href="/" className="hover:text-white transition">
                  Inicio
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/servicios/venta-suministros" className="hover:text-white transition">
                  Suministros
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-slate-200 font-semibold">{supply.shortName}</span>
              </nav>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                <Package size={14} aria-hidden="true" />
                {supply.presentationHighlight
                  ? supply.presentationHighlight
                  : "Original o genérico siempre declarado"}
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {supply.h1Title}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-emerald-400">
                  {supply.h1Highlight}
                </span>
              </h1>

              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                {supply.heroSummary}
              </p>

              <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 text-sm text-amber-200 font-semibold flex items-start gap-2.5">
                <AlertCircle size={18} className="text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{supply.priceAndAvailability}</span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(supply.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
                >
                  <Phone size={18} aria-hidden="true" />
                  <span>Confirmar por WhatsApp</span>
                </a>
                <a
                  href="#cotizar-referencia"
                  className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-5 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
                >
                  Preparar solicitud
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SupplyReferenceVisual supply={supply} />
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Mandatory Reference Specifications */}
        <section className="max-w-5xl mx-auto px-6 py-14 space-y-10">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <span className="inline-block text-xs font-black uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                Ficha de referencia confirmada
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                Especificaciones y compatibilidad de {supply.shortName}
              </h2>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Tipo</dt>
                <dd className="text-white font-semibold">{supply.typeLabel}</dd>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Referencia exacta
                </dt>
                <dd className="text-white font-semibold">{supply.exactReference}</dd>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Marca del suministro
                </dt>
                <dd className="text-slate-200 font-medium">{supply.supplyBrand}</dd>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Marca del equipo compatible
                </dt>
                <dd className="text-slate-200 font-medium">{supply.compatibleBrand}</dd>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Presentación
                </dt>
                <dd className="text-slate-200 font-medium">{supply.presentation}</dd>
              </div>

              <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-4 space-y-1">
                <dt className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Precio y disponibilidad
                </dt>
                <dd className="text-amber-100 font-semibold">{supply.priceAndAvailability}</dd>
              </div>
            </dl>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0" aria-hidden="true" />
                Modelos compatibles orientativos
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {supply.compatibleModelsNote}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-200">
                {supply.compatibleModelsList.map((model) => (
                  <li
                    key={model}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 font-medium"
                  >
                    {model}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Practical Care & Ordering Tips */}
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Recomendaciones técnicas antes de solicitar esta referencia
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {supply.careTips.map((tip) => (
                <div
                  key={tip.title}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                    <ShieldCheck size={20} aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-white text-base sm:text-lg leading-snug">
                    {tip.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{tip.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* WhatsApp Checklist & Schedule */}
          <div className="bg-slate-900/90 border border-emerald-500/30 p-6 sm:p-7 rounded-3xl space-y-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Camera size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
              Qué enviarnos por WhatsApp para cotizar sin errores
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-200">
              {[
                "1. Referencia o foto del insumo",
                "2. Modelo exacto de impresora",
                "3. Original o genérica y color",
                "4. Tu municipio en Valle de Aburrá",
              ].map((step) => (
                <div
                  key={step}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold flex items-center gap-2"
                >
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 flex flex-wrap items-center gap-2 pt-1">
              <Clock size={14} className="text-brand-accent shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.schedule.display}</span>
              <span className="text-amber-300 font-semibold">
                · {SITE_CONFIG.schedule.closedDatesShort}
              </span>
            </p>
          </div>
        </section>

        {/* Prefilled ServiceRequestBlock */}
        <ServiceRequestBlock
          id="cotizar-referencia"
          defaultDeviceType="Suministro"
          defaultBrandModel={supply.exactReference}
          defaultIssue={
            supply.visualVariant === "toner-bulk"
              ? "Confirmar precio, compatibilidad por serie y disponibilidad de tóner por kilo."
              : "Confirmar precio y disponibilidad según color y presentación (original o genérica)."
          }
          heading={`Cotizar ${supply.shortName} por WhatsApp`}
          subheading="Completa tu modelo de impresora, color o presentación y municipio para abrir WhatsApp con el mensaje listo. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación."
          variant="dark"
        />

        {/* Visible SSR FAQs 1:1 with FAQPage JSON-LD */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre {supply.shortName}
          </h2>
          <div className="space-y-4">
            {supply.faqs.map((faq) => (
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

        <GoogleReviewBlock variant="dark" />

        {/* Sibling Supplies + Internal Links */}
        <section className="max-w-5xl mx-auto px-6 py-12 space-y-8">
          {siblingSupplies.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-white">
                Otras referencias de suministros relacionadas
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siblingSupplies.map((sibling) => (
                  <Link
                    key={sibling.slug}
                    href={`/suministros/${sibling.slug}`}
                    className="group bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 flex items-center justify-between gap-4 transition"
                  >
                    <div className="space-y-1">
                      <span className="text-xs text-amber-300 font-bold uppercase tracking-wider">
                        {sibling.typeLabel}
                      </span>
                      <h3 className="text-base font-extrabold text-white group-hover:text-amber-200 transition">
                        {sibling.shortName}
                      </h3>
                      <p className="text-xs text-slate-400">{sibling.compatibleBrand}</p>
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-slate-400 group-hover:text-amber-300 shrink-0 transition"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800 pt-8">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Servicios, marcas y guías relacionadas:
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
