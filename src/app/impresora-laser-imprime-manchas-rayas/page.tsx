import type { Metadata } from "next";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Impresora Láser Imprime Manchas o Rayas: Causas (Fusor, Tóner, Rodillos) | C&C Especialistas",
  description:
    "¿Tu impresora láser HP, Brother, Kyocera, Ricoh, Samsung o Lexmark imprime con manchas, rayas negras o tóner suelto? Conoce cuándo es el cartucho de tóner, el tambor o la unidad fusora.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/impresora-laser-imprime-manchas-rayas`,
  },
  openGraph: {
    title: "Impresora Láser Imprime con Manchas o Rayas | Guía Técnica C&C Especialistas",
    description:
      "Identifica si las manchas o rayas en tu impresora láser vienen del tóner, el tambor de imagen, los rodillos o la unidad fusora.",
    url: `${SITE_CONFIG.domainUrl}/impresora-laser-imprime-manchas-rayas`,
  },
};

export default function ImpresoraLaserManchasRayasPage() {
  return (
    <GuidePageTemplate
      slug="/impresora-laser-imprime-manchas-rayas"
      breadcrumbName="Impresora láser con manchas o rayas"
      badgeText="Guía Técnica de Impresión Láser"
      h1Title="Impresora láser imprime con"
      h1Highlight="manchas o rayas: causas y cuándo traerla al taller"
      directAnswer="Cuando una impresora láser imprime con manchas repetitivas, fondo gris, rayas verticales o tóner que se borra al pasar el dedo, la falla suele estar en el cartucho de tóner, la unidad de tambor (drum), residuos en los rodillos o desgaste en la unidad fusora (filmina y rodillo de presión). Si el defecto continúa tras revisar o probar otro tóner en buen estado, requiere diagnóstico técnico en taller."
      articleHeadline="Por qué una impresora láser imprime con manchas o rayas: tóner, tambor, rodillos y unidad fusora"
      articleDescription="Guía técnica sobre defectos de impresión en equipos láser HP, Brother, Kyocera, Ricoh, Samsung y Lexmark: causas comunes y cuándo realizar mantenimiento de fusor o rodillos."
      serviceName="Mantenimiento y Reparación de Impresoras Láser (Fusor, Tóner y Rodillos)"
      serviceDescription="Diagnóstico técnico de impresoras láser por manchas, rayas, fijación deficiente de tóner, desgaste de filmina fusora y rodillos en Medellín y el Valle de Aburrá."
      whatsappText="Hola C&C Especialistas, mi impresora láser imprime con manchas o rayas. Te comparto marca, modelo, municipio y foto de una hoja impresa:"
      whatsappButtonLabel="Enviar foto de hoja impresa por WhatsApp"
      whatsappChecklist={[
        "1. Foto de la hoja con manchas",
        "2. Marca y modelo láser",
        "3. Si ya probaste otro tóner",
        "4. Tu municipio",
      ]}
      stepsSectionBadge="Diagnóstico por Componente"
      stepsSectionTitle="Cómo identificar si la falla viene del tóner, rodillos o unidad fusora"
      stepsSectionSubtitle="No toques la superficie fotosensible del tambor ni intentes raspar la filmina del fusor."
      steps={[
        {
          title: "1. Cartucho de tóner o tambor de imagen (drum)",
          description:
            "Rayas verticales finas, puntos que se repiten a la misma distancia o polvo suelto suelen deberse a desgaste de la cuchilla dosificadora, cilindro OPC rayado o cartucho de tóner agotado o defectuoso.",
        },
        {
          title: "2. Rodillos y ruta del papel contaminados",
          description:
            "Acumulación de polvo de tóner, restos de etiquetas adhesivas o pelusa en los rodillos de transferencia y arrastre generan manchas irregulares en el frente o reverso de la hoja.",
        },
        {
          title: "3. Desgaste en la unidad fusora",
          description:
            "Si el tóner no queda bien adherido al papel, salen marcas arrugadas o manchas negras intensas en un borde, suele haber daño en la filmina de teflón, el rodillo de presión o el sensor térmico del fusor.",
        },
      ]}
      workshopTitle="¿Cuándo traer tu impresora láser al taller?"
      workshopItems={[
        "El tóner se desprende al tocar la hoja recién impresa (falla de fijación térmica).",
        "Escuchas ruidos metálicos, chirridos o atascamientos frecuentes en la parte trasera.",
        "Las manchas o rayas persisten después de probar un cartucho de tóner en buen estado.",
        "El equipo muestra errores de temperatura o falla de fusor en el panel.",
      ]}
      serviceRequestId="solicitar-laser-manchas"
      defaultIssue="Impresora láser imprime con manchas, rayas o tóner suelto"
      serviceRequestHeading="Solicitar diagnóstico para impresora láser"
      serviceRequestSubheading="Indica marca, modelo láser y municipio para abrir WhatsApp con el mensaje listo y adjuntar foto de la hoja impresa."
      faqs={[
        {
          question: "¿Qué diferencia hay entre una falla de tóner y una falla de fusor?",
          answer:
            "Una falla de tóner o tambor suele producir líneas o puntos repetitivos sin afectar la fijación; cuando falla el fusor, el tóner puede verse corrido, poco adherido o acompañado de atascos y arrugas.",
        },
        {
          question: "¿Se puede reparar la unidad fusora sin cambiar toda la impresora?",
          answer:
            "Sí. En taller revisamos el estado de la filmina, el rodillo de presión, los bujes y sensores térmicos para cotizar el reemplazo de los componentes desgastados según referencia y disponibilidad.",
        },
        {
          question: "¿Qué marcas de impresoras láser atienden en Medellín y el Valle de Aburrá?",
          answer:
            "Atendemos HP LaserJet, Brother, Kyocera, Ricoh, Samsung y Lexmark. Cuando se requieren cartuchos de tóner o repuestos, los cotizamos por referencia y disponibilidad, aclarando siempre si la opción es original o genérica.",
        },
        {
          question: "¿Cuánto cuesta el diagnóstico de una impresora láser con manchas o rayas?",
          answer:
            "El diagnóstico en nuestro taller de Santa Cruz (Medellín) inicia desde $40.000 COP y es abonable al costo final si apruebas la reparación. La visita a domicilio está entre $90.000 y $120.000 COP según complejidad, equipo y ubicación.",
        },
        {
          question: "¿Qué foto conviene enviar por WhatsApp para agilizar la orientación?",
          answer:
            "Una foto nítida de una hoja recién impresa donde se vean las manchas o rayas, acompañada de la marca, el modelo exacto del equipo y tu municipio.",
        },
      ]}
      internalLinks={[
        { label: "Reparación de impresoras", href: "/servicios/reparacion-impresoras", colorClass: "text-emerald-400 hover:text-emerald-300" },
        { label: "Tóner por referencia", href: "/servicios/venta-suministros", colorClass: "text-amber-300 hover:text-amber-200" },
        { label: "Servicio técnico Epson", href: "/servicio-tecnico-impresoras-epson-medellin", colorClass: "text-blue-400 hover:text-blue-300" },
        { label: "Servicio técnico Canon", href: "/servicio-tecnico-impresoras-canon-medellin", colorClass: "text-rose-300 hover:text-rose-200" },
        { label: "Servicio técnico HP", href: "/servicio-tecnico-impresoras-hp-medellin", colorClass: "text-cyan-300 hover:text-cyan-200" },
        { label: "Servicio técnico Brother", href: "/servicio-tecnico-impresoras-brother-medellin", colorClass: "text-indigo-300 hover:text-indigo-200" },
        { label: "Servicio técnico Kyocera", href: "/servicio-tecnico-impresoras-kyocera-medellin", colorClass: "text-cyan-300 hover:text-cyan-200" },
        { label: "Servicio técnico Ricoh", href: "/servicio-tecnico-impresoras-ricoh-medellin", colorClass: "text-blue-300 hover:text-blue-200" },
        { label: "Servicio técnico Samsung", href: "/servicio-tecnico-impresoras-samsung-medellin", colorClass: "text-indigo-300 hover:text-indigo-200" },
        { label: "Servicio técnico Lexmark", href: "/servicio-tecnico-impresoras-lexmark-medellin", colorClass: "text-emerald-300 hover:text-emerald-200" },
        { label: "Medellín (Santa Cruz)", href: "/medellin", colorClass: "text-slate-200 hover:text-white" },
      ]}
    />
  );
}
