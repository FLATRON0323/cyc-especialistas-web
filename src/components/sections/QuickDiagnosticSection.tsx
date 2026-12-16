"use client";
import { useState, useId } from "react";
import { CheckCircle2, MessageCircle, ArrowRight, Sparkles, Shield } from "lucide-react";
import {
  SITE_CONFIG,
  VALLE_DE_ABURRA_MUNICIPALITIES,
  buildWhatsAppUrl,
} from "@/config/site";

const PREFERRED_CHANNELS = [
  "Taller (Santa Cruz, Medellín)",
  "Domicilio ($90.000–$120.000 según caso)",
  "Recogida programada",
  "Videollamada",
  "No sé / necesito orientación",
] as const;

export default function QuickDiagnosticSection() {
  const uid = useId();
  const [device, setDevice] = useState("impresora_tinta");
  const [issue, setIssue] = useState("cabezal");
  const [location, setLocation] = useState<string>("Medellín");
  const [brandModel, setBrandModel] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [channel, setChannel] = useState<string>(PREFERRED_CHANNELS[0]);
  const [customerName, setCustomerName] = useState("");

  const issuesByDevice: Record<string, { id: string; label: string; solution: string }[]> = {
    impresora_tinta: [
      {
        id: "cabezal",
        label: "Líneas blancas / cabezal tapado",
        solution:
          "Evaluación de inyectores, limpieza especializada de cabezal y purga del sistema de tinta continua tras diagnóstico.",
      },
      {
        id: "almohadillas",
        label: "Bloqueo por fin de vida de almohadillas",
        solution:
          "Cambio físico de esponjas receptoras y reinicio del contador de almohadillas según modelo.",
      },
      {
        id: "atasco",
        label: "Atasco constante de papel / no jala hojas",
        solution:
          "Revisión, limpieza o reemplazo de rodillos de arrastre y sensores de papel según diagnóstico.",
      },
      {
        id: "luces",
        label: "Luces parpadean / error general",
        solution:
          "Diagnóstico técnico de mecanismo, encoders, sensores y placa para definir el presupuesto antes de reparar.",
      },
    ],
    impresora_laser: [
      {
        id: "manchas",
        label: "Hojas salen manchadas o con rayas negras",
        solution:
          "Revisión de unidad fusora, filmina, rodillo de presión y estado del cartucho de tóner o unidad de imagen.",
      },
      {
        id: "atasco_laser",
        label: "Papel se queda atascado en el fusor",
        solution:
          "Diagnóstico de unidad fusora, engranajes, sensores de paso y rodillos de alimentación.",
      },
      {
        id: "toner",
        label: "No reconoce tóner / impresión muy clara",
        solution:
          "Revisión de contactos, unidad de tóner y componentes internos para cotizar reparación o suministro.",
      },
    ],
    computador: [
      {
        id: "lento",
        label: "Computador lento al encender o abrir programas",
        solution:
          "Diagnóstico de disco y memoria para mantenimiento preventivo o actualización con disco sólido (SSD) y RAM.",
      },
      {
        id: "apaga",
        label: "Se sobrecalienta o se apaga trabajando",
        solution:
          "Mantenimiento preventivo interno, limpieza de ventilación y cambio de pasta térmica.",
      },
      {
        id: "no_enciende",
        label: "No enciende o pantalla negra",
        solution:
          "Diagnóstico técnico en taller de alimentación, cargador, memoria y componentes internos.",
      },
      {
        id: "pantalla",
        label: "Pantalla dañada o bisagras sueltas",
        solution:
          "Evaluación física en taller para cotizar ajuste estructural o cambio de pantalla según disponibilidad.",
      },
    ],
    suministros: [
      {
        id: "tintas_toner",
        label: "Cotizar tintas, tóner o repuestos",
        solution:
          "Verificamos compatibilidad según marca y modelo, aclarando siempre si la opción cotizada es original o genérica.",
      },
      {
        id: "empresa",
        label: "Soporte para oficina o varios equipos",
        solution:
          "Coordinamos revisión en taller o visita programada en el Valle de Aburrá según cantidad de equipos y ubicación.",
      },
    ],
  };

  const currentIssues = issuesByDevice[device] || issuesByDevice.impresora_tinta;
  const selectedIssueData = currentIssues.find((i) => i.id === issue) || currentIssues[0];

  const deviceNames: Record<string, string> = {
    impresora_tinta: "Impresora de tinta continua (Epson / Canon / HP / Brother)",
    impresora_laser: "Impresora láser (HP / Brother / Kyocera / Ricoh / Samsung / Lexmark)",
    computador: "Computador o portátil Windows",
    suministros: "Suministro, repuesto o atención para empresa",
  };

  const waLines = [
    "Hola C&C Especialistas, usé el Diagnóstico Preliminar en la web:",
    `- Tipo de equipo / solicitud: ${deviceNames[device]}`,
    brandModel.trim() ? `- Marca y modelo: ${brandModel.trim()}` : null,
    `- Falla o necesidad: ${selectedIssueData.label}`,
    `- Municipio: ${location}`,
    neighborhood.trim() ? `- Barrio / sector: ${neighborhood.trim()}` : null,
    `- Canal preferido: ${channel}`,
    customerName.trim() ? `- Nombre: ${customerName.trim()}` : null,
    "Envío foto por este chat si hace falta.",
  ].filter(Boolean);

  const whatsappUrl = buildWhatsAppUrl(waLines.join("\n"));

  return (
    <section
      id="cotizador"
      className="py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden border-t border-slate-800"
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} className="text-brand-accent" aria-hidden="true" />
            Cotizador y Diagnóstico Preliminar
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Diagnóstico Preliminar y solicitud por{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-emerald-400">
              WhatsApp
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-base md:text-lg">
            Selecciona tu equipo, síntoma y municipio del Valle de Aburrá para recibir orientación
            inicial. El diagnóstico completo en taller inicia desde $40.000 (abonable al costo
            final de la reparación).
          </p>
        </div>

        {/* Wizard Container */}
        <div className="max-w-4xl mx-auto bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* Step 1: Device */}
          <div className="mb-8">
            <p className="block text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              1. Selecciona tu tipo de equipo o solicitud:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { id: "impresora_tinta", label: "Impresora Tinta Continua" },
                { id: "impresora_laser", label: "Impresora Láser" },
                { id: "computador", label: "Computador / Portátil" },
                { id: "suministros", label: "Suministros / Empresa" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setDevice(opt.id);
                    setIssue(issuesByDevice[opt.id][0].id);
                  }}
                  aria-pressed={device === opt.id}
                  className={`p-4 rounded-2xl text-left border text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                    device === opt.id
                      ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-600/30 ring-2 ring-blue-400/50"
                      : "bg-slate-900/60 text-slate-300 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Issue */}
          <div className="mb-8">
            <p className="block text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              2. ¿Cuál es el síntoma o necesidad principal?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentIssues.map((iss) => (
                <button
                  key={iss.id}
                  type="button"
                  onClick={() => setIssue(iss.id)}
                  aria-pressed={issue === iss.id}
                  className={`p-4 rounded-2xl text-left border text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    issue === iss.id
                      ? "bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-600/20 ring-2 ring-emerald-400/50"
                      : "bg-slate-900/60 text-slate-300 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {iss.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Location (9 Valle de Aburrá municipalities) */}
          <div className="mb-8">
            <p className="block text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              3. Tu municipio en el Valle de Aburrá:
            </p>
            <div className="flex flex-wrap gap-2">
              {VALLE_DE_ABURRA_MUNICIPALITIES.map((mun) => (
                <button
                  key={mun}
                  type="button"
                  onClick={() => setLocation(mun)}
                  aria-pressed={location === mun}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                    location === mun
                      ? "bg-brand-accent text-slate-950 border-brand-accent shadow"
                      : "bg-slate-900/80 text-slate-300 border-slate-700 hover:text-white hover:border-slate-500"
                  }`}
                >
                  {mun}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Optional Details for faster WhatsApp triage */}
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`${uid}-brand`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
              >
                Marca y modelo (opcional)
              </label>
              <input
                id={`${uid}-brand`}
                type="text"
                value={brandModel}
                onChange={(e) => setBrandModel(e.target.value)}
                placeholder="Ej: Epson L3250, HP LaserJet, portátil Asus"
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </div>

            <div>
              <label
                htmlFor={`${uid}-neighborhood`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
              >
                Barrio o sector (opcional)
              </label>
              <input
                id={`${uid}-neighborhood`}
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="Ej: Santa Cruz, Laureles, Niquía..."
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </div>

            <div>
              <label
                htmlFor={`${uid}-channel`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
              >
                Canal preferido
              </label>
              <select
                id={`${uid}-channel`}
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
              >
                {PREFERRED_CHANNELS.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`${uid}-name`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
              >
                Tu nombre (opcional)
              </label>
              <input
                id={`${uid}-name`}
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Cómo te llamamos"
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </div>
          </div>

          {/* Result Card */}
          <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-400">
                <CheckCircle2 size={16} aria-hidden="true" />
                Orientación de Diagnóstico Preliminar:
              </div>
              <p className="text-white text-base sm:text-lg font-bold leading-snug">
                {selectedIssueData.solution}
              </p>
              <div className="space-y-1 pt-1 text-xs text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-white">Diagnóstico completo en taller:</strong> desde
                  $40.000 COP, abonable al costo final de la reparación.
                </p>
                <p>
                  <strong className="text-white">Domicilio:</strong> $90.000–$120.000 COP según
                  complejidad, equipo y ubicación.
                </p>
              </div>
            </div>

            <div className="shrink-0 w-full md:w-auto flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-extrabold px-7 py-4 rounded-xl shadow-xl shadow-green-600/20 hover:scale-[1.02] transition-all text-sm uppercase tracking-wider"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Enviar por WhatsApp</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl("Hola C&C Especialistas, necesito orientación por WhatsApp.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-xs text-slate-400 hover:text-white underline"
              >
                O escribir directo al {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-400 flex items-center gap-2">
            <Shield size={14} className="text-emerald-400 shrink-0" aria-hidden="true" />
            Al continuar se abre WhatsApp con el mensaje listo. Esta página no guarda tus datos.
          </p>
        </div>
      </div>
    </section>
  );
}
