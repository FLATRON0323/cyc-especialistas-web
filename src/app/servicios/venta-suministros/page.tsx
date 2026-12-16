import type { Metadata } from "next";
import Link from "next/link";
import {
  Package,
  Droplets,
  Layers,
  CheckCircle2,
  Phone,
  Camera,
  ArrowRight,
  Clock,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import ServiceRequestBlock from "@/components/shared/ServiceRequestBlock";
import AuthorCredibilityBlock from "@/components/shared/AuthorCredibilityBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { VENTA_SUMINISTROS_FAQS, buildFaqSchema } from "@/data/faqs";
import { getInkSupplies, getTonerSupplies, PRICE_AVAILABILITY_NOTICE } from "@/data/supplies";

export const metadata: Metadata = {
  title: "Tintas y tóner por referencia en Medellín | C&C Especialistas",
  description:
    "Cotización de tintas (Epson, Canon, Brother, HP) y tóner (Ricoh, Lexmark, Samsung, HP, Canon) por marca, modelo y referencia en Medellín y el Valle de Aburrá. Siempre aclaramos original o genérico.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/servicios/venta-suministros`,
  },
  openGraph: {
    title: "Tintas y tóner por referencia en Medellín | C&C Especialistas",
    description:
      "Confirmar disponibilidad y precio por WhatsApp según referencia y modelo. Opciones originales y genéricas siempre declaradas.",
    url: `${SITE_CONFIG.domainUrl}/servicios/venta-suministros`,
  },
};

export default function VentaSuministrosPage() {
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
          name: "Venta de suministros",
          item: `${SITE_CONFIG.domainUrl}/servicios/venta-suministros`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Asesoría y cotización de tintas y tóner por referencia en Medellín",
      serviceType: "Cotización y suministro de tintas y tóner por marca y modelo",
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
        "Cotización de tintas originales y genéricas para Epson, Canon, Brother y HP, y tóner para Ricoh, Lexmark, Samsung, HP y Canon. Confirmar disponibilidad y precio por WhatsApp según referencia y modelo.",
    },
    buildFaqSchema(
      VENTA_SUMINISTROS_FAQS,
      `${SITE_CONFIG.domainUrl}/servicios/venta-suministros#faq`
    ),
  ];

  const inkBrands = ["Epson", "Canon", "Brother", "HP"];
  const tonerBrands = ["Ricoh", "Lexmark", "Samsung", "HP", "Canon"];
  const inkSupplies = getInkSupplies();
  const tonerSupplies = getTonerSupplies();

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
              <span className="text-slate-200 font-semibold">Venta de suministros</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Package size={14} aria-hidden="true" />
              Original o genérico siempre declarado
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Tintas y tóner por{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-emerald-400">
                marca, modelo y referencia
              </span>{" "}
              en Medellín
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
              Te ayudamos a ubicar el suministro compatible con tu impresora de tanque continuo o láser
              en Medellín y el Valle de Aburrá, declarando siempre con total claridad si la opción
              cotizada es <strong className="text-white">original o genérica</strong>.{" "}
              <strong className="text-white">
                Confirmar disponibilidad y precio por WhatsApp según referencia y modelo.
              </strong>
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hola C&C Especialistas, quiero confirmar disponibilidad y precio de tinta o tóner. Marca, modelo y referencia:"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/30 inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <Phone size={18} aria-hidden="true" /> Confirmar disponibilidad por WhatsApp
              </a>
              <a
                href="#solicitar-suministros"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl border border-slate-700 transition text-sm sm:text-base"
              >
                Preparar solicitud de referencia
              </a>
            </div>
          </div>
        </section>

        <SeasonalNoticeBanner variant="dark" />

        {/* Confirmed Supplies Catalog by Reference */}
        <section className="max-w-5xl mx-auto px-6 pt-16 pb-6 space-y-12">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                <Droplets size={13} aria-hidden="true" />
                Tintas por referencia confirmada
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                Tintas por referencia (Epson, HP y Canon)
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Selecciona tu referencia para ver compatibilidad orientativa, presentación (original o
                genérica) y cotizar directamente por WhatsApp.{" "}
                <strong className="text-amber-300">{PRICE_AVAILABILITY_NOTICE}</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {inkSupplies.map((supply) => (
                <Link
                  key={supply.slug}
                  href={`/suministros/${supply.slug}`}
                  className="group bg-slate-900 border border-slate-800 hover:border-amber-500/40 p-6 rounded-2xl flex flex-col justify-between gap-4 transition"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-lg">
                        {supply.visualCode}
                      </span>
                      <span className="text-slate-400 font-semibold">{supply.typeLabel}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-white group-hover:text-amber-200 transition">
                      {supply.shortName}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {supply.presentationHighlight
                        ? `Presentación: ${supply.presentationHighlight}.`
                        : supply.compatibleBrand}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-amber-300 group-hover:text-amber-200">
                    <span>Ver referencia y cotizar</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                <Layers size={13} aria-hidden="true" />
                Tóner por referencia y por kilo
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                Tóner (Samsung, HP y tóner por kilo Ricoh/HP)
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Referencias de tóner para impresoras láser de hogar, oficina y papelería con
                verificación exacta por modelo.{" "}
                <strong className="text-amber-300">{PRICE_AVAILABILITY_NOTICE}</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {tonerSupplies.map((supply) => (
                <Link
                  key={supply.slug}
                  href={`/suministros/${supply.slug}`}
                  className="group bg-slate-900 border border-slate-800 hover:border-emerald-500/40 p-6 rounded-2xl flex flex-col justify-between gap-4 transition"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                        {supply.visualCode}
                      </span>
                      <span className="text-slate-400 font-semibold">{supply.typeLabel}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-white group-hover:text-emerald-200 transition">
                      {supply.shortName}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{supply.compatibleBrand}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-400 group-hover:text-emerald-300">
                    <span>Ver referencia y cotizar</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Supplies Categories */}
        <section className="max-w-5xl mx-auto px-6 py-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Inks */}
            <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-5">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Droplets size={22} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Tintas para impresoras de tanque continuo
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cotizamos botellas y tintas compatibles para impresoras de tinta continua según la
                referencia exacta de tu equipo, explicando la diferencia entre opción original y
                genérica para proteger el cabezal.
              </p>
              <div className="flex flex-wrap gap-2">
                {inkBrands.map((brand) => (
                  <span
                    key={brand}
                    className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-semibold"
                  >
                    {brand}
                  </span>
                ))}
              </div>
              <p className="text-xs text-amber-300 font-semibold">
                Confirmar disponibilidad y precio por WhatsApp según referencia y modelo.
              </p>
            </div>

            {/* Toner */}
            <div className="bg-slate-900 border border-slate-800 p-7 rounded-3xl space-y-5">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Layers size={22} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Tóner para impresoras láser de hogar y oficina
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Cotizamos cartuchos de tóner por código exacto para impresoras láser monocromáticas y
                a color de oficina, aclarando siempre si la referencia cotizada es original o genérica.
              </p>
              <div className="flex flex-wrap gap-2">
                {tonerBrands.map((brand) => (
                  <span
                    key={brand}
                    className="text-xs bg-slate-950 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-semibold"
                  >
                    {brand}
                  </span>
                ))}
              </div>
              <p className="text-xs text-amber-300 font-semibold">
                Confirmar disponibilidad y precio por WhatsApp según referencia y modelo.
              </p>
            </div>
          </div>

          {/* Transparency & How to order */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <CheckCircle2 size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
                Original vs genérico: siempre lo declaramos
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Antes de confirmar cualquier pedido te indicamos explícitamente si el insumo es
                original del fabricante o genérico compatible, para que elijas con transparencia según
                tu volumen de impresión y el cuidado de tu equipo.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 p-7 rounded-3xl space-y-4">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Camera size={20} className="text-blue-400 shrink-0" aria-hidden="true" />
                Cómo pedir tu cotización sin errores de referencia
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Envíanos por WhatsApp el modelo de tu impresora o una foto del cartucho o botella
                actual. Verificamos compatibilidad y te respondemos con disponibilidad y valor vigente.
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Clock size={14} className="text-brand-accent shrink-0" aria-hidden="true" />
                {SITE_CONFIG.schedule.display}
              </p>
            </div>
          </div>
        </section>

        {/* Prefilled WhatsApp Form */}
        <ServiceRequestBlock
          id="solicitar-suministros"
          defaultDeviceType="Suministro"
          heading="Cotizar tintas o tóner por WhatsApp"
          subheading="Indica la marca, modelo de tu impresora, referencia del suministro y tu municipio para confirmar disponibilidad y precio."
          variant="dark"
        />

        {/* Visible SSR FAQs */}
        <section id="faq" className="max-w-5xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre suministros de impresión
          </h2>
          <div className="space-y-4">
            {VENTA_SUMINISTROS_FAQS.map((faq, idx) => (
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
                href="/mantenimiento-empresas-valle-aburra"
                className="text-xs text-purple-400 hover:text-purple-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Mantenimiento a empresas <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/medellin"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Medellín (Santa Cruz) <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link
                href="/bello"
                className="text-xs text-slate-200 hover:text-white font-bold bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
              >
                Bello <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
