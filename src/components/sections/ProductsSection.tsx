import Link from "next/link";
import { ShoppingCart, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import Image from "next/image";
import { buildWhatsAppUrl } from "@/config/site";

export default function ProductsSection() {
  const products = [
    {
      title: "Tintas para impresoras de tanque continuo",
      subtitle: "Opciones originales o genéricas declaradas para Epson, Canon, HP y Brother según referencia.",
      badge: "Original / Genérica",
      img: "/images/01-tintas-originales-premium.webp",
      alt: "Botellas de tinta para impresoras de tanque continuo Epson, Canon, HP y Brother",
      msg: "Hola C&C Especialistas, quiero cotizar tintas para mi impresora (marca y modelo).",
    },
    {
      title: "Cartuchos de tóner láser",
      subtitle: "Cotización para impresoras láser HP, Brother, Kyocera, Ricoh y Samsung según referencia.",
      badge: "Láser",
      img: "/images/02-cartuchos-toner-laser.webp",
      alt: "Cartuchos de tóner láser para impresoras HP, Brother y Kyocera",
      msg: "Hola C&C Especialistas, quiero cotizar tóner láser para mi impresora (marca y modelo).",
    },
    {
      title: "Cabezales de impresión",
      subtitle: "Consulta de disponibilidad e instalación en taller para Epson y Canon tras diagnóstico.",
      badge: "Bajo consulta",
      img: "/images/03-cabezales-impresion-nuevos.webp",
      alt: "Cabezales de impresión para impresoras Epson y Canon",
      msg: "Hola C&C Especialistas, necesito cotizar un cabezal para mi impresora (marca y modelo).",
    },
    {
      title: "Almohadillas y cajas de mantenimiento",
      subtitle: "Esponjas receptoras y cajas de mantenimiento para impresoras Epson y Canon según modelo.",
      badge: "Mantenimiento",
      img: "/images/04-cajas-almohadillas-chips.webp",
      alt: "Almohadillas y cajas de mantenimiento para impresoras",
      msg: "Hola C&C Especialistas, necesito cotizar almohadillas o caja de mantenimiento para mi impresora.",
    },
    {
      title: "Discos sólidos SSD (NVMe y SATA)",
      subtitle: "Cotización e instalación en taller para mejorar la respuesta de portátiles y PC Windows.",
      badge: "Actualización PC",
      img: "/images/05-discos-solidos-ssd.webp",
      alt: "Discos de estado sólido SSD NVMe y SATA",
      msg: "Hola C&C Especialistas, quiero cotizar actualización con disco sólido SSD para mi computador.",
    },
    {
      title: "Memorias RAM para portátil y PC",
      subtitle: "Ampliación de memoria RAM compatible según las especificaciones de tu equipo Windows.",
      badge: "Actualización PC",
      img: "/images/06-memorias-ram.webp",
      alt: "Módulos de memoria RAM para portátil y computador de escritorio",
      msg: "Hola C&C Especialistas, quiero cotizar memoria RAM compatible para mi computador.",
    },
    {
      title: "Unidades fusoras, filminas y rodillos",
      subtitle: "Repuestos para mantenimiento de fusores y arrastre de papel en impresoras láser.",
      badge: "Repuestos",
      img: "/images/07-unidades-fusoras-filminas.webp",
      alt: "Unidad fusora, filmina térmica y rodillos para impresoras láser",
      msg: "Hola C&C Especialistas, necesito cotizar repuestos de fusor o rodillos de papel (marca y modelo).",
    },
  ];

  return (
    <section id="productos" className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 border-b border-gray-200 pb-8 gap-4">
          <div className="max-w-2xl">
            <span className="text-brand-blue font-black tracking-widest text-xs uppercase mb-2 block">
              Suministros y Repuestos en el Valle de Aburrá
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Suministros y repuestos bajo consulta por referencia
            </h2>
            <p className="text-gray-600 mt-3 text-base md:text-lg leading-relaxed">
              Te orientamos según la marca y el modelo exacto de tu equipo, aclarando siempre si la
              opción cotizada es original o genérica y confirmando disponibilidad por WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-white border border-gray-200 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-full shadow-sm">
              <CheckCircle2 size={14} className="text-brand-blue" aria-hidden="true" />
              Original o genérico siempre declarado
            </span>
            <Link
              href="/servicios/venta-suministros"
              className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm transition-colors"
            >
              <span>Ver página de suministros</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Product Grid (7 verified cards + 1 custom inquiry card) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col hover:-translate-y-1 relative"
            >
              <div className="absolute top-4 right-4 z-10">
                <span className="text-[10px] font-black uppercase tracking-wider bg-slate-900 text-white px-2.5 py-1 rounded-full shadow-sm">
                  {prod.badge}
                </span>
              </div>

              <div className="bg-slate-50 rounded-2xl aspect-square mb-5 flex items-center justify-center p-6 overflow-hidden border border-gray-100">
                <div className="relative w-full h-full">
                  <Image
                    src={prod.img}
                    alt={prod.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-contain mix-blend-multiply transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="flex-grow space-y-1.5">
                <h3 className="font-extrabold text-slate-900 text-base leading-snug">{prod.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{prod.subtitle}</p>
                <p className="text-brand-blue text-[11px] font-bold pt-1">
                  Disponibilidad y valor según modelo por WhatsApp
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(prod.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-5 bg-slate-900 hover:bg-brand-blue text-white font-bold py-3 rounded-xl text-center flex justify-center items-center gap-2 transition-all uppercase tracking-wider text-xs shadow-md shadow-slate-900/10"
              >
                <ShoppingCart size={15} aria-hidden="true" /> Cotizar por WhatsApp
              </a>
            </div>
          ))}

          {/* 8th Card: Custom Reference Inquiry */}
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-lg flex flex-col justify-between">
            <div className="space-y-4">
              <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-brand-blue/20 text-blue-300 border border-blue-500/30 px-2.5 py-1 rounded-full">
                Consulta por modelo
              </span>
              <h3 className="font-extrabold text-white text-xl leading-snug">
                ¿Buscas una referencia específica?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Envíanos por WhatsApp la foto de la etiqueta o el modelo exacto de tu impresora o
                computador para verificar compatibilidad y disponibilidad.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                "Hola C&C Especialistas, busco un repuesto o suministro específico. Envío foto de la referencia por este chat."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-6 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl text-center flex justify-center items-center gap-2 transition-colors text-xs uppercase tracking-wider"
            >
              <MessageCircle size={15} aria-hidden="true" /> Consultar referencia
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
