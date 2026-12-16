import { MessageSquare, PackageOpen, Wrench, FileSearch, Banknote, CheckCircle2 } from "lucide-react";

export default function WorkProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Escríbenos",
      desc: "Cuéntanos equipo, falla y municipio por WhatsApp",
      icon: <MessageSquare size={20} aria-hidden="true" />,
    },
    {
      num: "02",
      title: "Diagnóstico",
      desc: "Taller desde $40.000 (abonable) o domicilio",
      icon: <FileSearch size={20} aria-hidden="true" />,
    },
    {
      num: "03",
      title: "Cotización clara",
      desc: "Presupuesto detallado antes de intervenir",
      icon: <Banknote size={20} aria-hidden="true" />,
    },
    {
      num: "04",
      title: "Tu aprobación",
      desc: "Solo reparamos si autorizas el valor",
      icon: <CheckCircle2 size={20} aria-hidden="true" />,
    },
    {
      num: "05",
      title: "Intervención",
      desc: "Ejecutamos el mantenimiento o arreglo aprobado",
      icon: <Wrench size={20} aria-hidden="true" />,
    },
    {
      num: "06",
      title: "Pruebas y entrega",
      desc: "Validamos el funcionamiento antes de entregar",
      icon: <PackageOpen size={20} aria-hidden="true" />,
    },
  ];

  return (
    <section id="proceso" className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-blue font-black tracking-widest text-sm uppercase bg-blue-100 px-4 py-1 rounded-full">
            Proceso Transparente
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-6 tracking-tight">
            Cómo trabajamos paso a paso
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Un flujo claro desde el primer mensaje hasta la entrega probada de tu equipo.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 md:gap-8 relative">
          <div
            className="hidden lg:block absolute top-[44px] left-[10%] w-[80%] h-[2px] bg-gradient-to-r from-brand-blue/20 via-brand-blue/50 to-brand-whatsapp/50 z-0"
            aria-hidden="true"
          />

          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center relative z-10 group">
              <div
                className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-bold text-xl shadow-xl transition-all duration-300 mb-5 ${
                  idx === 5
                    ? "bg-brand-whatsapp text-white shadow-green-500/30"
                    : "bg-white border text-brand-blue border-gray-100 shadow-brand-blue/10"
                } group-hover:scale-105`}
              >
                {step.icon}
                <span className="text-xs mt-1 opacity-70">{step.num}</span>
              </div>
              <h3 className="font-extrabold text-sm sm:text-base mb-2 text-slate-900 uppercase tracking-wide">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-[170px]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
