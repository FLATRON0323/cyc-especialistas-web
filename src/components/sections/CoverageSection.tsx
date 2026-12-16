import { MapPin, CheckCircle, Phone, ArrowRight } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import Link from "next/link";

const MUNICIPALITY_LINKS = [
  { name: "Medellín", href: "/medellin" },
  { name: "Bello", href: "/bello" },
  { name: "Envigado", href: "/envigado" },
  { name: "Itagüí", href: "/itagui" },
  { name: "Sabaneta", href: "/sabaneta" },
  { name: "La Estrella", href: "/la-estrella" },
  { name: "Caldas", href: "/caldas" },
  { name: "Copacabana", href: "/copacabana" },
  { name: "Girardota", href: "/girardota" },
] as const;

export default function CoverageSection() {
  const zones = [
    {
      name: "Medellín (Taller en Santa Cruz)",
      desc: "Taller principal en Cl. 102 #49C-53 Int. 301, Santa Cruz, y visitas o recogida programada en El Poblado, Laureles, Belén, Centro, Guayabal, Robledo y Castilla.",
      badge: "Sede Principal",
      popular: true,
      url: "/medellin",
      buttonText: "Ver servicio en Medellín",
      services: [
        "Diagnóstico en taller desde $40.000 (abonable)",
        "Domicilio $90.000–$120.000 según caso",
        "Destape y limpieza de cabezales Epson y Canon",
        "Mantenimiento de impresoras láser y computadores",
      ],
    },
    {
      name: "Bello y Norte del Valle de Aburrá",
      desc: "Recogida programada y visitas a domicilio en Niquía, Parque de Bello, Cabañas, Navarra, Alcalá, Zamora, Copacabana y Girardota.",
      badge: "Zona Norte",
      popular: false,
      url: "/bello",
      buttonText: "Ver servicio en Bello",
      services: [
        "Cambio físico y reinicio de almohadillas",
        "Limpieza de inyectores Epson EcoTank",
        "Solución a atascos y fallas de arrastre de papel",
        "Mantenimiento y actualización SSD/RAM",
      ],
    },
    {
      name: "Envigado",
      desc: "Atención programada para oficinas, consultorios y hogares en Zúñiga, Jardines, Otraparte, Alcalá y sectores cercanos.",
      badge: "Zona Sur",
      popular: false,
      url: "/envigado",
      buttonText: "Ver servicio en Envigado",
      services: [
        "Mantenimiento de impresoras láser HP, Brother y Kyocera",
        "Revisión preventiva para equipos de oficina",
        "Cotización de tintas y tóner (original o genérico)",
        "Recogida y entrega programada por WhatsApp",
      ],
    },
    {
      name: "Itagüí, Sabaneta, La Estrella y Caldas",
      desc: "Cobertura en el sur del Valle de Aburrá para empresas, bodegas, oficinas y usuarios particulares con agenda previa.",
      badge: "Sur Metropolitano",
      popular: false,
      url: "/itagui-sabaneta",
      buttonText: "Ver cobertura Sur",
      services: [
        "Reparación de impresoras de tinta continua y láser",
        "Mantenimiento preventivo y correctivo de PC Windows",
        "Instalación de discos SSD y memoria RAM",
        "Coordinación de visita o traslado a taller",
      ],
    },
  ];

  return (
    <section
      id="cobertura"
      className="py-24 bg-slate-900 border-t border-slate-800 text-white relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-black tracking-widest text-xs uppercase bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
            Cobertura Valle de Aburrá
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-6 tracking-tight">
            Atención en los{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              9 municipios del Valle de Aburrá
            </span>
          </h2>
          <p className="text-slate-300 mt-4 text-base md:text-lg">
            Atendemos en nuestro taller de Santa Cruz (Medellín) y con visita a domicilio o recogida
            programada según disponibilidad en toda el área metropolitana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {zones.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 border ${
                item.popular
                  ? "bg-slate-800/90 border-blue-500/50 shadow-2xl shadow-blue-500/10 ring-1 ring-blue-500/30"
                  : "bg-slate-800/40 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                    {item.badge}
                  </span>
                  <MapPin size={18} className="text-brand-accent" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-extrabold text-white mb-3">{item.name}</h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">{item.desc}</p>

                <div className="border-t border-slate-700/60 pt-5 mb-6">
                  <p className="text-xs uppercase tracking-widest font-black text-slate-400 mb-3">
                    Servicios destacados:
                  </p>
                  <ul className="space-y-2.5 text-xs text-slate-200">
                    {item.services.map((srv, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <CheckCircle
                          size={14}
                          className="text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <Link
                  href={item.url}
                  className={`w-full font-bold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 text-xs transition-all ${
                    item.popular
                      ? "bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20"
                      : "bg-slate-700 hover:bg-slate-600 text-white border border-slate-600"
                  }`}
                >
                  <span>{item.buttonText}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    `Hola C&C Especialistas, necesito servicio técnico en ${item.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 text-xs transition-all shadow-md shadow-emerald-600/20"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>WhatsApp Directo</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 9 Confirmed Municipalities Bar */}
        <div className="mt-14 bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 text-center">
          <p className="text-xs text-slate-400 font-semibold mb-3 uppercase tracking-wider">
            Municipios con cobertura confirmada en el Valle de Aburrá:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {MUNICIPALITY_LINKS.map((mun) => (
              <Link
                key={mun.href}
                href={mun.href}
                className="text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/60 text-slate-200 hover:text-white px-3 py-1.5 rounded-lg font-medium transition inline-flex items-center gap-1"
              >
                <span>{mun.name}</span>
                <ArrowRight size={11} className="text-blue-400" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Sede física: {SITE_CONFIG.addressShort}
          </p>
        </div>
      </div>
    </section>
  );
}
