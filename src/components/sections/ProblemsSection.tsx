"use client";
import Link from "next/link";
import { Droplet, AlertTriangle, PowerOff, Hourglass, Layers, ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

const problems = [
  {
    icon: <Droplet size={36} aria-hidden="true" />,
    title: "Imprime con líneas o sin color",
    desc: "La impresión sale borrosa, con rayas horizontales blancas o faltan colores por inyectores tapados.",
    msg: "Hola C&C Especialistas, mi impresora imprime con líneas o sin color y necesito diagnóstico.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: <AlertTriangle size={36} aria-hidden="true" />,
    title: "Aviso de almohadillas o luces parpadeando",
    desc: "La impresora se bloquea con luces intermitentes o muestra mensaje de almohadillas al final de su vida útil.",
    msg: "Hola C&C Especialistas, mi impresora muestra error de almohadillas o luces parpadeando.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: <Layers size={36} aria-hidden="true" />,
    title: "Atascos de papel o manchas láser",
    desc: "No toma las hojas, atasca el papel en el recorrido o deja manchas y rayas en impresoras láser.",
    msg: "Hola C&C Especialistas, mi impresora presenta atascos de papel o manchas al imprimir.",
    color: "from-purple-600 to-indigo-500",
  },
  {
    icon: <Hourglass size={36} aria-hidden="true" />,
    title: "Computador demasiado lento",
    desc: "El portátil o PC demora en encender, se congela al abrir programas o tiene disco duro saturado.",
    msg: "Hola C&C Especialistas, mi computador está muy lento y quiero cotizar diagnóstico o actualización SSD/RAM.",
    color: "from-blue-600 to-cyan-500",
  },
  {
    icon: <AlertTriangle size={36} aria-hidden="true" />,
    title: "Se sobrecalienta o se apaga solo",
    desc: "El equipo se calienta demasiado, el ventilador suena fuerte o se reinicia mientras trabajas.",
    msg: "Hola C&C Especialistas, mi computador se calienta o se apaga solo y necesito mantenimiento.",
    color: "from-red-600 to-rose-500",
  },
  {
    icon: <PowerOff size={36} aria-hidden="true" />,
    title: "No enciende o pantalla negra",
    desc: "Al presionar el botón de encendido no responde o la pantalla queda sin imagen.",
    msg: "Hola C&C Especialistas, mi equipo dejó de encender y necesito agendar revisión.",
    color: "from-amber-500 to-orange-500",
  },
];

export default function ProblemsSection() {
  return (
    <section id="soluciones" className="py-24 bg-brand-dark text-white relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-brand-dark to-brand-dark opacity-80"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5 tracking-tight">
            Fallas frecuentes que revisamos en{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-yellow-300">
              taller y a domicilio
            </span>
          </h2>
          <p className="text-lg text-slate-300 font-medium">
            Selecciona el síntoma de tu equipo para abrir WhatsApp con el mensaje listo y coordinar
            tu diagnóstico técnico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, idx) => (
            <a
              key={idx}
              href={buildWhatsAppUrl(prob.msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-brand-accent hover:bg-slate-800 transition-all group relative overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-accent/10 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${prob.color} opacity-0 group-hover:opacity-100 transition-opacity`}
                />
                <div className="text-brand-accent mb-5 transform group-hover:scale-105 transition-transform origin-left">
                  {prob.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{prob.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{prob.desc}</p>
              </div>

              <div className="mt-6 flex items-center justify-between text-brand-accent">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Consultar por WhatsApp
                </span>
                <span className="w-8 h-8 rounded-full bg-slate-700 group-hover:bg-brand-accent flex items-center justify-center transition-colors">
                  <ArrowRight
                    size={14}
                    className="text-white group-hover:text-brand-dark"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}

          {/* Fallback CTA Card */}
          <div className="bg-gradient-to-br from-brand-blue to-blue-800 rounded-2xl p-8 border border-blue-500 flex flex-col justify-center items-center text-center shadow-2xl shadow-brand-blue/20 md:col-span-2 lg:col-span-3">
            <div className="bg-white/20 p-3 rounded-full mb-4">
              <MessageCircle size={28} className="text-white" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">¿Tu equipo presenta otra falla?</h3>
            <p className="text-blue-100 mb-6 text-sm font-medium max-w-xl">
              Envíanos marca, modelo y una foto o video corto por WhatsApp para indicarte si
              conviene revisión en taller (desde $40.000 abonable) o visita a domicilio.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hola C&C Especialistas, tengo una falla distinta en mi equipo. Envío foto por este chat si hace falta."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-brand-blue px-7 py-3.5 rounded-xl font-extrabold shadow-xl hover:scale-[1.02] transition-transform uppercase tracking-wide text-sm"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>

        {/* Marcas y Guías Técnicas de Impresoras */}
        <div className="mt-12 bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="text-lg sm:text-xl font-extrabold text-white">
            Páginas por marca y guías técnicas de impresoras
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              { label: "Servicio técnico Epson", href: "/servicio-tecnico-impresoras-epson-medellin", highlight: true },
              { label: "Servicio técnico Canon", href: "/servicio-tecnico-impresoras-canon-medellin", highlight: true },
              { label: "Servicio técnico HP", href: "/servicio-tecnico-impresoras-hp-medellin", highlight: true },
              { label: "Servicio técnico Brother", href: "/servicio-tecnico-impresoras-brother-medellin", highlight: true },
              { label: "Destape de cabezales", href: "/destape-cabezales-impresoras" },
              { label: "Almohadillas Epson", href: "/reset-almohadillas-epson" },
              { label: "Error 5B00 Canon", href: "/error-5b00-canon" },
              { label: "No imprime color", href: "/impresora-no-imprime-color" },
              { label: "Impresora sin WiFi", href: "/impresora-no-conecta-wifi" },
              { label: "No jala papel", href: "/impresora-no-jala-papel" },
              { label: "No reconoce cartucho", href: "/impresora-no-reconoce-cartucho-tinta" },
              { label: "Láser con manchas o rayas", href: "/impresora-laser-imprime-manchas-rayas" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.highlight
                    ? "text-xs font-bold text-white bg-brand-blue/25 border border-blue-500/40 hover:border-blue-400 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
                    : "text-xs font-semibold text-slate-200 hover:text-white bg-slate-950/80 border border-slate-700 hover:border-slate-500 px-3.5 py-2 rounded-xl transition inline-flex items-center gap-1"
                }
              >
                <span>{item.label}</span>
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
