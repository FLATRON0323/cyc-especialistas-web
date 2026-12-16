import type { Metadata } from "next";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Mi Impresora No Imprime Color (Cian, Magenta o Amarillo): Causas y Solución | C&C Especialistas",
  description:
    "¿Tu impresora Epson, Canon o HP no imprime cian, magenta o amarillo? Conoce por qué ocurre, qué revisar primero y cuándo requiere destape o revisión en taller en Medellín.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/impresora-no-imprime-color`,
  },
  openGraph: {
    title: "Por Qué Mi Impresora No Imprime Color | Guía Técnica C&C Especialistas",
    description:
      "Causas por las que faltan el cian, magenta o amarillo en impresoras de tinta continua y cuándo acudir al taller en Medellín y el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/impresora-no-imprime-color`,
  },
};

export default function ImpresoraNoImprimeColorPage() {
  return (
    <GuidePageTemplate
      slug="/impresora-no-imprime-color"
      breadcrumbName="Impresora no imprime color"
      badgeText="Guía Técnica de Impresión"
      h1Title="¿Por qué mi impresora no imprime"
      h1Highlight="cian, magenta o amarillo?"
      directAnswer="Cuando una impresora de inyección o tanque continuo deja de imprimir uno o varios colores (cian, magenta o amarillo), la causa suele ser tinta seca en las boquillas del cabezal, aire en las mangueras o dampers, tinta en mal estado o daño eléctrico en los inyectores. Si tras una limpieza básica el patrón de prueba sigue incompleto, conviene llevarla a diagnóstico en taller antes de saturar las almohadillas con limpiezas repetidas."
      articleHeadline="Por qué una impresora no imprime color (cian, magenta o amarillo) y cuándo requiere destape o revisión de cabezal"
      articleDescription="Guía técnica sobre fallas de color en impresoras Epson, Canon, HP y Brother: aire en mangueras, obstrucción de inyectores, destape especializado y evaluación de cabezal."
      serviceName="Diagnóstico y Destape de Cabezales por Falta de Color"
      serviceDescription="Servicio técnico especializado para recuperar los colores cian, magenta y amarillo mediante purga de aire, limpieza especializada de inyectores o evaluación de cabezal."
      whatsappText="Hola C&C Especialistas, mi impresora no imprime un color. Te comparto marca, modelo, qué color falla, mi municipio y foto de la prueba de inyectores:"
      whatsappButtonLabel="Enviar foto de prueba y modelo por WhatsApp"
      whatsappChecklist={[
        "1. Foto prueba de inyectores",
        "2. Marca y modelo exacto",
        "3. Qué color falta o sale mal",
        "4. Tu municipio",
      ]}
      stepsSectionBadge="Diagnóstico Paso a Paso"
      stepsSectionTitle="Qué revisar y cuándo requiere destape o evaluación de cabezal"
      stepsSectionSubtitle="Evita repetir limpiezas automáticas consecutivas: consumen tinta y pueden llenar las almohadillas sin destapar el cabezal."
      steps={[
        {
          title: "1. Verifica niveles, válvulas y patrón de inyectores",
          description:
            "Confirma que los tanques tengan tinta suficiente y que las válvulas o tapas de aire estén abiertas según el modelo. Imprime un test de inyectores para identificar exactamente qué canal (cian, magenta o amarillo) está interrumpido.",
        },
        {
          title: "2. Cuándo requiere purga y limpieza especializada",
          description:
            "Si las líneas del color faltan de forma parcial o hay burbujas en las mangueras tras semanas sin uso, la tinta suele estar espesada en los dampers o boquillas. En taller se realiza purga controlada y limpieza con soluciones técnicas específicas.",
        },
        {
          title: "3. Cuándo se evalúa reemplazo de cabezal",
          description:
            "Si el canal no responde tras pruebas en banco, presenta mezcla interna de colores o las bobinas del cabezal están dañadas (por ejemplo, tras intentos con jeringas o líquidos inadecuados), se cotiza el reemplazo según disponibilidad del modelo.",
        },
      ]}
      workshopTitle="¿Cuándo traer tu impresora al taller en Medellín?"
      workshopItems={[
        "El test de inyectores sigue saliendo en blanco en cian, magenta o amarillo después de una o dos limpiezas normales.",
        "Observas mangueras vacías, aire en el sistema o colores mezclados en las impresiones.",
        "La impresora lleva varios meses apagada o se usó tinta incompatible o vencida.",
        "El equipo arroja error general o se apaga al intentar imprimir.",
      ]}
      serviceRequestId="solicitar-falla-color"
      defaultIssue="No imprime uno o varios colores (cian, magenta o amarillo)"
      serviceRequestHeading="Solicitar diagnóstico por falta de color"
      serviceRequestSubheading="Cuéntanos marca, modelo, qué color falta y tu municipio para abrir WhatsApp con el mensaje listo y adjuntar la foto del test de inyectores."
      faqs={[
        {
          question: "¿Sirve hacer muchas limpiezas de cabezal desde el computador?",
          answer:
            "No es recomendable repetir limpiezas seguidas: si hay tinta cristalizada o aire en las mangueras, las limpiezas en serie desperdician tinta y saturan rápidamente las almohadillas.",
        },
        {
          question: "¿Se puede recuperar un cabezal que dejó de imprimir un color por desuso?",
          answer:
            "En muchos casos sí, mediante purga controlada y limpieza especializada en taller, siempre que el cabezal no tenga daño eléctrico o ruptura interna.",
        },
        {
          question: "¿Qué pasa si el cabezal ya no tiene reparación?",
          answer:
            "En nuestro taller en Santa Cruz, Medellín, evaluamos el estado del equipo y te cotizamos la opción de reemplazo según modelo y disponibilidad antes de hacer cualquier intervención.",
        },
        {
          question: "¿Cuánto cuesta diagnosticar una impresora que no imprime color?",
          answer:
            "El diagnóstico en taller en Santa Cruz inicia desde $40.000 COP y es abonable al costo final de la reparación si apruebas el presupuesto. La visita a domicilio está entre $90.000 y $120.000 COP según complejidad, equipo y ubicación.",
        },
        {
          question: "¿Qué foto conviene enviar por WhatsApp antes de agendar?",
          answer:
            "Una foto clara de la hoja de prueba de inyectores junto con la marca, el modelo exacto de tu impresora y tu municipio en el Valle de Aburrá.",
        },
      ]}
      internalLinks={[
        { label: "Reparación de impresoras", href: "/servicios/reparacion-impresoras", colorClass: "text-emerald-400 hover:text-emerald-300" },
        { label: "Destape de cabezales", href: "/destape-cabezales-impresoras", colorClass: "text-cyan-400 hover:text-cyan-300" },
        { label: "Servicio técnico Epson", href: "/servicio-tecnico-impresoras-epson-medellin", colorClass: "text-blue-400 hover:text-blue-300" },
        { label: "Servicio técnico Canon", href: "/servicio-tecnico-impresoras-canon-medellin", colorClass: "text-rose-300 hover:text-rose-200" },
        { label: "Servicio técnico HP", href: "/servicio-tecnico-impresoras-hp-medellin", colorClass: "text-cyan-300 hover:text-cyan-200" },
        { label: "Servicio técnico Brother", href: "/servicio-tecnico-impresoras-brother-medellin", colorClass: "text-indigo-300 hover:text-indigo-200" },
        { label: "Tintas por referencia", href: "/servicios/venta-suministros", colorClass: "text-amber-300 hover:text-amber-200" },
        { label: "Medellín (Santa Cruz)", href: "/medellin", colorClass: "text-slate-200 hover:text-white" },
      ]}
    />
  );
}
