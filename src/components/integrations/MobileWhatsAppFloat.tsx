"use client";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

export default function MobileWhatsAppFloat() {
  const pathname = usePathname();
  const isWebServices = pathname === "/servicios-web" || pathname === "/servicios-web/";

  const message = isWebServices
    ? "Hola C&C Software Studio, quiero cotizar una página web, redes o posicionamiento SEO local."
    : "Hola C&C Especialistas, necesito servicio técnico o cotización por WhatsApp.";

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a C&C Especialistas"
      className="md:hidden fixed bottom-4 left-4 z-[95] inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs px-4 py-3 rounded-full shadow-2xl shadow-emerald-900/40 border-2 border-white/25 transition-all"
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
