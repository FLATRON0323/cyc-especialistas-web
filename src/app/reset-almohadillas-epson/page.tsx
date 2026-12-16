import type { Metadata } from "next";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";
import { SITE_CONFIG } from "@/config/site";
import { RESET_ALMOHADILLAS_EPSON_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Almohadillas Epson llenas: luces y solución | C&C Especialistas",
  description:
    "¿Tu impresora Epson parpadea luces por almohadillas al final de su vida útil? Conoce por qué no conviene solo reiniciar el contador sin revisar las esponjas. Diagnóstico en taller desde $40.000 abonable.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/reset-almohadillas-epson`,
  },
  openGraph: {
    title: "Almohadillas Epson llenas: luces y solución | C&C Especialistas",
    description:
      "Revisión física de almohadillas y reinicio del contador según modelo para impresoras Epson EcoTank en Medellín y el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/reset-almohadillas-epson`,
  },
};

export default function ResetAlmohadillasPage() {
  return (
    <GuidePageTemplate
      slug="/reset-almohadillas-epson"
      breadcrumbName="Almohadillas Epson"
      badgeText="Guía Técnica Epson"
      h1Title="Epson con luces parpadeando por almohadillas"
      directAnswer="Cuando una impresora Epson bloquea la impresión y parpadean sus luces con el aviso de almohadillas al final de su vida útil, el contador interno llegó al límite estimado de tinta residual. Reiniciar el contador sin revisar ni atender las esponjas físicas saturadas expone al equipo a derrames internos de tinta y daños en la tarjeta electrónica. En taller revisamos el estado real de las almohadillas y ejecutamos el procedimiento seguro según el modelo."
      articleHeadline="Almohadillas Epson llenas: por qué parpadean las luces y cómo atenderlas sin riesgo de derrame"
      articleDescription="Guía prudente sobre el aviso de almohadillas al final de su vida útil en impresoras Epson EcoTank en Medellín y el Valle de Aburrá."
      serviceName="Cambio y Mantenimiento de Almohadillas de Tinta Epson"
      serviceDescription="Inspección física, limpieza o reemplazo de almohadillas absorbentes y reinicio del contador según modelo para impresoras Epson en Medellín y el Valle de Aburrá."
      whatsappText="Hola C&C Especialistas, mi impresora Epson tiene luces parpadeando por almohadillas. Te comparto el modelo exacto, mi municipio y foto de las luces o mensaje:"
      whatsappButtonLabel="Enviar foto de luces y modelo por WhatsApp"
      whatsappChecklist={[
        "1. Modelo exacto Epson",
        "2. Foto de luces o mensaje",
        "3. Tu municipio",
        "4. Taller, domicilio o recogida",
      ]}
      stepsSectionBadge="Procedimiento Prudente"
      stepsSectionTitle="Cómo atendemos el aviso de almohadillas Epson en taller"
      stepsSectionSubtitle="No nos limitamos a borrar el aviso en pantalla: revisamos el depósito físico para cuidar tu impresora."
      steps={[
        {
          title: "1. Diagnóstico del bloqueo y modelo",
          description:
            "Confirmamos que las luces parpadeando correspondan al contador de tinta residual y no a un atasco mecánico, sensor sucio o falla del carro de impresión.",
        },
        {
          title: "2. Revisión y mantenimiento físico de esponjas",
          description:
            "Extraemos el depósito de mantenimiento, evaluamos la saturación real de las almohadillas absorbentes y realizamos la limpieza o sustitución correspondiente para prevenir derrames.",
        },
        {
          title: "3. Reinicio del contador y pruebas",
          description:
            "Ejecutamos el reinicio del contador según el modelo Epson y realizamos pruebas de encendido, arrastre de papel y patrón de inyectores antes de entregar.",
        },
      ]}
      warningBlock={{
        title: "Por qué NO conviene solo reiniciar el contador sin revisar las esponjas",
        subtitle:
          "Muchos programas descargados de internet ponen el contador en cero pero dejan las esponjas llenas de tinta residual:",
        items: [
          "Al seguir imprimiendo y haciendo limpiezas, la tinta sobrante puede rebosar dentro del chasis y manchar el escritorio.",
          "La tinta derramada puede alcanzar cables, sensores o la tarjeta electrónica y provocar fallas costosas.",
          "En algunos modelos, herramientas no verificadas pueden generar bloqueos adicionales o dejar el equipo inoperativo.",
        ],
      }}
      workshopTitle="¿Cuándo llevar tu Epson al taller en Santa Cruz o pedir recogida?"
      workshopItems={[
        "Las luces de gota y papel parpadean de forma alterna o simultánea y el computador indica almohadillas al final de su vida útil.",
        "Ya se hizo un reinicio anterior hace meses sin haber revisado ni cambiado las esponjas físicas.",
        "Notas manchas de tinta en la base o parte trasera de la impresora.",
        "Además del bloqueo de almohadillas, la impresión venía saliendo con rayas o falta de color.",
      ]}
      serviceRequestId="solicitar-almohadillas-epson"
      defaultBrandModel="Epson "
      defaultIssue="Luces parpadeando / aviso de almohadillas llenas"
      serviceRequestHeading="Solicitar revisión de almohadillas Epson por WhatsApp"
      serviceRequestSubheading="Indica tu modelo Epson y municipio para abrir WhatsApp con el mensaje listo; en el chat puedes adjuntar foto de las luces parpadeando."
      faqs={RESET_ALMOHADILLAS_EPSON_FAQS}
      internalLinks={[
        {
          label: "Servicio técnico Epson",
          href: "/servicio-tecnico-impresoras-epson-medellin",
          colorClass: "text-blue-400 hover:text-blue-300",
        },
        {
          label: "Destape de cabezales",
          href: "/destape-cabezales-impresoras",
          colorClass: "text-cyan-400 hover:text-cyan-300",
        },
        {
          label: "Reparación de impresoras",
          href: "/servicios/reparacion-impresoras",
          colorClass: "text-emerald-400 hover:text-emerald-300",
        },
        {
          label: "Medellín (Santa Cruz)",
          href: "/medellin",
          colorClass: "text-slate-200 hover:text-white",
        },
        {
          label: "Bello",
          href: "/bello",
          colorClass: "text-emerald-400 hover:text-emerald-300",
        },
      ]}
    />
  );
}
