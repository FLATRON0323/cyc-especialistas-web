import type { Metadata } from "next";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";
import { SITE_CONFIG } from "@/config/site";
import { WIFI_GUIDE_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Impresora no conecta a WiFi: qué revisar | C&C Especialistas",
  description:
    "¿Tu impresora no conecta a WiFi o aparece offline en Windows? Revisa banda 2.4 GHz, cambios de router, cola pausada y drivers, y conoce cuándo sirve videollamada o taller en Medellín.",
  alternates: {
    canonical: `${SITE_CONFIG.domainUrl}/impresora-no-conecta-wifi`,
  },
  openGraph: {
    title: "Impresora no conecta a WiFi: qué revisar | C&C Especialistas",
    description:
      "Checklist seguro para impresoras que no conectan a WiFi o aparecen offline, y cuándo elegir videollamada, domicilio o taller en el Valle de Aburrá.",
    url: `${SITE_CONFIG.domainUrl}/impresora-no-conecta-wifi`,
  },
};

export default function ImpresoraNoConectaWifiPage() {
  return (
    <GuidePageTemplate
      slug="/impresora-no-conecta-wifi"
      breadcrumbName="Impresora no conecta a WiFi"
      badgeText="Guía Técnica de Conectividad"
      h1Title="Impresora no conecta a WiFi o aparece offline"
      directAnswer="Cuando una impresora no conecta al WiFi o aparece como desconectada (offline) en Windows, las causas más frecuentes son la diferencia entre redes de 2.4 GHz y 5 GHz, un cambio reciente de router o contraseña, una cola de impresión pausada o controladores (drivers) desactualizados. Si la impresora enciende bien y no tiene daño físico, muchos casos se orientan por videollamada; si la tarjeta WiFi falla o requiere ajuste en varios equipos de oficina, conviene domicilio o taller."
      articleHeadline="Impresora no conecta a WiFi o aparece offline: checklist seguro y cuándo pedir videollamada o taller"
      articleDescription="Pasos seguros para revisar banda 2.4 GHz vs 5 GHz, cambios de router o clave, cola de impresión pausada y drivers en Windows."
      serviceName="Configuración y Diagnóstico de Impresoras WiFi u Offline"
      serviceDescription="Orientación por videollamada, visita a domicilio o diagnóstico en taller para impresoras que no conectan a WiFi o aparecen offline en Medellín y el Valle de Aburrá."
      whatsappText="Hola C&C Especialistas, mi impresora no conecta a WiFi o aparece offline. Te comparto marca y modelo, si hubo cambio de red/router, mi municipio y si es casa o empresa:"
      whatsappButtonLabel="Consultar falla de WiFi por WhatsApp"
      whatsappChecklist={[
        "1. Marca y modelo exacto",
        "2. Red o cambio reciente de router",
        "3. Tu municipio",
        "4. Uso en casa o empresa",
      ]}
      stepsSectionBadge="Checklist Seguro"
      stepsSectionTitle="Qué revisar antes de desinstalar todo o reiniciar de fábrica"
      stepsSectionSubtitle="Verifica estos tres puntos básicos que resuelven la mayoría de bloqueos de red en casa y oficina."
      steps={[
        {
          title: "1. Confirma banda 2.4 GHz frente a 5 GHz",
          description:
            "Muchas impresoras Epson, Canon, HP y Brother solo se conectan a redes WiFi de 2.4 GHz. Si tu router separa las redes o activó solo 5 GHz tras un cambio de operador, la impresora no encontrará el nombre de la red.",
        },
        {
          title: "2. Revisa cambios de router, clave o cola en pausa",
          description:
            "Si cambiaste la contraseña WiFi o el módem, la impresora conserva los datos anteriores. En Windows, revisa en la cola de impresión que no esté marcada la opción 'Usar impresora sin conexión' ni trabajos atascados en pausa.",
        },
        {
          title: "3. Verifica drivers y prueba conexión temporal por cable USB",
          description:
            "Un driver genérico de Windows puede perder el enlace de red tras actualizaciones. Probar temporalmente con cable USB ayuda a confirmar si la impresora imprime bien y si la falla es únicamente de red.",
        },
      ]}
      warningBlock={{
        title: "Cuándo ayuda una videollamada frente a visita a domicilio o taller",
        subtitle:
          "Elegir la modalidad correcta te ahorra traslados innecesarios y tiempos de espera:",
        items: [
          "Videollamada: útil cuando la impresora enciende sin errores físicos y necesitas reconectarla al WiFi 2.4 GHz, destrabar la cola o reinstalar drivers en Windows.",
          "Domicilio ($90.000–$120.000 según caso): recomendable si hay varios computadores en oficina compartiendo la impresora o se requiere revisión en sitio junto al router.",
          "Taller en Santa Cruz (diagnóstico desde $40.000 abonable): indicado cuando el equipo no detecta ninguna red, falla el botón o módulo WiFi interno, o presenta errores físicos adicionales.",
        ],
        ctaHref: "/domicilio-recogida-videollamada",
        ctaLabel: "Comparar videollamada, domicilio y taller",
      }}
      workshopTitle="¿Cuándo conviene solicitar revisión técnica presencial?"
      workshopItems={[
        "La impresora no muestra ninguna red WiFi cercana o el piloto de WiFi nunca enciende.",
        "Tampoco imprime conectada por cable USB o muestra códigos de error en el panel.",
        "Se desconecta constantemente cada pocos minutos incluso estando cerca del router.",
        "Necesitas dejar la impresora compartida de forma estable en varios equipos de una oficina o empresa.",
      ]}
      serviceRequestId="solicitar-wifi-impresora"
      defaultChannel="Videollamada"
      defaultIssue="Impresora no conecta a WiFi o aparece offline"
      serviceRequestHeading="Solicitar ayuda para conectar tu impresora a WiFi"
      serviceRequestSubheading="Cuéntanos marca, modelo, si cambiaste de router o clave, tu municipio y si es en casa o empresa para orientarte por WhatsApp."
      faqs={WIFI_GUIDE_FAQS}
      internalLinks={[
        {
          label: "Videollamada, domicilio y taller",
          href: "/domicilio-recogida-videollamada",
          colorClass: "text-cyan-400 hover:text-cyan-300",
        },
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
          label: "Medellín (Santa Cruz)",
          href: "/medellin",
          colorClass: "text-slate-200 hover:text-white",
        },
      ]}
    />
  );
}
