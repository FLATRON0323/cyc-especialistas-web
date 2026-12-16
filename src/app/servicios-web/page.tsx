import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Globe,
  Code2,
  Share2,
  Search,
  Building2,
  Wrench,
  Stethoscope,
  Store,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ArrowLeft,
  ChevronRight,
  MapPin,
  Mail,
  Phone,
  ClipboardList,
  FileText,
  Terminal,
  ShieldCheck,
  Rocket,
  BarChart3,
} from "lucide-react";
import { SITE_CONFIG, VALLE_DE_ABURRA_MUNICIPALITIES, buildWhatsAppUrl } from "@/config/site";
import WebQuoteBlock from "@/components/shared/WebQuoteBlock";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";

const PAGE_URL = `${SITE_CONFIG.domainUrl}/servicios-web`;

export const metadata: Metadata = {
  title: "Diseño web, redes y SEO local en Medellín | C&C Software Studio",
  description:
    "C&C Software Studio en Medellín: páginas web para pymes y talleres, software a medida, redes sociales y posicionamiento SEO local en el Valle de Aburrá.",
  keywords: null,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Diseño web, redes y SEO local en Medellín | C&C Software Studio",
    description:
      "Páginas web para pymes y talleres, software a medida, gestión de redes sociales y posicionamiento SEO local en Medellín y el Valle de Aburrá.",
    url: PAGE_URL,
    siteName: "C&C Software Studio",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/logo.webp",
        width: 512,
        height: 402,
        alt: "C&C Software Studio — Diseño web, software y SEO local en Medellín",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diseño web, redes y SEO local en Medellín | C&C Software Studio",
    description:
      "Páginas web, software a medida, redes sociales y SEO local para empresas del Valle de Aburrá.",
    images: ["/logo.webp"],
  },
};

const SERVICES = [
  {
    number: "01",
    title: "Páginas web para pymes y talleres",
    description:
      "Sitios rápidos, claros y adaptados a celular, estructurados para explicar qué haces, dónde atiendes y facilitar el contacto directo por WhatsApp.",
    icon: Globe,
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    number: "02",
    title: "Software a medida",
    description:
      "Herramientas web personalizadas para flujos reales de operación: control de órdenes de servicio, clientes, inventarios, reportes o paneles internos.",
    icon: Code2,
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  {
    number: "03",
    title: "Perfilación y mejora de redes sociales",
    description:
      "Perfilación comercial, optimización de biografía y enlaces a WhatsApp, coherencia visual y mejora continua de tus perfiles para generar confianza ante clientes locales.",
    icon: Share2,
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    number: "04",
    title: "SEO/GEO local y Google Business Profile",
    description:
      "Arquitectura técnica, contenido local verificable, datos estructurados y optimización de ficha en Google Maps para búsquedas en Google y respuestas de IA.",
    icon: Search,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
] as const;

const AUDIENCES = [
  {
    title: "Talleres y servicios técnicos",
    description:
      "Negocios que necesitan mostrar especialidades, zonas de atención y recibir solicitudes organizadas por WhatsApp.",
    icon: Wrench,
  },
  {
    title: "Negocios locales y comercios",
    description:
      "Tiendas, ferreterías, distribuidores y locales que buscan visibilidad en Google Maps y claridad en su catálogo o contacto.",
    icon: Store,
  },
  {
    title: "Consultorios y profesionales",
    description:
      "Servicios de salud, asesoría y oficios independientes que requieren una presencia seria, rápida y fácil de consultar desde el móvil.",
    icon: Stethoscope,
  },
  {
    title: "Pymes del Valle de Aburrá",
    description:
      "Empresas que buscan digitalizar procesos con software propio o consolidar su presencia web sin intermediarios.",
    icon: Building2,
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Alcance",
    description:
      "Revisamos tu negocio, objetivo principal, municipio de operación y lo que realmente necesitas resolver primero.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Propuesta clara",
    description:
      "Definimos entregables, etapas, tiempos estimados y alcance exacto por escrito antes de iniciar el trabajo.",
    icon: FileText,
  },
  {
    step: "03",
    title: "Desarrollo",
    description:
      "Construimos la web, el módulo de software o la estructura SEO/perfiles con avances verificables.",
    icon: Terminal,
  },
  {
    step: "04",
    title: "Pruebas",
    description:
      "Validamos rendimiento, visualización móvil, enlaces, formularios y datos estructurados antes de publicar.",
    icon: ShieldCheck,
  },
  {
    step: "05",
    title: "Entrega",
    description:
      "Publicamos en producción y entregamos accesos y orientación práctica para el uso diario de tu equipo.",
    icon: Rocket,
  },
  {
    step: "06",
    title: "Medición",
    description:
      "Dejamos bases de seguimiento para evaluar visibilidad, contactos y oportunidades reales de mejora continua.",
    icon: BarChart3,
  },
] as const;

const FAQS = [
  {
    question: "¿Prometen quedar primeros en Google?",
    answer:
      "No. No prometemos posiciones específicas ni plazos fijos en Google. Trabajamos arquitectura técnica, contenido claro, ficha de Google Business Profile, reseñas éticas, medición y mejora continua para construir visibilidad local sostenible.",
  },
  {
    question: "¿Por qué no publican paquetes con precios fijos?",
    answer:
      "Porque cada negocio tiene un alcance distinto: no cuesta lo mismo una página informativa puntual que un sitio con varias secciones locales, optimización de ficha o un software a medida. Cotizamos por escrito según el alcance real.",
  },
  {
    question: "¿Qué servicios incluye C&C Software Studio?",
    answer:
      "Desarrollamos páginas web para pymes y talleres, software a medida para operación interna, organización y gestión de redes sociales, y posicionamiento SEO/GEO local junto con optimización de Google Business Profile.",
  },
  {
    question: "¿En qué municipios atienden proyectos web y de software?",
    answer:
      "Trabajamos con negocios y empresas de Medellín, Bello, Envigado, Itagüí, Caldas, Sabaneta, Copacabana, Girardota y La Estrella en el Valle de Aburrá, con reuniones presenciales o virtuales según el proyecto.",
  },
  {
    question: "¿Qué necesito para pedir una cotización?",
    answer:
      "Solo escríbenos por WhatsApp indicando si buscas página web, redes sociales, SEO local o software a medida, el tipo de negocio y tu municipio. Con eso definimos el alcance y preparamos una propuesta clara.",
  },
] as const;

export default function ServiciosWebPage() {
  const defaultWhatsappUrl = buildWhatsAppUrl(
    "Hola, quiero cotizar [página web/redes/SEO/software] para [negocio] en [municipio]."
  );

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
          name: "Servicios web y software",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Diseño web, software a medida, redes sociales y SEO local — C&C Software Studio",
      serviceType:
        "Diseño web para empresas, software a medida, gestión de redes sociales, posicionamiento SEO/GEO local y Google Business Profile",
      url: PAGE_URL,
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domainUrl,
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        email: SITE_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Cl. 102 #49C-53 Int. 301, Santa Cruz",
          addressLocality: "Medellín",
          addressRegion: "Antioquia",
          postalCode: "050003",
          addressCountry: "CO",
        },
      },
      areaServed: VALLE_DE_ABURRA_MUNICIPALITIES.map((municipality) => ({
        "@type": "City",
        name: `${municipality}, Antioquia`,
      })),
      description:
        "Creación de páginas web para pymes y talleres, desarrollo de software a medida, gestión de redes sociales y posicionamiento SEO/GEO local con Google Business Profile en Medellín y el Valle de Aburrá.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-clip flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasJsonLd) }}
      />

      {/* Dedicated C&C Software Studio Header */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <Code2 size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-sm sm:text-base text-white block truncate leading-tight">
                C&amp;C Software Studio
              </span>
              <Link
                href="/"
                className="text-[11px] text-slate-400 hover:text-blue-300 transition inline-flex items-center gap-1 truncate max-w-full"
              >
                <ArrowLeft size={11} className="shrink-0" aria-hidden="true" />
                <span className="truncate">C&amp;C Especialistas</span>
              </Link>
            </div>
          </div>

          <nav aria-label="Navegación de C&C Software Studio" className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-300">
            <a href="#que-hacemos" className="hover:text-white transition">
              Qué hacemos
            </a>
            <a href="#proceso" className="hover:text-white transition">
              Proceso
            </a>
            <a href="#casos" className="hover:text-white transition">
              Casos
            </a>
            <a href="#preguntas-frecuentes" className="hover:text-white transition">
              Preguntas
            </a>
          </nav>

          <a
            href={defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-xl transition shrink-0 shadow-md shadow-emerald-600/20"
          >
            <MessageCircle size={15} className="shrink-0" aria-hidden="true" />
            <span>Cotizar</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Breadcrumb 1:1 with BreadcrumbList */}
            <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <ChevronRight size={13} aria-hidden="true" className="text-slate-600 shrink-0" />
              <span className="text-blue-300 font-semibold" aria-current="page">
                Servicios web y software
              </span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider max-w-full">
              <Code2 size={14} className="shrink-0" aria-hidden="true" />
              <span className="truncate">C&amp;C Software Studio · Medellín</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl">
              Páginas web, redes sociales y posicionamiento SEO local para empresas
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
              Línea independiente de desarrollo web, software a medida y visibilidad digital local
              para pymes, talleres, consultorios y comercios de Medellín y el Valle de Aburrá.
              Trabajo directo, alcance claro y enfoque práctico en contactos reales.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2">
              <a
                href={defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl transition shadow-lg shadow-emerald-600/25 text-sm sm:text-base text-center"
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
              </a>
              <a
                href="#solicitar-cotizacion"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl border border-slate-700 transition text-sm sm:text-base text-center"
              >
                Armar solicitud rápida
              </a>
            </div>
          </div>
        </section>

        {/* 1. Qué hacemos */}
        <section id="que-hacemos" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-10">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              Servicios digitales
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Qué hacemos
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Construimos activos digitales claros y mantenibles para que tus clientes encuentren tu
              negocio, entiendan tus servicios y puedan contactarte sin fricción.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 hover:border-blue-500/40 transition min-w-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl border ${service.accent} flex items-center justify-center shrink-0`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-black text-slate-500 tracking-widest">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 2. Para quién sirve */}
        <section className="border-t border-slate-800 bg-slate-900/40 py-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                Enfoque local
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Para quién sirve
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Pensado para negocios reales que operan en{" "}
                {VALLE_DE_ABURRA_MUNICIPALITIES.join(", ")} y necesitan una presencia digital
                honesta, rápida y enfocada en clientes locales.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {AUDIENCES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 flex items-start gap-4 min-w-0"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 text-blue-400 flex items-center justify-center shrink-0">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-bold text-white text-base">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Proceso */}
        <section id="proceso" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-10">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              Forma de trabajo
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Proceso
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Trabajamos por etapas verificables para que siempre sepas qué se está construyendo y
              cómo se mide el resultado.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 min-w-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-black text-slate-500 tracking-widest">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-base">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Casos y prueba */}
        <section id="casos" className="border-t border-slate-800 bg-slate-900/40 py-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Trabajo verificable
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Casos y prueba
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Mostramos únicamente desarrollos propios que puedes abrir y comprobar directamente en
                producción, sin cifras infladas ni testimonios inventados.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0">
                <div className="space-y-3">
                  <div className="rounded-xl overflow-hidden border border-slate-800 aspect-[16/9] bg-slate-900">
                    <Image
                      src="/images/cc-manager-preview.webp"
                      alt="Panel de control real de CC Manager para gestión de talleres, inventario y clientes"
                      width={960}
                      height={416}
                      loading="lazy"
                      sizes="(max-width: 768px) 92vw, 320px"
                      className="w-full h-full object-cover object-left-top"
                    />
                  </div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                    Software a medida propio
                  </span>
                  <h3 className="text-xl font-bold text-white">CC Manager</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Aplicación web desarrollada internamente para la gestión operativa de talleres de
                    reparación: registro de órdenes, seguimiento de equipos y control del flujo de
                    trabajo diario.
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.ccmanagerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition break-all"
                >
                  <span>Visitar ccmanager-app.com</span>
                  <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
                </a>
              </article>

              <article className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0">
                <div className="space-y-3">
                  <div className="rounded-xl overflow-hidden border border-slate-800 aspect-[16/9] bg-slate-900">
                    <Image
                      src="/images/paperflow-preview.webp"
                      alt="PaperFlow: pedidos y materiales bajo control para papelerías y personalizados"
                      width={960}
                      height={540}
                      loading="lazy"
                      sizes="(max-width: 768px) 92vw, 320px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                    Software web propio
                  </span>
                  <h3 className="text-xl font-bold text-white">PaperFlow</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Herramienta web propia para papelerías y personalizados enfocada en el control
                    de pedidos, materia prima, consumo, sobrante y margen desde escritorio y celular.
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.paperflowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition break-all"
                >
                  <span>Visitar PaperFlow</span>
                  <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
                </a>
              </article>

              <article className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0">
                <div className="space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
                    Web y arquitectura SEO local
                  </span>
                  <h3 className="text-xl font-bold text-white">cycespecialistas.com</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Sitio web de producción de C&amp;C Especialistas con estructura por servicios y
                    municipios del Valle de Aburrá, datos estructurados JSON-LD, rendimiento móvil y
                    conversión directa a WhatsApp.
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.domainUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition break-all"
                >
                  <span>Visitar cycespecialistas.com</span>
                  <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Paquetes o cotización */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/30 border border-slate-800 p-6 sm:p-10 space-y-6">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Cotización honesta
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Paquetes o cotización
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                No manejamos paquetes genéricos ni tarifas inventadas de agencia. Cada proyecto se
                cotiza a la medida según el alcance real, el número de secciones o módulos y el nivel
                de acompañamiento que necesite tu negocio.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-300">
              <li className="flex items-start gap-2.5 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Propuesta escrita con entregables claros antes de empezar.</span>
              </li>
              <li className="flex items-start gap-2.5 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Alcance modular: puedes iniciar por lo prioritario y escalar por etapas.</span>
              </li>
              <li className="flex items-start gap-2.5 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Trato directo por WhatsApp sin intermediarios comerciales.</span>
              </li>
            </ul>

            <div className="pt-1">
              <a
                href={defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl transition shadow-lg shadow-emerald-600/20 text-sm text-center"
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden="true" />
                <span>Solicitar cotización por WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* 6. Preguntas frecuentes (5 SSR FAQs synced 1:1 with FAQPage JSON-LD) */}
        <section
          id="preguntas-frecuentes"
          className="border-t border-slate-800 bg-slate-900/30 py-16 px-4 sm:px-6"
        >
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="space-y-2 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Preguntas frecuentes
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Respuestas directas sobre cómo trabajamos diseño web, software a medida y SEO local.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FAQS.map((faq) => (
                <article
                  key={faq.question}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2.5 min-w-0"
                >
                  <h3 className="font-bold text-white text-base leading-snug">{faq.question}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Solicitar cotización */}
        <WebQuoteBlock />

        {/* Discrete GoogleReviewBlock */}
        <GoogleReviewBlock variant="dark" id="opiniones-google" />
      </main>

      {/* Focused C&C Software Studio Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <Code2 size={18} className="text-blue-400 shrink-0" aria-hidden="true" />
                <span>C&amp;C Software Studio</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Línea de páginas web, software a medida, redes sociales y SEO local operada desde
                Medellín para empresas del Valle de Aburrá.
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin size={14} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.addressShort}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
                <a
                  href={defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  WhatsApp: {SITE_CONFIG.phoneFormatted}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <p className="text-slate-500">
              C&amp;C Software Studio · Medellín, Antioquia
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/" className="text-slate-400 hover:text-white transition">
                C&amp;C Especialistas (Inicio)
              </Link>
              <Link href="/contacto" className="text-slate-400 hover:text-white transition">
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
