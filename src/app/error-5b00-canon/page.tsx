import type { Metadata } from "next";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";
import { SITE_CONFIG } from "@/config/site";
import { ERROR_5B00_CANON_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Error 5B00 en Canon: qué significa | C&C Especialistas",
  description:
    "¿Tu impresora Canon muestra el error 5B00 o 5B02 por absorbente de tinta lleno? Conoce qué significa, por qué evitar programas dudosos sin revisar el absorbente físico y cómo diagnosticarlo en Medellín.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/error-5b00-canon`,
  },
  openGraph: {
    title: "Error 5B00 en Canon: qué significa | C&C Especialistas",
    description:
      "Explicación prudente del error 5B00 y 5B02 en impresoras Canon MegaTank y PIXMA en Medellín y el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/error-5b00-canon`,
  },
};

export default function Error5B00CanonPage() {
  return (
    <GuidePageTemplate
      slug="/error-5b00-canon"
      breadcrumbName="Error 5B00 en Canon"
      badgeText="Guía Técnica Canon"
      h1Title="Canon con error 5B00 o absorbente lleno"
      directAnswer="En muchas impresoras Canon (incluidas líneas MegaTank y PIXMA), los códigos 5B00 y 5B02 indican que el contador interno del absorbente de tinta residual llegó a su límite programado y el equipo bloquea la impresión como protección frente a derrames. No es prudente aplicar programas descargados de internet sin inspeccionar primero el estado físico del absorbente ni confirmar la compatibilidad del modelo en diagnóstico técnico."
      articleHeadline="Error 5B00 o 5B02 en impresoras Canon: qué significa y cómo atender el absorbente de tinta con seguridad"
      articleDescription="Guía prudente sobre el error 5B00 y 5B02 en impresoras Canon en Medellín y el Valle de Aburrá: causas, riesgos de herramientas no verificadas y diagnóstico en taller."
      serviceName="Diagnóstico y Atención de Error 5B00 / 5B02 en Impresoras Canon"
      serviceDescription="Inspección del absorbente de tinta residual y atención técnica según modelo para impresoras Canon con error 5B00 o 5B02 en Medellín y el Valle de Aburrá."
      whatsappText="Hola C&C Especialistas, mi impresora Canon muestra error 5B00 o 5B02. Te comparto el modelo exacto, el código en pantalla, mi municipio y foto de la pantalla o luces:"
      whatsappButtonLabel="Enviar modelo Canon y foto del error por WhatsApp"
      whatsappChecklist={[
        "1. Modelo exacto Canon",
        "2. Código exacto (5B00 / 5B02)",
        "3. Foto de pantalla o luces",
        "4. Tu municipio",
      ]}
      stepsSectionBadge="Explicación Prudente"
      stepsSectionTitle="Cómo abordamos el error 5B00 o 5B02 en nuestro taller"
      stepsSectionSubtitle="Cada serie Canon maneja su depósito de tinta residual de manera distinta; primero evaluamos el equipo físicamente antes de cotizar."
      steps={[
        {
          title: "1. Verificación del código y del modelo exacto",
          description:
            "Confirmamos si el código corresponde al contador del absorbente de tinta (5B00 / 5B02) o si existen alertas combinadas de cabezal o mecánica antes de realizar cualquier intervención.",
        },
        {
          title: "2. Inspección física del absorbente de tinta",
          description:
            "Revisamos el estado real de las esponjas o caja de mantenimiento del equipo para comprobar su nivel de saturación y evitar derrames internos de tinta al volver a imprimir.",
        },
        {
          title: "3. Procedimiento técnico acorde al modelo y pruebas",
          description:
            "Con tu aprobación previa del presupuesto, realizamos la limpieza o sustitución del absorbente y el procedimiento técnico correspondiente al modelo, validando el funcionamiento antes de entregar.",
        },
      ]}
      warningBlock={{
        title: "Por qué evitar herramientas de reinicio dudosas en casa",
        subtitle:
          "En internet circulan utilidades y secuencias de botones que pueden agravar el daño en impresoras Canon:",
        items: [
          "Ejecutar software no verificado o incompatible puede bloquear de forma permanente la placa lógica del equipo.",
          "Reiniciar un contador sin inspeccionar ni atender el absorbente físico saturado puede causar desbordes de tinta dentro de la impresora.",
          "Repetir combinaciones de botones sin conocer el estado real del equipo no resuelve la acumulación física de tinta residual.",
        ],
      }}
      workshopTitle="¿Cuándo llevar tu impresora Canon al taller en Santa Cruz?"
      workshopItems={[
        "La pantalla o el computador muestra código 5B00, 5B02 o el mensaje de absorbente de tinta casi lleno / lleno.",
        "Las luces de encendido y alarma parpadean en secuencia y el equipo ya no permite imprimir.",
        "Notas manchas de tinta en la base o detrás de la impresora.",
        "Quieres confirmar con diagnóstico honesto si conviene reparar el equipo antes de gastar en intentos riesgosos.",
      ]}
      serviceRequestId="solicitar-error-5b00-canon"
      defaultBrandModel="Canon "
      defaultIssue="Error 5B00 / 5B02 (absorbente de tinta lleno)"
      serviceRequestHeading="Solicitar diagnóstico por error 5B00 en Canon"
      serviceRequestSubheading="Indícanos el modelo Canon, el código exacto y tu municipio para abrir WhatsApp con el mensaje listo y adjuntar foto de la pantalla o luces."
      faqs={ERROR_5B00_CANON_FAQS}
      internalLinks={[
        {
          label: "Servicio técnico Canon",
          href: "/servicio-tecnico-impresoras-canon-medellin",
          colorClass: "text-rose-300 hover:text-rose-200",
        },
        {
          label: "Reparación de impresoras",
          href: "/servicios/reparacion-impresoras",
          colorClass: "text-emerald-400 hover:text-emerald-300",
        },
        {
          label: "Destape de cabezales",
          href: "/destape-cabezales-impresoras",
          colorClass: "text-cyan-400 hover:text-cyan-300",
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
