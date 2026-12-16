import type { Metadata } from "next";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";
import { SITE_CONFIG } from "@/config/site";
import { NO_JALA_PAPEL_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Impresora no jala papel: causas y solución | C&C Especialistas",
  description:
    "¿Tu impresora no jala papel, jala varias hojas o se atasca? Conoce las causas probables, qué revisar con seguridad y qué NO hacer para no dañar rodillos ni sensores en Medellín.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/impresora-no-jala-papel`,
  },
  openGraph: {
    title: "Impresora no jala papel: causas y solución | C&C Especialistas",
    description:
      "Causas frecuentes de atascos y fallas de arrastre de papel en impresoras Epson, Canon, HP y Brother, y cuándo llevarla a diagnóstico en Medellín.",
    url: `${SITE_CONFIG.domainUrl}/impresora-no-jala-papel`,
  },
};

export default function ImpresoraNoJalaPapelPage() {
  return (
    <GuidePageTemplate
      slug="/impresora-no-jala-papel"
      breadcrumbName="Impresora no jala papel"
      badgeText="Guía Técnica de Arrastre"
      h1Title="Impresora no jala papel o se atasca"
      directAnswer="Cuando una impresora intenta tomar la hoja pero patina, jala varias hojas juntas o se atasca en el recorrido, las causas más probables son rodillos de arrastre lisos o con polvo de papel, desgaste en la almohadilla separadora, papel húmedo o de gramaje inadecuado, o un objeto pequeño dentro de la bandeja. Sin revisar físicamente el mecanismo no se puede asegurar qué pieza falla, pero evitar forzar la hoja ayuda a prevenir daños mayores."
      articleHeadline="Impresora no jala papel o se atasca: causas probables, revisiones seguras y qué evitar"
      articleDescription="Guía práctica sobre fallas de alimentación de papel y atascos frecuentes en impresoras de tinta continua y láser en Medellín y el Valle de Aburrá."
      serviceName="Reparación de Rodillos y Mecanismo de Arrastre de Papel"
      serviceDescription="Diagnóstico técnico y mantenimiento de rodillos, separadores, sensores de papel y bandejas en impresoras en Medellín y el Valle de Aburrá."
      whatsappText="Hola C&C Especialistas, mi impresora no jala papel o se atasca. Te comparto marca, modelo, tipo de papel que uso, mi municipio y foto de la bandeja o error:"
      whatsappButtonLabel="Enviar foto de bandeja y modelo por WhatsApp"
      whatsappChecklist={[
        "1. Marca y modelo exacto",
        "2. Tipo de papel utilizado",
        "3. Foto de bandeja o error",
        "4. Tu municipio",
      ]}
      stepsSectionBadge="Causas Probables y Revisiones Seguras"
      stepsSectionTitle="Qué revisar con seguridad antes de llevar la impresora al taller"
      stepsSectionSubtitle="Estas verificaciones básicas no requieren desarmar el equipo ni ponen en riesgo los sensores internos."
      steps={[
        {
          title: "1. Revisa el papel y las guías de la bandeja",
          description:
            "Retira la pila actual, airea las hojas para que no estén pegadas por humedad y prueba con papel bond seco y sin doblar. Ajusta las guías laterales sin apretar ni dejar juego excesivo.",
        },
        {
          title: "2. Inspecciona visualmente si cayó un objeto",
          description:
            "Con la impresora apagada y desconectada, ilumina suavemente la bandeja trasera o inferior para ver si cayó un clip, tapa de bolígrafo, etiqueta adhesiva o resto de hoja rota.",
        },
        {
          title: "3. Desgaste probable de rodillos o separador",
          description:
            "Si el mecanismo suena normal pero el rodillo gira sin agarrar la hoja (o arrastra varias hojas a la vez), es probable que las gomas de arrastre o el separador estén cristalizados o desgastados y requieran mantenimiento o reemplazo en taller.",
        },
      ]}
      warningBlock={{
        title: "Qué NO debes hacer cuando el papel se atasca",
        subtitle:
          "Muchos equipos llegan al taller con sensores rotos o engranajes fuera de punto por intentos apresurados de sacar una hoja:",
        items: [
          "Nunca introduzcas tijeras, cuchillos, pinzas metálicas ni destornilladores dentro de la bandeja o el carro.",
          "No tires de la hoja con fuerza brusca ni en sentido contrario al recorrido natural del papel: puede rasgarse y dejar pedazos ocultos en los sensores.",
          "No apliques aceites, cremas ni alcohol directamente sobre los rodillos sin saber su material, ya que pueden resecarlos aún más.",
          "Si el papel quedó atrapado profundamente o escuchas un golpe seco al encender, apaga el equipo y agenda revisión técnica.",
        ],
      }}
      workshopTitle="¿Cuándo llevar tu impresora al taller en Santa Cruz?"
      workshopItems={[
        "La impresora marca atasco de papel aunque no se vea ninguna hoja adentro.",
        "Patina constantemente con papel bond normal y nuevo, o jala varias hojas a la vez.",
        "Escuchas ruidos fuertes de engranajes, golpes mecánicos o la hoja sale torcida o arrugada.",
        "Cayó un objeto pequeño en la bandeja y no se puede retirar con seguridad sin desarmar el equipo.",
      ]}
      serviceRequestId="solicitar-arrastre-papel"
      defaultIssue="Impresora no jala papel o presenta atascos frecuentes"
      serviceRequestHeading="Solicitar diagnóstico por atascos o arrastre de papel"
      serviceRequestSubheading="Compártenos marca, modelo, tipo de papel y municipio para abrir WhatsApp con el mensaje listo y adjuntar foto de la bandeja o del error."
      faqs={NO_JALA_PAPEL_FAQS}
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
          label: "Reparación de impresoras",
          href: "/servicios/reparacion-impresoras",
          colorClass: "text-emerald-400 hover:text-emerald-300",
        },
        {
          label: "Mantenimiento preventivo",
          href: "/servicios/mantenimiento-impresoras",
          colorClass: "text-cyan-400 hover:text-cyan-300",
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
