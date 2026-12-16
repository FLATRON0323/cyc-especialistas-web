import Link from "next/link";
import { Printer, Monitor, Package, Globe, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServicesSection() {
  const categories = [
    {
      title: "Impresoras de tinta continua y láser",
      icon: <Printer className="w-8 h-8 text-white" aria-hidden="true" />,
      color: "from-blue-500 to-brand-blue",
      items: [
        "Diagnóstico en taller desde $40.000 (abonable)",
        "Mantenimiento preventivo y correctivo multimarca",
        "Destape y limpieza de cabezales Epson y Canon",
        "Cambio físico y reinicio de almohadillas",
        "Revisión de rodillos de arrastre y atascos",
        "Mantenimiento de unidades fusoras láser",
      ],
      ctaLabel: "Ver mantenimiento de impresoras",
      internalHref: "/servicios/mantenimiento-impresoras",
      secondaryHref: "/servicios/reparacion-impresoras",
      secondaryLabel: "Reparación correctiva",
    },
    {
      title: "Computadores y portátiles Windows",
      icon: <Monitor className="w-8 h-8 text-white" aria-hidden="true" />,
      color: "from-indigo-500 to-purple-600",
      items: [
        "Diagnóstico técnico de hardware y software",
        "Mantenimiento preventivo y limpieza térmica",
        "Actualización con disco sólido (SSD)",
        "Ampliación de memoria RAM compatible",
        "Optimización y reinstalación de Windows",
        "Cambio de pantallas, teclados y bisagras",
      ],
      ctaLabel: "Ver soporte de computadores",
      internalHref: "/servicios/mantenimiento-computadores",
      secondaryHref: "/cambio-pantalla-teclado-portatil-medellin",
      secondaryLabel: "Cambio de pantalla y teclado",
    },
    {
      title: "Suministros y repuestos",
      icon: <Package className="w-8 h-8 text-white" aria-hidden="true" />,
      color: "from-slate-700 to-slate-900",
      items: [
        "Tintas y tóner según marca y modelo",
        "Opciones originales o genéricas siempre aclaradas",
        "Cabezales, almohadillas y rodillos bajo consulta",
        "Filminas y repuestos de unidad fusora",
        "Discos SSD y módulos RAM con instalación",
        "Confirmación de disponibilidad por WhatsApp",
      ],
      ctaLabel: "Ver tintas y tóner",
      internalHref: "/servicios/venta-suministros",
      secondaryHref: "/mantenimiento-empresas-valle-aburra",
      secondaryLabel: "Planes para empresas",
    },
    {
      title: "Servicios web y software",
      icon: <Globe className="w-8 h-8 text-white" aria-hidden="true" />,
      color: "from-emerald-600 to-teal-700",
      items: [
        "Diseño de sitios web informativos y corporativos",
        "Optimización técnica SEO local",
        "Herramientas web a medida para negocios",
        "Línea independiente del taller físico",
      ],
      ctaLabel: "Ver /servicios-web",
      internalHref: "/servicios-web",
    },
  ];

  return (
    <section id="servicios" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-blue font-black tracking-widest text-sm uppercase bg-blue-100 px-4 py-1 rounded-full">
            Servicios Confirmados
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-6 tracking-tight mb-5">
            Soporte técnico para <span className="text-brand-blue">impresoras y computadores</span>
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Atención clara para hogares, oficinas y empresas en el Valle de Aburrá, con presupuesto
            aprobado antes de cada intervención.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col group"
            >
              <div className={`p-7 bg-gradient-to-br ${category.color} relative overflow-hidden`}>
                <div className="relative z-10">
                  <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 backdrop-blur-sm shadow-lg">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white leading-tight">{category.title}</h3>
                </div>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <ul className="space-y-3.5 flex-1">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-slate-600 font-medium text-sm leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-slate-100 space-y-2.5">
                  <Link
                    href={category.internalHref}
                    className="flex items-center justify-between text-brand-blue font-bold uppercase tracking-wider text-xs hover:text-blue-800 transition-colors"
                  >
                    <span>{category.ctaLabel}</span>
                    <span className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </Link>
                  {category.secondaryHref && category.secondaryLabel && (
                    <Link
                      href={category.secondaryHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-brand-blue transition-colors"
                    >
                      <span>{category.secondaryLabel}</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-brand-blue text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
          >
            <span>Ver índice completo de servicios</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/domicilio-recogida-videollamada"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-bold px-6 py-3.5 rounded-xl border border-slate-200 text-sm transition-colors"
          >
            <span>Comparar taller, domicilio y recogida</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
