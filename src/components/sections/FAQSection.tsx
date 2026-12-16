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
  subtitle = "Respuestas directas sobre tarifas, cobertura en los 9 municipios del Valle de Aburrá y horarios.",
}: FAQSectionProps) {
  return (
    <section id="faq" className="py-14 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">{title}</h2>
          <p className="text-slate-600 mt-2 text-sm">{subtitle}</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-2.5">
          {faqs.map((faq, idx) => (
            <details key={faq.question} open={idx === 0} className="bg-white border border-slate-200 rounded-xl">
              <summary className="cursor-pointer p-4 font-bold text-slate-900 text-sm sm:text-base">
                {faq.question}
              </summary>
              <p className="px-4 pb-4 text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="text-center">
          <a
            href={buildWhatsAppUrl("Hola C&C Especialistas, tengo una pregunta sobre el servicio técnico.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm"
          >
            Consultar por WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
