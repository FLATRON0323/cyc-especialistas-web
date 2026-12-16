import Link from "next/link";

const CATEGORIES = [
  {
    title: "Impresoras tinta continua y láser",
    cls: "from-blue-600 to-brand-blue",
    items: [
      "Diagnóstico en taller desde $40.000 (abonable)",
      "Destape de cabezales y cambio de almohadillas",
      "Atascos de papel y unidades fusoras láser",
    ],
    ctaLabel: "Mantenimiento de impresoras",
    href: "/servicios/mantenimiento-impresoras",
    href2: "/servicios/reparacion-impresoras",
    cta2: "Reparación correctiva",
  },
  {
    title: "Computadores y portátiles Windows",
    cls: "from-indigo-600 to-purple-700",
    items: [
      "Limpieza interna y renovación térmica",
      "Actualización con disco sólido SSD y RAM",
      "Cambio de pantallas, teclados y bisagras",
    ],
    ctaLabel: "Soporte de computadores",
    href: "/servicios/mantenimiento-computadores",
    href2: "/cambio-pantalla-teclado-portatil-medellin",
    cta2: "Pantalla y teclado",
  },
  {
    title: "Suministros y repuestos",
    cls: "from-slate-700 to-slate-900",
    items: [
      "Tintas y tóner por referencia (original o genérico)",
      "Cabezales, almohadillas, rodillos y filminas",
      "Disponibilidad confirmada por WhatsApp",
    ],
    ctaLabel: "Ver tintas y tóner",
    href: "/servicios/venta-suministros",
    href2: "/mantenimiento-empresas-valle-aburra",
    cta2: "Planes para empresas",
  },
  {
    title: "Servicios web y software",
    cls: "from-emerald-600 to-teal-700",
    items: [
      "Páginas web rápidas y corporativas",
      "Redes sociales y posicionamiento SEO local",
      "Software a medida (CC Manager, PaperFlow)",
    ],
    ctaLabel: "Ver /servicios-web",
    href: "/servicios-web",
  },
] as const;

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-14 bg-slate-50">
      <div className="container mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-brand-blue font-bold text-xs uppercase bg-blue-100 px-3 py-1 rounded-full">
            Servicios Confirmados
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3">
            Soporte técnico para impresoras y computadores
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Atención clara para hogares, oficinas y empresas en el Valle de Aburrá, con presupuesto
            aprobado antes de intervenir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {CATEGORIES.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col">
              <div className={`p-4 bg-gradient-to-br ${c.cls}`}>
                <h3 className="text-base font-bold text-white">{c.title}</h3>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <ul className="space-y-1.5 text-slate-600 text-xs sm:text-sm list-disc pl-4">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                  <Link href={c.href} className="block text-brand-blue font-bold">
                    {c.ctaLabel} →
                  </Link>
                  {"href2" in c && c.href2 ? (
                    <Link href={c.href2} className="block text-slate-500 hover:text-brand-blue font-semibold">
                      {c.cta2} →
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 text-xs font-bold">
          <Link href="/servicios" className="bg-slate-900 text-white px-5 py-2.5 rounded-xl">
            Ver todos los servicios →
          </Link>
          <Link href="/domicilio-recogida-videollamada" className="bg-white text-slate-800 px-5 py-2.5 rounded-xl border border-slate-200">
            Taller, domicilio y recogida →
          </Link>
        </div>
      </div>
    </section>
  );
}
