"use client";
import { useEffect, useState } from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

interface SeasonalNoticeBannerProps {
  startDate?: string;
  endDate?: string;
  message?: string;
  variant?: "light" | "dark";
}

function getBogotaDateIso(): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Bogota",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
}

export default function SeasonalNoticeBanner({
  startDate = SITE_CONFIG.seasonalNotice.startDate,
  endDate = SITE_CONFIG.seasonalNotice.endDate,
  message = SITE_CONFIG.seasonalNotice.message,
  variant = "light",
}: SeasonalNoticeBannerProps) {
  const [isVisible, setIsVisible] = useState<boolean>(
    () => SITE_CONFIG.lastUpdated >= startDate && SITE_CONFIG.lastUpdated <= endDate
  );

  useEffect(() => {
    const todayIso = getBogotaDateIso();
    setIsVisible(todayIso >= startDate && todayIso <= endDate);
  }, [startDate, endDate]);

  if (!isVisible) {
    return null;
  }

  const isDark = variant === "dark";

  return (
    <aside
      aria-label="Aviso de horario de fiestas"
      className={
        isDark
          ? "bg-amber-500/10 border-y border-amber-400/25 text-amber-100"
          : "bg-amber-50 border-y border-amber-200 text-amber-950"
      }
    >
      <div className="container mx-auto px-6 md:pr-64 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 text-sm leading-relaxed">
          <CalendarDays
            size={20}
            className={isDark ? "text-amber-300 shrink-0 mt-0.5" : "text-amber-700 shrink-0 mt-0.5"}
            aria-hidden="true"
          />
          <p className="font-medium">{message}</p>
        </div>
        <a
          href={buildWhatsAppUrl(
            "Hola C&C Especialistas, quiero agendar diagnóstico o recogida según disponibilidad."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isDark
              ? "shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors"
              : "shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-900 text-white hover:bg-amber-800 transition-colors"
          }
        >
          <MessageCircle size={14} aria-hidden="true" />
          Agendar por WhatsApp
        </a>
      </div>
    </aside>
  );
}
