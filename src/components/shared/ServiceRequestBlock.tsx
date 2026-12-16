"use client";
import { useState, useId } from "react";
import { MessageCircle, Shield, ArrowRight } from "lucide-react";
import {
  SITE_CONFIG,
  VALLE_DE_ABURRA_MUNICIPALITIES,
  ValleDeAburraMunicipality,
  buildWhatsAppUrl,
} from "@/config/site";

const DEVICE_TYPES = [
  "Impresora",
  "Computador / portátil",
  "Suministro",
  "Empresa",
  "Web / software",
  "Otro",
] as const;

const PREFERRED_CHANNELS = [
  "Taller (Santa Cruz, Medellín)",
  "Domicilio",
  "Recogida programada",
  "Videollamada",
  "No sé / necesito orientación",
] as const;

interface ServiceRequestBlockProps {
  defaultMunicipality?: ValleDeAburraMunicipality;
  defaultDeviceType?: (typeof DEVICE_TYPES)[number];
  defaultChannel?: (typeof PREFERRED_CHANNELS)[number];
  defaultBrandModel?: string;
  defaultIssue?: string;
  heading?: string;
  subheading?: string;
  id?: string;
  variant?: "dark" | "light";
}

export default function ServiceRequestBlock({
  defaultMunicipality = "Medellín",
  defaultDeviceType = "Impresora",
  defaultChannel = PREFERRED_CHANNELS[0],
  defaultBrandModel = "",
  defaultIssue = "",
  heading = "Solicitar servicio por WhatsApp",
  subheading = "Cuéntanos brevemente tu equipo, falla y municipio para abrir WhatsApp con el mensaje listo. Diagnóstico en taller desde $40.000 (abonable al costo final) y domicilio entre $90.000 y $120.000 según caso.",
  id = "solicitar-servicio",
  variant = "dark",
}: ServiceRequestBlockProps) {
  const uid = useId();
  const [deviceType, setDeviceType] = useState<string>(defaultDeviceType);
  const [brandModel, setBrandModel] = useState(defaultBrandModel);
  const [issue, setIssue] = useState(defaultIssue);
  const [municipality, setMunicipality] = useState<string>(defaultMunicipality);
  const [neighborhood, setNeighborhood] = useState("");
  const [channel, setChannel] = useState<string>(defaultChannel);
  const [customerName, setCustomerName] = useState("");

  const isDark = variant === "dark";

  const messageLines = [
    "Hola C&C Especialistas, solicito orientación para servicio técnico:",
    `- Tipo de equipo / solicitud: ${deviceType}`,
    brandModel.trim() ? `- Marca / modelo o referencia: ${brandModel.trim()}` : null,
    issue.trim() ? `- Falla o necesidad: ${issue.trim()}` : null,
    `- Municipio: ${municipality}`,
    neighborhood.trim() ? `- Barrio / sector: ${neighborhood.trim()}` : null,
    `- Canal preferido: ${channel}`,
    customerName.trim() ? `- Nombre: ${customerName.trim()}` : null,
    "Envío foto por este chat si hace falta.",
  ].filter(Boolean);

  const whatsappUrl = buildWhatsAppUrl(messageLines.join("\n"));
  const directFallbackUrl = buildWhatsAppUrl(
    `Hola C&C Especialistas, necesito servicio técnico en ${municipality}. Envío foto por este chat si hace falta.`
  );

  const inputClass = isDark
    ? "w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue"
    : "w-full rounded-xl bg-white border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue";

  const labelClass = isDark
    ? "block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
    : "block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2";

  return (
    <section
      id={id}
      className={
        isDark
          ? "py-16 bg-slate-950 border-y border-slate-800 text-white"
          : "py-16 bg-slate-50 border-y border-slate-200 text-slate-900"
      }
    >
      <div className="max-w-4xl mx-auto px-6">
        <div
          className={
            isDark
              ? "rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl"
              : "rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-lg"
          }
        >
          <div className="mb-8 space-y-2">
            <h2
              className={
                isDark
                  ? "text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
                  : "text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
              }
            >
              {heading}
            </h2>
            <p className={isDark ? "text-slate-300 text-sm sm:text-base" : "text-slate-600 text-sm sm:text-base"}>
              {subheading}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappUrl, "_blank", "noopener,noreferrer");
            }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor={`${uid}-device`} className={labelClass}>
                  Tipo de equipo o solicitud
                </label>
                <select
                  id={`${uid}-device`}
                  value={deviceType}
                  onChange={(e) => setDeviceType(e.target.value)}
                  className={inputClass}
                >
                  {DEVICE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${uid}-brand`} className={labelClass}>
                  Marca y modelo o referencia
                </label>
                <input
                  id={`${uid}-brand`}
                  type="text"
                  value={brandModel}
                  onChange={(e) => setBrandModel(e.target.value)}
                  placeholder="Ej: Epson L3250, HP LaserJet, portátil Lenovo..."
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor={`${uid}-issue`} className={labelClass}>
                Falla o necesidad
              </label>
              <textarea
                id={`${uid}-issue`}
                rows={3}
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                placeholder="Ej: imprime con líneas, aviso de almohadillas, portátil lento o cotización de tinta/tóner"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor={`${uid}-municipality`} className={labelClass}>
                  Municipio (Valle de Aburrá)
                </label>
                <select
                  id={`${uid}-municipality`}
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  className={inputClass}
                >
                  {VALLE_DE_ABURRA_MUNICIPALITIES.map((mun) => (
                    <option key={mun} value={mun}>
                      {mun}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${uid}-neighborhood`} className={labelClass}>
                  Barrio o sector
                </label>
                <input
                  id={`${uid}-neighborhood`}
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Ej: Santa Cruz, Laureles, Niquía, Zúñiga..."
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor={`${uid}-channel`} className={labelClass}>
                  Canal preferido
                </label>
                <select
                  id={`${uid}-channel`}
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className={inputClass}
                >
                  {PREFERRED_CHANNELS.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${uid}-name`} className={labelClass}>
                  Nombre (opcional)
                </label>
                <input
                  id={`${uid}-name`}
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Tu nombre"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-7 py-4 rounded-xl text-sm transition-colors shadow-lg shadow-emerald-600/20"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Abrir WhatsApp con mi solicitud</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a
                href={directFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isDark
                    ? "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors"
                    : "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 transition-colors"
                }
              >
                Escribir directo al {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            <p
              className={
                isDark
                  ? "text-xs text-slate-400 flex items-center gap-2 pt-1"
                  : "text-xs text-slate-500 flex items-center gap-2 pt-1"
              }
            >
              <Shield size={14} className="text-emerald-500 shrink-0" aria-hidden="true" />
              Al continuar se abre WhatsApp con el mensaje listo. Esta página no guarda tus datos.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
