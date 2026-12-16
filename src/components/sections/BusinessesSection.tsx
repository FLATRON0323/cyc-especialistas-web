import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const BUSINESSES = [
  {
    name: "Taller C&C Especialistas",
    tag: "Servicio técnico",
    description:
      "Reparación y mantenimiento de impresoras y computadores en el Valle de Aburrá.",
    image: "/hero-tecnico-reparacion.webp",
    alt: "Taller C&C Especialistas reparando impresoras y computadores en Medellín",
    ctaLabel: "Escribir por WhatsApp →",
    href: buildWhatsAppUrl(
      "Hola C&C Especialistas, necesito reparación o mantenimiento para mi impresora o computador."
    ),
    external: true,
    btnClass: "bg-emerald-600 hover:bg-emerald-500",
  },
  {
    name: "CC Manager",
    tag: "Software SaaS",
    description:
      "Software para talleres técnicos: órdenes, clientes e inventario. Prueba gratis 7 días.",
    image: "/images/cc-manager-preview.webp",
    alt: "Panel de control real de CC Manager para gestión de talleres, inventario y clientes",
    ctaLabel: "Probar gratis 7 días ↗",
    href: SITE_CONFIG.ccmanagerUrl,
    external: true,
    btnClass: "bg-slate-900 hover:bg-brand-blue",
  },
  {
    name: "PaperFlow",
    tag: "Papelerías y personalizados",
    description:
      "Control de pedidos, materia prima, consumo, sobrante y margen para papelerías y personalizados.",
    image: "/images/paperflow-preview.webp",
    alt: "PaperFlow: pedidos y materiales bajo control para papelerías y personalizados",
    ctaLabel: "Consultar por WhatsApp →",
    href: buildWhatsAppUrl(
      "Hola, quiero información sobre PaperFlow para control de pedidos, materia prima, consumo, sobrante y margen."
    ),
    external: true,
    btnClass: "bg-emerald-600 hover:bg-emerald-500",
  },
  {
    name: "C&C Software Studio",
    tag: "Desarrollo digital",
    description:
      "Páginas web, gestión de redes sociales y posicionamiento SEO local para negocios.",
    image: "/images/software-studio-preview.webp",
    alt: "C&C Software Studio: diseño de páginas web, perfilación de redes sociales y SEO local",
    ctaLabel: "Ver Servicios Web →",
    href: "/servicios-web",
    external: false,
    btnClass: "bg-brand-blue hover:bg-blue-700",
  },
] as const;

export default function BusinessesSection() {
  return (
    <section id="negocios" className="py-16 bg-white border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-brand-blue font-bold text-xs uppercase bg-blue-50 px-3 py-1 rounded-full">
            Ecosistema C&amp;C
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3">
            Nuestros negocios
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Cuatro líneas enfocadas en soporte técnico en el Valle de Aburrá y soluciones digitales
            para talleres, papelerías y negocios.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BUSINESSES.map((biz) => (
            <article
              key={biz.name}
              className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="bg-slate-100 aspect-[16/10] overflow-hidden">
                  <Image
                    src={biz.image}
                    alt={biz.alt}
                    width={400}
                    height={250}
                    loading="lazy"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <span className="text-[11px] font-bold uppercase text-brand-blue">
                    {biz.tag}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{biz.name}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {biz.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4">
                {biz.external ? (
                  <a
                    href={biz.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full text-center ${biz.btnClass} text-white font-bold text-xs py-2.5 px-3 rounded-xl`}
                  >
                    {biz.ctaLabel}
                  </a>
                ) : (
                  <Link
                    href={biz.href}
                    className={`block w-full text-center ${biz.btnClass} text-white font-bold text-xs py-2.5 px-3 rounded-xl`}
                  >
                    {biz.ctaLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
