"use client";
import { useState, useId } from "react";
import { HelpCircle, ChevronDown, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { HOME_FAQS, FAQItem } from "@/data/faqs";

interface FAQSectionProps {
  faqs?: FAQItem[];
  title?: string;
  subtitle?: string;
}

export default function FAQSection({
  faqs = HOME_FAQS,
  title = "Preguntas Frecuentes",
  subtitle = "Respuestas directas sobre tarifas, cobertura en los 9 municipios del Valle de Aburrá, horarios y alcance del servicio.",
}: FAQSectionProps) {
  const uid = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-slate-50 relative border-t border-gray-100 overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="bg-blue-100 text-brand-blue px-4 py-1.5 text-xs font-black rounded-full uppercase tracking-widest mb-4 inline-block">
            Resolviendo Dudas
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-2 tracking-tight">
            {title}
          </h2>
          <p className="text-gray-600 mt-4 text-base sm:text-lg">{subtitle}</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `${uid}-faq-btn-${idx}`;
            const panelId = `${uid}-faq-panel-${idx}`;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => handleToggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-center justify-between p-6 text-left font-bold text-slate-900 hover:text-brand-blue transition-colors gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-inset"
                  >
                    <span className="flex items-center gap-3 text-base md:text-lg">
                      <HelpCircle className="text-brand-blue shrink-0" size={20} aria-hidden="true" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-slate-400 shrink-0 transform transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-brand-blue" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-200 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-6 pt-4 border-t border-slate-100 text-slate-600 text-sm md:text-base leading-relaxed bg-slate-50/50">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <p className="text-slate-600 font-medium mb-4">
            ¿Tienes otra duda o prefieres consultarnos directamente con el modelo de tu equipo?
          </p>
          <a
            href={buildWhatsAppUrl(
              "Hola C&C Especialistas, tengo una pregunta sobre el servicio técnico."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-brand-whatsapp to-green-500 text-white px-7 py-4 rounded-xl font-bold shadow-xl shadow-green-500/20 hover:scale-[1.02] transition-all"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
