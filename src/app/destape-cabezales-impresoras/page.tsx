import type { Metadata } from "next";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";
import { SITE_CONFIG } from "@/config/site";
import { DESTAPE_CABEZALES_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Destape de cabezales de impresora en Medellín | C&C Especialistas",
  description:
    "Servicio técnico de destape y limpieza de cabezales para Epson EcoTank, Canon MegaTank, HP y Brother en Medellín y el Valle de Aburrá. Diagnóstico en taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/destape-cabezales-impresoras`,
  },
  openGraph: {
    title: "Destape de cabezales de impresora en Medellín | C&C Especialistas",
    description:
      "Cuándo detener las limpiezas profundas en casa y cómo evaluamos un cabezal tapado en nuestro taller de Santa Cruz, Medellín.",
    url: `${SITE_CONFIG.domainUrl}/destape-cabezales-impresoras`,
  },
};

export default function DestapeCabezalesPage() {
  return (
    <GuidePageTemplate
      slug="/destape-cabezales-impresoras"
      breadcrumbName="Destape de cabezales"
      badgeText="Guía Técnica de Inyectores"
      h1Title="Destape de cabezales cuando no imprime bien"
      directAnswer="Si tu impresora imprime con rayas blancas, textos incompletos, colores faltantes o saca hojas en blanco pese a tener tinta en los tanques, es probable que exista tinta espesada en las boquillas o aire en las mangueras. Después de una o dos limpiezas básicas sin mejoría, no conviene seguir ejecutando limpiezas profundas en casa: el diagnóstico en taller permite confirmar si el cabezal es recuperable mediante lavado especializado o si requiere cotizar reemplazo según modelo."
      articleHeadline="Destape de cabezales de impresora: cuándo detener las limpiezas en casa y cómo se evalúa en taller"
      articleDescription="Guía práctica sobre cabezales tapados en impresoras Epson EcoTank, Canon MegaTank, HP Smart Tank y Brother en Medellín y el Valle de Aburrá."
      serviceName="Destape y Limpieza de Cabezales de Impresoras"
      serviceDescription="Evaluación técnica, purga de mangueras y limpieza especializada de cabezales e inyectores en Medellín y el Valle de Aburrá."
      whatsappText="Hola C&C Especialistas, mi impresora tiene el cabezal tapado o imprime con rayas. Te envío marca, modelo, municipio y foto de la prueba de inyectores:"
      whatsappButtonLabel="Enviar foto de prueba de inyectores por WhatsApp"
      whatsappChecklist={[
        "1. Foto prueba de inyectores",
        "2. Marca y modelo exacto",
        "3. Tiempo que lleva fallando",
        "4. Tu municipio",
      ]}
      stepsSectionBadge="Protocolo de Taller"
      stepsSectionTitle="Cómo evaluamos y destapamos un cabezal en C&C Especialistas"
      stepsSectionSubtitle="Evitamos inyectar líquidos caseros a presión que puedan romper las membranas internas del cabezal."
      steps={[
        {
          title: "1. Revisión de flujo y estado del cabezal",
          description:
            "Verificamos niveles, mangueras con aire, dampers y la respuesta del cabezal para descartar daño eléctrico antes de intervenir.",
        },
        {
          title: "2. Purga controlada y limpieza especializada",
          description:
            "Cuando la obstrucción es recuperable, aplicamos limpieza con soluciones técnicas adecuadas y purga controlada para remover tinta seca sin dañar los inyectores.",
        },
        {
          title: "3. Prueba de inyectores y validación",
          description:
            "Realizamos pruebas de patrón de boquillas y calidad de impresión antes de entregar. Si el cabezal presenta daño irreversible, te cotizamos la opción de reemplazo según disponibilidad del modelo.",
        },
      ]}
      warningBlock={{
        title: "Cuándo NO seguir haciendo limpiezas profundas en casa",
        subtitle:
          "Repetir limpiezas intensivas desde el computador suele empeorar el problema en lugar de resolverlo:",
        items: [
          "Si tras 1 o 2 limpiezas normales el test de inyectores no mejora, la obstrucción o entrada de aire requiere revisión técnica.",
          "Cada limpieza profunda consume mucha tinta y llena rápidamente las almohadillas de desecho.",
          "Forzar ciclos seguidos puede recalentar inyectores secos y reducir las probabilidades de recuperar el cabezal.",
          "No uses alcohol, limpiavidrios ni jeringas a presión sobre el cabezal: pueden provocar cortos internos o mezcla de colores.",
        ],
      }}
      workshopTitle="¿Cuándo traer tu impresora al taller en Santa Cruz?"
      workshopItems={[
        "La prueba de inyectores sale cortada, con líneas faltantes o completamente en blanco en uno o varios colores.",
        "La impresora estuvo varias semanas o meses sin imprimir y dejó de sacar tinta.",
        "Ves burbujas o tramos vacíos en las mangueras de tinta continua.",
        "Necesitas confirmar con transparencia si conviene destapar el cabezal o cotizar repuesto según tu modelo.",
      ]}
      serviceRequestId="solicitar-destape-cabezal"
      defaultIssue="Cabezal tapado / imprime con rayas o sin tinta"
      serviceRequestHeading="Solicitar diagnóstico de cabezal por WhatsApp"
      serviceRequestSubheading="Cuéntanos marca, modelo y municipio para abrir WhatsApp con el mensaje listo. Adjunta una foto de la hoja de prueba de inyectores."
      faqs={DESTAPE_CABEZALES_FAQS}
      internalLinks={[
        {
          label: "Servicio técnico Epson",
          href: "/servicio-tecnico-impresoras-epson-medellin",
          colorClass: "text-blue-400 hover:text-blue-300",
        },
        {
          label: "Servicio técnico Canon",
          href: "/servicio-tecnico-impresoras-canon-medellin",
          colorClass: "text-rose-300 hover:text-rose-200",
        },
        {
          label: "Servicio técnico HP",
          href: "/servicio-tecnico-impresoras-hp-medellin",
          colorClass: "text-cyan-300 hover:text-cyan-200",
        },
        {
          label: "Servicio técnico Brother",
          href: "/servicio-tecnico-impresoras-brother-medellin",
          colorClass: "text-indigo-300 hover:text-indigo-200",
        },
        {
          label: "No imprime color",
          href: "/impresora-no-imprime-color",
          colorClass: "text-cyan-400 hover:text-cyan-300",
        },
        {
          label: "Reparación de impresoras",
          href: "/servicios/reparacion-impresoras",
          colorClass: "text-emerald-400 hover:text-emerald-300",
        },
        {
          label: "Tintas y suministros",
          href: "/servicios/venta-suministros",
          colorClass: "text-amber-300 hover:text-amber-200",
        },
        {
          label: "Medellín (Santa Cruz)",
          href: "/medellin",
          colorClass: "text-slate-200 hover:text-white",
        },
      ]}
    />
  );
}
