import type { FAQItem } from "@/data/faqs";

export type SupplyCategory = "tintas" | "toner";
export type SupplyVisualVariant = "ink-bottles" | "toner-cartridge" | "toner-bulk";

export interface SupplyCareTip {
  title: string;
  description: string;
}

export interface SupplyInternalLink {
  label: string;
  href: string;
  colorClass?: string;
}

export interface SupplyItem {
  slug: string;
  category: SupplyCategory;
  typeLabel: "Tinta" | "Tóner" | "Tóner por kilo";
  shortName: string;
  exactReference: string;
  supplyBrand: string;
  compatibleBrand: string;
  presentation: string;
  presentationHighlight?: string;
  priceAndAvailability: string;
  compatibleModelsNote: string;
  compatibleModelsList: string[];
  visualVariant: SupplyVisualVariant;
  visualCode: string;
  visualSubtitle: string;
  visualBadge: string;
  metaTitle: string;
  metaDescription: string;
  h1Title: string;
  h1Highlight: string;
  heroSummary: string;
  careTips: SupplyCareTip[];
  whatsappMessage: string;
  serviceSchemaName: string;
  serviceSchemaDescription: string;
  brandPageLink: SupplyInternalLink;
  failureGuideLinks: SupplyInternalLink[];
  siblingSlugs: string[];
  faqs: FAQItem[];
}

export const PRICE_AVAILABILITY_NOTICE =
  "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.";

export const SUPPLIES_DATA: SupplyItem[] = [
  {
    slug: "tinta-epson-504",
    category: "tintas",
    typeLabel: "Tinta",
    shortName: "Tinta Epson 504",
    exactReference: "Tinta Epson 504 (T504 Negro, Cian, Magenta y Amarillo)",
    supplyBrand: "Epson (original) y Premier (genérica)",
    compatibleBrand: "Impresoras Epson EcoTank compatibles con serie 504",
    presentation: "Original y genérica marca Premier (siempre declarada antes de confirmar).",
    presentationHighlight: "Original y genérica marca Premier",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Referencia orientativa para equipos EcoTank con boquilla codificada 504. Confirma el modelo exacto de tu impresora por WhatsApp antes de pedir.",
    compatibleModelsList: [
      "Epson EcoTank L4150 / L4160",
      "Epson EcoTank L4260",
      "Epson EcoTank L6161 / L6171 / L6191",
      "Epson EcoTank L6270 / L14150",
    ],
    visualVariant: "ink-bottles",
    visualCode: "EPSON 504",
    visualSubtitle: "Botellas CMYK · Original y genérica marca Premier",
    visualBadge: "Tinta continua",
    metaTitle: "Tinta Epson 504 en Medellín (Original y Premier) | C&C Especialistas",
    metaDescription:
      "Cotiza Tinta Epson 504 original y genérica marca Premier en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según color y presentación.",
    h1Title: "Tinta Epson 504",
    h1Highlight: "en Medellín y el Valle de Aburrá",
    heroSummary:
      "Cotizamos Tinta Epson 504 en presentación original y genérica marca Premier para impresoras Epson EcoTank en Medellín y los 9 municipios del Valle de Aburrá. Te orientamos para verificar compatibilidad exacta según el código impreso en los tanques de tu equipo.",
    careTips: [
      {
        title: "Verifica el número 504 en la tapa del tanque",
        description:
          "Las botellas 504 tienen boquilla codificada distinta a la serie 544 o 664. Antes de cotizar, revisa la etiqueta frontal de tu Epson EcoTank o envíanos una foto por WhatsApp.",
      },
      {
        title: "Original y genérica marca Premier siempre aclaradas",
        description:
          "Antes de confirmar tu solicitud te indicamos de forma explícita la diferencia entre Tinta Epson 504 original y genérica marca Premier para que elijas con claridad según tu uso.",
      },
      {
        title: "No mezcles tintas de distinta referencia en el mismo tanque",
        description:
          "Evita rellenar el tanque con códigos incompatibles o dejarlo llegar por debajo de la línea mínima, ya que eso introduce aire en mangueras y puede afectar los inyectores.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de Tinta Epson 504.\n- Referencia: Tinta Epson 504\n- Color(es) que necesito:\n- Presentación (Original / Genérica marca Premier):\n- Modelo de mi impresora:\n- Municipio:",
    serviceSchemaName: "Cotización de Tinta Epson 504 en Medellín y el Valle de Aburrá",
    serviceSchemaDescription:
      "Asesoría y cotización de Tinta Epson 504 en presentación original y genérica marca Premier para impresoras Epson EcoTank en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico Epson en Medellín",
      href: "/servicio-tecnico-impresoras-epson-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Impresora no imprime color",
        href: "/impresora-no-imprime-color",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Destape de cabezales",
        href: "/destape-cabezales-impresoras",
        colorClass: "text-emerald-400 hover:text-emerald-300",
      },
    ],
    siblingSlugs: ["tinta-epson-544", "tinta-epson-664"],
    faqs: [
      {
        question: "¿Qué presentaciones manejan de Tinta Epson 504?",
        answer:
          "Cotizamos Tinta Epson 504 tanto en presentación original como en genérica marca Premier. Siempre aclaramos de forma explícita cuál opción estás solicitando antes de confirmar el pedido.",
      },
      {
        question: "¿Cómo confirmo si mi impresora Epson usa tinta 504 y no 544?",
        answer:
          "Puedes revisar la etiqueta junto a los tanques de tinta de tu EcoTank o enviarnos por WhatsApp una foto del modelo de tu impresora. Así validamos compatibilidad exacta antes de cotizar.",
      },
      {
        question: "¿Cuál es el precio y la disponibilidad de la Tinta Epson 504?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Puedes cotizar botella individual (negro, cian, magenta o amarillo) o el juego de colores según lo que necesites.",
      },
      {
        question: "¿Puedo recoger la Tinta Epson 504 en el taller o coordinar entrega en el Valle de Aburrá?",
        answer:
          "Sí. Puedes coordinar retiro en nuestro taller de Santa Cruz (Medellín) o consultar opciones de entrega según tu municipio en el Valle de Aburrá escribiéndonos por WhatsApp.",
      },
      {
        question: "¿Si mi Epson imprime con rayas basta con recargar tinta 504?",
        answer:
          "Si los tanques tienen tinta pero faltan colores o salen líneas cortadas, el problema suele ser aire en mangueras o cabezal obstruido. En ese caso te orientamos para revisar si requiere limpieza técnica antes de seguir imprimiendo.",
      },
    ],
  },
  {
    slug: "tinta-epson-544",
    category: "tintas",
    typeLabel: "Tinta",
    shortName: "Tinta Epson 544",
    exactReference: "Tinta Epson 544 (T544 Negro, Cian, Magenta y Amarillo)",
    supplyBrand: "Epson (original) y Premier (genérica)",
    compatibleBrand: "Impresoras Epson EcoTank compatibles con serie 544",
    presentation: "Original y genérica marca Premier (siempre declarada antes de confirmar).",
    presentationHighlight: "Original y genérica marca Premier",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Referencia orientativa para equipos EcoTank con sistema de llenado 544. Confirma el modelo exacto de tu impresora por WhatsApp antes de pedir.",
    compatibleModelsList: [
      "Epson EcoTank L3110 / L3150 / L3160",
      "Epson EcoTank L3210 / L3250 / L3251 / L3260",
      "Epson EcoTank L1110 / L1210 / L1250",
      "Epson EcoTank L5190 / L5290 / L5590",
    ],
    visualVariant: "ink-bottles",
    visualCode: "EPSON 544",
    visualSubtitle: "Botellas CMYK · Original y genérica marca Premier",
    visualBadge: "Tinta continua",
    metaTitle: "Tinta Epson 544 en Medellín (Original y Premier) | C&C Especialistas",
    metaDescription:
      "Cotiza Tinta Epson 544 original y genérica marca Premier para EcoTank L3150, L3250 y compatibles en Medellín. Confirmar precio y disponibilidad por WhatsApp.",
    h1Title: "Tinta Epson 544",
    h1Highlight: "en Medellín y el Valle de Aburrá",
    heroSummary:
      "Cotizamos Tinta Epson 544 en presentación original y genérica marca Premier para impresoras Epson EcoTank en Medellín y el Valle de Aburrá. Te ayudamos a confirmar que tu equipo corresponda a la serie 544 antes de solicitar colores individuales o juego completo.",
    careTips: [
      {
        title: "Confirma la serie 544 en el panel frontal",
        description:
          "Modelos muy comunes como la familia L3150 o L3250 usan botella 544 con llave codificada. Si tienes duda, envíanos foto del modelo por WhatsApp para evitar errores.",
      },
      {
        title: "Elige entre original o genérica marca Premier con claridad",
        description:
          "Declaramos siempre si la botella cotizada es Epson original o genérica marca Premier, explicándote qué conviene según tu volumen de impresión y cuidado del cabezal.",
      },
      {
        title: "Cuida los niveles antes de imprimir lotes largos",
        description:
          "Recargar a tiempo evita que entre aire al sistema de mangueras y reduce el riesgo de necesitar destape de cabezales o purga en taller.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de Tinta Epson 544.\n- Referencia: Tinta Epson 544\n- Color(es) que necesito:\n- Presentación (Original / Genérica marca Premier):\n- Modelo de mi impresora:\n- Municipio:",
    serviceSchemaName: "Cotización de Tinta Epson 544 en Medellín y el Valle de Aburrá",
    serviceSchemaDescription:
      "Asesoría y cotización de Tinta Epson 544 original y genérica marca Premier para impresoras Epson EcoTank en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico Epson en Medellín",
      href: "/servicio-tecnico-impresoras-epson-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Impresora no imprime color",
        href: "/impresora-no-imprime-color",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Destape de cabezales",
        href: "/destape-cabezales-impresoras",
        colorClass: "text-emerald-400 hover:text-emerald-300",
      },
    ],
    siblingSlugs: ["tinta-epson-504", "tinta-epson-664"],
    faqs: [
      {
        question: "¿Venden Tinta Epson 544 original y genérica?",
        answer:
          "Sí. Cotizamos Tinta Epson 544 en presentación original y también en opción genérica marca Premier, aclarando siempre cuál presentación corresponde a tu cotización.",
      },
      {
        question: "¿La Tinta Epson 544 sirve para Epson L3150 y L3250?",
        answer:
          "De manera orientativa, la serie L3110, L3150, L3210 y L3250 utiliza referencia 544. Igual te recomendamos confirmar el modelo exacto y el código en el tanque por WhatsApp antes de pedir.",
      },
      {
        question: "¿Cómo sé el precio y si tienen el color que necesito?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Te respondemos en horario de atención con los valores vigentes.",
      },
      {
        question: "¿Qué pasa si recargué tinta 544 pero mi impresora sigue sin sacar un color?",
        answer:
          "Cuando un color no sale pese a tener tinta en el tanque, puede existir obstrucción en el cabezal o aire en el damper. Evita repetir limpiezas intensivas y consúltanos para diagnóstico técnico.",
      },
      {
        question: "¿Atienden solicitudes de Tinta Epson 544 fuera de Medellín?",
        answer:
          "Atendemos en Medellín (taller en Santa Cruz) y en los demás municipios del Valle de Aburrá: Bello, Envigado, Itagüí, Sabaneta, Caldas, Copacabana, Girardota y La Estrella.",
      },
    ],
  },
  {
    slug: "tinta-epson-664",
    category: "tintas",
    typeLabel: "Tinta",
    shortName: "Tinta Epson 664",
    exactReference: "Tinta Epson 664 (T664 Negro, Cian, Magenta y Amarillo)",
    supplyBrand: "Epson (original) y Premier (genérica)",
    compatibleBrand: "Impresoras Epson EcoTank compatibles con serie 664",
    presentation: "Original y genérica marca Premier (siempre declarada antes de confirmar).",
    presentationHighlight: "Original y genérica marca Premier",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Referencia orientativa para equipos EcoTank de generación anterior con tanque lateral serie 664. Confirma tu modelo exacto por WhatsApp antes de pedir.",
    compatibleModelsList: [
      "Epson EcoTank L210 / L220",
      "Epson EcoTank L355 / L365 / L375 / L380 / L395 / L396",
      "Epson EcoTank L455 / L475 / L495",
      "Epson EcoTank L555 / L565 / L575 / L1300",
    ],
    visualVariant: "ink-bottles",
    visualCode: "EPSON 664",
    visualSubtitle: "Botellas CMYK · Original y genérica marca Premier",
    visualBadge: "Tinta continua",
    metaTitle: "Tinta Epson 664 en Medellín (Original y Premier) | C&C Especialistas",
    metaDescription:
      "Cotiza Tinta Epson 664 original y genérica marca Premier para EcoTank L220, L355, L380, L395 y compatibles en Medellín. Confirmar precio y disponibilidad por WhatsApp.",
    h1Title: "Tinta Epson 664",
    h1Highlight: "en Medellín y el Valle de Aburrá",
    heroSummary:
      "Cotizamos Tinta Epson 664 en presentación original y genérica marca Premier para impresoras Epson EcoTank de tanque lateral en Medellín y el Valle de Aburrá. Te ayudamos a validar la referencia exacta para tu equipo antes de confirmar colores.",
    careTips: [
      {
        title: "Revisa la etiqueta 664 en el tanque lateral",
        description:
          "Los modelos EcoTank de generación L210–L575 suelen usar botellas 664 con tapa rosca y gotero tradicional. Confirma el código impreso en tu impresora por WhatsApp.",
      },
      {
        title: "Transparencia entre original y genérica marca Premier",
        description:
          "Siempre te informamos de manera explícita si cotizamos Tinta Epson 664 original o genérica marca Premier para que tomes la mejor decisión para tu impresora.",
      },
      {
        title: "Mantenimiento preventivo en equipos con varios años de uso",
        description:
          "Si tu impresora serie 664 lleva tiempo guardada o presenta bloqueo de almohadillas, podemos revisar el estado del cabezal y las esponjas en nuestro taller de Santa Cruz.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de Tinta Epson 664.\n- Referencia: Tinta Epson 664\n- Color(es) que necesito:\n- Presentación (Original / Genérica marca Premier):\n- Modelo de mi impresora:\n- Municipio:",
    serviceSchemaName: "Cotización de Tinta Epson 664 en Medellín y el Valle de Aburrá",
    serviceSchemaDescription:
      "Asesoría y cotización de Tinta Epson 664 original y genérica marca Premier para impresoras Epson EcoTank en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico Epson en Medellín",
      href: "/servicio-tecnico-impresoras-epson-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Impresora no imprime color",
        href: "/impresora-no-imprime-color",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Destape de cabezales",
        href: "/destape-cabezales-impresoras",
        colorClass: "text-emerald-400 hover:text-emerald-300",
      },
    ],
    siblingSlugs: ["tinta-epson-504", "tinta-epson-544"],
    faqs: [
      {
        question: "¿Qué opciones tienen de Tinta Epson 664?",
        answer:
          "Manejamos cotización de Tinta Epson 664 en presentación original y en genérica marca Premier, aclarando siempre cuál presentación corresponde antes de cerrar el pedido.",
      },
      {
        question: "¿En qué modelos Epson se utiliza la referencia 664?",
        answer:
          "De forma orientativa corresponde a equipos EcoTank como L210, L220, L355, L365, L375, L380, L395, L455, L555 y L575. Envíanos el modelo exacto por WhatsApp para validarlo contigo.",
      },
      {
        question: "¿Cómo consulto el valor y la disponibilidad de la Tinta Epson 664?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Puedes pedir un solo color o el juego CMYK completo.",
      },
      {
        question: "¿Puedo usar tinta 664 en una impresora que pide 544 o 504?",
        answer:
          "No es recomendable intercambiar códigos ni forzar boquillas. Cada referencia está diseñada para su sistema de tanques; consúltanos por WhatsApp para confirmar la referencia correcta de tu equipo.",
      },
    ],
  },
  {
    slug: "tinta-hp-gt52-gt53",
    category: "tintas",
    typeLabel: "Tinta",
    shortName: "Tinta HP GT52 y GT53",
    exactReference: "Tinta HP GT52 (Cian, Magenta, Amarillo) y GT53 (Negro)",
    supplyBrand: "HP y compatibles (se aclara original o genérica por WhatsApp)",
    compatibleBrand: "Impresoras HP de sistema de recarga continua (Ink Tank / Smart Tank)",
    presentation:
      "Original o genérica: se confirma y declara explícitamente por WhatsApp según color y referencia.",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Referencia orientativa para impresoras HP de sistema de recarga continua. Confirma el modelo exacto de tu HP Ink Tank o Smart Tank por WhatsApp antes de pedir.",
    compatibleModelsList: [
      "HP Ink Tank 115 / 315 / 415",
      "HP DeskJet GT 5810 / 5820",
      "HP Smart Tank 500 / 515 / 530 / 615",
      "HP Smart Tank 520 / 580 / 585 (confirmar según etiqueta)",
    ],
    visualVariant: "ink-bottles",
    visualCode: "HP GT52 / GT53",
    visualSubtitle: "GT53 Negro + GT52 Cian / Magenta / Amarillo",
    visualBadge: "Recarga continua",
    metaTitle: "Tinta HP GT52 y GT53 en Medellín | C&C Especialistas",
    metaDescription:
      "Cotiza Tinta HP GT52 (colores) y GT53 (negro) para impresoras HP Ink Tank y Smart Tank en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp.",
    h1Title: "Tinta HP GT52 y GT53",
    h1Highlight: "para sistema de recarga continua",
    heroSummary:
      "Cotizamos Tinta HP GT52 (cian, magenta y amarillo) y GT53 (negro) para impresoras HP de tanque continuo en Medellín y el Valle de Aburrá. Siempre aclaramos si la opción cotizada es original o genérica y validamos el modelo exacto de tu equipo.",
    careTips: [
      {
        title: "GT53 es negro y GT52 corresponde a los tres colores",
        description:
          "En los equipos HP de recarga continua, la botella negra usa código GT53 (o GT51 en generaciones previas) y los colores usan GT52. Confirma el código junto a los tanques antes de pedir.",
      },
      {
        title: "Original o genérica siempre declarada antes de comprar",
        description:
          "Por WhatsApp te confirmamos si la cotización corresponde a botella original HP o genérica compatible, para que protejas los cabezales térmicos de tu equipo.",
      },
      {
        title: "Atención si la HP deja de imprimir un color o marca error de cabezal",
        description:
          "Las impresoras HP Smart Tank e Ink Tank trabajan con cabezales reemplazables. Si el equipo tiene tinta pero imprime en blanco o con fallas, revisamos cabezales y flujo de mangueras en taller.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de Tinta HP GT52 / GT53.\n- Referencia (GT53 Negro / GT52 Colores):\n- Presentación que busco (Original / Genérica):\n- Modelo exacto de mi impresora HP:\n- Municipio:",
    serviceSchemaName: "Cotización de Tinta HP GT52 y GT53 en Medellín y el Valle de Aburrá",
    serviceSchemaDescription:
      "Asesoría y cotización de Tinta HP GT52 y GT53 para impresoras HP de sistema de recarga continua en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico HP en Medellín",
      href: "/servicio-tecnico-impresoras-hp-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Impresora no imprime color",
        href: "/impresora-no-imprime-color",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Destape de cabezales",
        href: "/destape-cabezales-impresoras",
        colorClass: "text-emerald-400 hover:text-emerald-300",
      },
    ],
    siblingSlugs: ["toner-hp-samsung", "toner-por-kilo-ricoh-hp"],
    faqs: [
      {
        question: "¿Cuál es la diferencia entre Tinta HP GT52 y Tinta HP GT53?",
        answer:
          "En el sistema de recarga continua de HP, GT53 corresponde a la tinta negra y GT52 corresponde a los colores cian, magenta y amarillo. Puedes cotizar botellas sueltas o el juego completo según lo que necesites.",
      },
      {
        question: "¿Cómo confirmo si mi impresora HP usa GT52 y GT53?",
        answer:
          "Revisa el código indicado en la tapa de los tanques de tu HP Ink Tank o Smart Tank, o envíanos una foto del modelo exacto por WhatsApp para confirmarte compatibilidad antes de cotizar.",
      },
      {
        question: "¿La tinta HP GT52 / GT53 que cotizan es original o genérica?",
        answer:
          "Confirmamos disponibilidad y aclaramos siempre de forma explícita por WhatsApp si la presentación cotizada es original o genérica antes de que tomes una decisión.",
      },
      {
        question: "¿Cómo consulto el precio y la disponibilidad de HP GT52 y GT53?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Te respondemos en horario de atención para Medellín y los demás municipios del Valle de Aburrá.",
      },
    ],
  },
  {
    slug: "tinta-canon-gi-190",
    category: "tintas",
    typeLabel: "Tinta",
    shortName: "Tinta Canon GI-190",
    exactReference: "Tinta Canon GI-190 (Negro, Cian, Magenta y Amarillo)",
    supplyBrand: "Canon y compatibles (se aclara original o genérica por WhatsApp)",
    compatibleBrand: "Impresoras Canon PIXMA Serie G compatibles con GI-190",
    presentation:
      "Original o genérica: se confirma y declara explícitamente por WhatsApp según color y referencia.",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Referencia orientativa para impresoras Canon PIXMA Serie G de primera y segunda generación. Confirma tu modelo exacto por WhatsApp antes de pedir.",
    compatibleModelsList: [
      "Canon PIXMA G1100 / G1110",
      "Canon PIXMA G2100 / G2110",
      "Canon PIXMA G3100 / G3110",
      "Canon PIXMA G4100 / G4110",
    ],
    visualVariant: "ink-bottles",
    visualCode: "CANON GI-190",
    visualSubtitle: "Botellas CMYK · Serie PIXMA G (G1100–G4110)",
    visualBadge: "Tinta continua",
    metaTitle: "Tinta Canon GI-190 en Medellín | C&C Especialistas",
    metaDescription:
      "Cotiza Tinta Canon GI-190 para impresoras Canon PIXMA G2100, G2110, G3100, G3110 y compatibles en Medellín. Confirmar precio y disponibilidad por WhatsApp.",
    h1Title: "Tinta Canon GI-190",
    h1Highlight: "en Medellín y el Valle de Aburrá",
    heroSummary:
      "Cotizamos Tinta Canon GI-190 para impresoras Canon PIXMA Serie G en Medellín y el Valle de Aburrá. Validamos el modelo exacto de tu impresora y declaramos siempre si la opción ofrecida es original o genérica.",
    careTips: [
      {
        title: "Distingue GI-190 de GI-11 y GI-10",
        description:
          "Canon maneja distintas botellas según la generación de PIXMA Serie G. Los modelos G1100/G2100/G3100/G3110 suelen usar GI-190; confírmalo con foto por WhatsApp.",
      },
      {
        title: "Claridad total sobre original o genérica",
        description:
          "Siempre te indicamos por escrito en WhatsApp si la referencia GI-190 cotizada es original o genérica antes de confirmar el pedido.",
      },
      {
        title: "Evita burbujas en mangueras y error 5B00",
        description:
          "Si recargas tinta GI-190 pero el equipo no imprime algún color o muestra aviso de absorbedor lleno (5B00), podemos revisarlo en taller antes de dañar los cartuchos-cabezal.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de Tinta Canon GI-190.\n- Referencia: Tinta Canon GI-190\n- Color(es) que necesito:\n- Presentación (Original / Genérica):\n- Modelo de mi impresora Canon:\n- Municipio:",
    serviceSchemaName: "Cotización de Tinta Canon GI-190 en Medellín y el Valle de Aburrá",
    serviceSchemaDescription:
      "Asesoría y cotización de Tinta Canon GI-190 para impresoras Canon PIXMA Serie G en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico Canon en Medellín",
      href: "/servicio-tecnico-impresoras-canon-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Impresora no imprime color",
        href: "/impresora-no-imprime-color",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Destape de cabezales",
        href: "/destape-cabezales-impresoras",
        colorClass: "text-emerald-400 hover:text-emerald-300",
      },
    ],
    siblingSlugs: ["tinta-canon-gi-11", "tinta-canon-gi-10"],
    faqs: [
      {
        question: "¿Qué impresoras Canon usan Tinta GI-190?",
        answer:
          "De manera orientativa, la tinta Canon GI-190 se utiliza en equipos PIXMA G1100, G1110, G2100, G2110, G3100, G3110, G4100 y G4110. Confirma tu modelo exacto por WhatsApp antes de solicitarla.",
      },
      {
        question: "¿Cómo confirmo precio y disponibilidad de la Tinta Canon GI-190?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Puedes cotizar color individual o juego completo.",
      },
      {
        question: "¿Me aclaran si la Tinta Canon GI-190 es original o genérica?",
        answer:
          "Sí. Antes de confirmar cualquier pedido siempre declaramos explícitamente si la opción cotizada es original o genérica.",
      },
      {
        question: "¿Si mi Canon G3110 tiene tinta GI-190 pero salen líneas blancas, qué hago?",
        answer:
          "Puede tratarse de aire en las mangueras o cabezales obstruidos. Evita gastar tinta en múltiples limpiezas a fondo seguidas y escríbenos para orientarte con revisión técnica.",
      },
    ],
  },
  {
    slug: "tinta-canon-gi-11",
    category: "tintas",
    typeLabel: "Tinta",
    shortName: "Tinta Canon GI-11",
    exactReference: "Tinta Canon GI-11 (Negro, Cian, Magenta y Amarillo)",
    supplyBrand: "Canon y compatibles (se aclara original o genérica por WhatsApp)",
    compatibleBrand: "Impresoras Canon PIXMA Serie G compatibles con GI-11",
    presentation:
      "Original o genérica: se confirma y declara explícitamente por WhatsApp según color y referencia.",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Referencia orientativa para equipos Canon PIXMA Serie G con boquilla codificada GI-11. Confirma el modelo exacto de tu impresora por WhatsApp antes de pedir.",
    compatibleModelsList: [
      "Canon PIXMA G1130",
      "Canon PIXMA G2160 / G2170",
      "Canon PIXMA G3160 / G3170",
      "Canon PIXMA G4170 (confirmar según etiqueta del equipo)",
    ],
    visualVariant: "ink-bottles",
    visualCode: "CANON GI-11",
    visualSubtitle: "Botellas CMYK · Serie PIXMA G (G2160 / G3160 / G3170)",
    visualBadge: "Tinta continua",
    metaTitle: "Tinta Canon GI-11 en Medellín | C&C Especialistas",
    metaDescription:
      "Cotiza Tinta Canon GI-11 para impresoras Canon PIXMA G2160, G3160, G3170 y compatibles en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp.",
    h1Title: "Tinta Canon GI-11",
    h1Highlight: "en Medellín y el Valle de Aburrá",
    heroSummary:
      "Cotizamos Tinta Canon GI-11 para impresoras Canon PIXMA Serie G de nueva generación en Medellín y los 9 municipios del Valle de Aburrá. Confirmamos compatibilidad con tu modelo exacto y siempre declaramos si la opción es original o genérica.",
    careTips: [
      {
        title: "Boquilla con llave específica GI-11",
        description:
          "Las botellas GI-11 incorporan boquilla codificada por color para evitar derrames y confusiones. Verifica que tu equipo indique GI-11 en la tapa de los tanques.",
      },
      {
        title: "Presentación original o genérica siempre aclarada",
        description:
          "Antes de confirmar tu solicitud por WhatsApp te detallamos claramente si la opción cotizada es original Canon o genérica compatible.",
      },
      {
        title: "Protege los cabezales y el cartucho de mantenimiento",
        description:
          "Usar la referencia correcta y mantener impresiones periódicas evita resequedad en inyectores y desgaste prematuro del cartucho de mantenimiento.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de Tinta Canon GI-11.\n- Referencia: Tinta Canon GI-11\n- Color(es) que necesito:\n- Presentación (Original / Genérica):\n- Modelo de mi impresora Canon:\n- Municipio:",
    serviceSchemaName: "Cotización de Tinta Canon GI-11 en Medellín y el Valle de Aburrá",
    serviceSchemaDescription:
      "Asesoría y cotización de Tinta Canon GI-11 para impresoras Canon PIXMA Serie G en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico Canon en Medellín",
      href: "/servicio-tecnico-impresoras-canon-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Impresora no imprime color",
        href: "/impresora-no-imprime-color",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Destape de cabezales",
        href: "/destape-cabezales-impresoras",
        colorClass: "text-emerald-400 hover:text-emerald-300",
      },
    ],
    siblingSlugs: ["tinta-canon-gi-190", "tinta-canon-gi-10"],
    faqs: [
      {
        question: "¿Para qué impresoras Canon sirve la Tinta GI-11?",
        answer:
          "De manera orientativa se usa en modelos Canon PIXMA como G2160, G3160, G2170, G3170 y G1130. Envíanos el modelo exacto por WhatsApp para validarlo antes de cotizar.",
      },
      {
        question: "¿Puedo usar Tinta Canon GI-190 en una impresora que pide GI-11?",
        answer:
          "No es recomendable mezclar referencias ni forzar el llenado, ya que la boquilla y especificación corresponden a series diferentes. Confirma siempre el código impreso en tu equipo.",
      },
      {
        question: "¿Cómo confirmo precio y disponibilidad de la Tinta Canon GI-11?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Te respondemos con la opción original o genérica claramente declarada.",
      },
      {
        question: "¿También hacen mantenimiento a impresoras Canon Serie G en Medellín?",
        answer:
          "Sí. En nuestro taller de Santa Cruz (Medellín) y a domicilio en el Valle de Aburrá atendemos fallas de color, cabezales tapados, atascos y mantenimiento preventivo para Canon Serie G.",
      },
    ],
  },
  {
    slug: "tinta-canon-gi-10",
    category: "tintas",
    typeLabel: "Tinta",
    shortName: "Tinta Canon GI-10",
    exactReference: "Tinta Canon GI-10 (Negro, Cian, Magenta y Amarillo)",
    supplyBrand: "Canon y compatibles (se aclara original o genérica por WhatsApp)",
    compatibleBrand: "Impresoras Canon PIXMA Serie G compatibles con GI-10",
    presentation:
      "Original o genérica: se confirma y declara explícitamente por WhatsApp según color y referencia.",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Referencia orientativa para equipos Canon PIXMA Serie G compatibles con código GI-10. Confirma el modelo exacto de tu impresora por WhatsApp antes de pedir.",
    compatibleModelsList: [
      "Canon PIXMA G5010",
      "Canon PIXMA G6010",
      "Canon PIXMA G7010",
      "Canon PIXMA GM2010 / GM4010 (negro GI-10, confirmar por modelo)",
    ],
    visualVariant: "ink-bottles",
    visualCode: "CANON GI-10",
    visualSubtitle: "Botellas CMYK · Serie PIXMA G5010 / G6010 / G7010",
    visualBadge: "Tinta continua",
    metaTitle: "Tinta Canon GI-10 en Medellín | C&C Especialistas",
    metaDescription:
      "Cotiza Tinta Canon GI-10 para impresoras Canon PIXMA G5010, G6010, G7010 y compatibles en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp.",
    h1Title: "Tinta Canon GI-10",
    h1Highlight: "en Medellín y el Valle de Aburrá",
    heroSummary:
      "Cotizamos Tinta Canon GI-10 para impresoras Canon PIXMA Serie G de oficina y alto volumen en Medellín y el Valle de Aburrá. Validamos la referencia exacta de tu equipo y declaramos siempre si la opción ofrecida es original o genérica.",
    careTips: [
      {
        title: "Verifica si tu Canon usa GI-10 en negro o juego CMYK",
        description:
          "Algunos modelos de la familia GM utilizan únicamente botella negra GI-10, mientras que G5010/G6010/G7010 usan negro y colores. Indícanos tu modelo exacto por WhatsApp.",
      },
      {
        title: "Original o genérica siempre confirmada por escrito",
        description:
          "Antes de confirmar tu solicitud aclaramos si la botella cotizada es original o genérica compatible para que tengas total transparencia.",
      },
      {
        title: "Soporte técnico para oficinas en el Valle de Aburrá",
        description:
          "Si tu Canon presenta fallas de color, rayas o alertas de mantenimiento, coordinamos diagnóstico en taller o visita programada según disponibilidad.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de Tinta Canon GI-10.\n- Referencia: Tinta Canon GI-10\n- Color(es) que necesito:\n- Presentación (Original / Genérica):\n- Modelo de mi impresora Canon:\n- Municipio:",
    serviceSchemaName: "Cotización de Tinta Canon GI-10 en Medellín y el Valle de Aburrá",
    serviceSchemaDescription:
      "Asesoría y cotización de Tinta Canon GI-10 para impresoras Canon PIXMA Serie G en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico Canon en Medellín",
      href: "/servicio-tecnico-impresoras-canon-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Impresora no imprime color",
        href: "/impresora-no-imprime-color",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Destape de cabezales",
        href: "/destape-cabezales-impresoras",
        colorClass: "text-emerald-400 hover:text-emerald-300",
      },
    ],
    siblingSlugs: ["tinta-canon-gi-190", "tinta-canon-gi-11"],
    faqs: [
      {
        question: "¿Qué modelos Canon utilizan Tinta GI-10?",
        answer:
          "De manera orientativa se emplea en equipos como Canon PIXMA G5010, G6010 y G7010 (CMYK), y en negro para líneas como GM2010/GM4010. Envíanos el modelo exacto por WhatsApp para confirmarlo.",
      },
      {
        question: "¿Cómo consulto el precio y la disponibilidad de la Tinta Canon GI-10?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Te respondemos dentro de nuestro horario de atención.",
      },
      {
        question: "¿Declaran si la Tinta Canon GI-10 es original o genérica?",
        answer:
          "Sí. Siempre aclaramos explícitamente si la cotización corresponde a tinta original o genérica antes de confirmar cualquier pedido.",
      },
      {
        question: "¿Cubren entregas o retiro para oficinas en el Valle de Aburrá?",
        answer:
          "Sí. Puedes retirar en nuestro taller de Santa Cruz (Medellín) o coordinar logística por WhatsApp para Medellín, Bello, Envigado, Itagüí, Sabaneta, Caldas, Copacabana, Girardota y La Estrella.",
      },
    ],
  },
  {
    slug: "toner-hp-samsung",
    category: "toner",
    typeLabel: "Tóner",
    shortName: "Tóner para impresoras HP y Samsung",
    exactReference: "Referencias de tóner para impresoras láser HP y Samsung (por código exacto)",
    supplyBrand: "HP / Samsung y compatibles (se aclara original o genérico por WhatsApp)",
    compatibleBrand: "Impresoras láser monocromáticas y multifuncionales HP y Samsung",
    presentation:
      "Original o genérico compatible: se confirma y declara explícitamente por WhatsApp según código exacto.",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "Las impresoras láser HP y Samsung utilizan cartuchos con código específico (ej. series 85A, 105A, 106A, 111S, D101S, MLT-D111S y otras). Envíanos foto del cartucho o modelo de tu impresora por WhatsApp para confirmar compatibilidad exacta.",
    compatibleModelsList: [
      "HP LaserJet Pro y series 107 / 135 / M1132 / P1102 (confirmar código exacto)",
      "Samsung Xpress M2020 / M2070 / ML-2165 / SCX-3405 (confirmar código exacto)",
      "Otros modelos láser HP y Samsung previa verificación de referencia",
    ],
    visualVariant: "toner-cartridge",
    visualCode: "TÓNER HP / SAMSUNG",
    visualSubtitle: "Cartuchos láser por referencia exacta · Original o genérico",
    visualBadge: "Tóner láser",
    metaTitle: "Tóner para impresoras HP y Samsung en Medellín | C&C Especialistas",
    metaDescription:
      "Cotiza referencias de tóner para impresoras láser HP y Samsung en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según código y presentación.",
    h1Title: "Tóner para impresoras HP y Samsung",
    h1Highlight: "en Medellín y el Valle de Aburrá",
    heroSummary:
      "Cotizamos referencias de tóner para impresoras láser HP y Samsung en Medellín y los 9 municipios del Valle de Aburrá. Verificamos el código exacto del cartucho y te indicamos siempre si la opción ofrecida es original o genérica.",
    careTips: [
      {
        title: "Envía foto de la etiqueta del cartucho o del equipo",
        description:
          "En impresoras láser HP y Samsung una sola letra o número cambia el chip y el encaje del cartucho. Con una foto rápida por WhatsApp evitamos errores de compatibilidad.",
      },
      {
        title: "Original o genérico siempre aclarado antes de pedir",
        description:
          "Te informamos explícitamente si el tóner cotizado es original o genérico compatible, y si incluye chip según la referencia de tu equipo.",
      },
      {
        title: "Si la hoja sale con manchas o rayas negras",
        description:
          "Cuando un cartucho nuevo sigue dejando manchas repetitivas, bandas grises o tóner sin fijar, el origen puede estar en el cilindro, cuchilla o unidad fusora. Podemos revisarlo en taller.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de tóner para impresora HP o Samsung.\n- Marca y modelo de la impresora:\n- Código del cartucho (si lo tienes):\n- Presentación (Original / Genérico):\n- Municipio:",
    serviceSchemaName: "Cotización de tóner para impresoras HP y Samsung en Medellín",
    serviceSchemaDescription:
      "Asesoría y cotización de referencias de tóner para impresoras láser HP y Samsung en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico HP en Medellín",
      href: "/servicio-tecnico-impresoras-hp-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Láser imprime con manchas o rayas",
        href: "/impresora-laser-imprime-manchas-rayas",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "No reconoce el cartucho",
        href: "/impresora-no-reconoce-cartucho-tinta",
        colorClass: "text-purple-300 hover:text-purple-200",
      },
    ],
    siblingSlugs: ["toner-por-kilo-ricoh-hp", "tinta-hp-gt52-gt53"],
    faqs: [
      {
        question: "¿Cómo sé cuál es la referencia exacta de tóner para mi impresora HP o Samsung?",
        answer:
          "Puedes mirar el código impreso en el cartucho actual o enviarnos por WhatsApp el modelo exacto de tu impresora HP o Samsung (idealmente con una foto). Verificamos compatibilidad antes de cotizar.",
      },
      {
        question: "¿Cotizan tóner original y genérico para HP y Samsung?",
        answer:
          "Sí. Confirmamos disponibilidad por referencia y siempre declaramos de forma explícita si la opción cotizada es original o genérica compatible.",
      },
      {
        question: "¿Cuál es el precio y la disponibilidad del tóner HP o Samsung?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Los valores varían según el código exacto del cartucho y si es original o genérico.",
      },
      {
        question: "¿Qué hago si cambié el tóner y la impresora láser sigue manchando las hojas?",
        answer:
          "Las manchas o rayas repetitivas pueden venir del fusor, rodillos o residuos internos de tóner. Escríbenos por WhatsApp con una foto de la hoja impresa para orientarte con revisión técnica.",
      },
    ],
  },
  {
    slug: "toner-por-kilo-ricoh-hp",
    category: "toner",
    typeLabel: "Tóner por kilo",
    shortName: "Tóner por kilo Ricoh y HP",
    exactReference: "Tóner por kilo para impresoras láser Ricoh y HP",
    supplyBrand: "Tóner en polvo por kilo compatible (confirmar especificación por WhatsApp)",
    compatibleBrand: "Impresoras y multifuncionales láser Ricoh y HP (según serie y modelo)",
    presentation:
      "Presentación por kilo (1 kg) según serie compatible. Se confirma especificación y compatibilidad exacta por WhatsApp.",
    priceAndAvailability: PRICE_AVAILABILITY_NOTICE,
    compatibleModelsNote:
      "El polvo de tóner por kilo no es universal: varía según la tecnología del equipo Ricoh o HP (monocromático, velocidad, temperatura de fusión). Confirma el modelo exacto por WhatsApp antes de solicitarlo.",
    compatibleModelsList: [
      "Equipos láser Ricoh de oficina y fotocopiado (confirmar serie exacta)",
      "Equipos láser HP monocromáticos compatibles con recarga (confirmar modelo exacto)",
      "Asesoría técnica para talleres, papelerías y oficinas en el Valle de Aburrá",
    ],
    visualVariant: "toner-bulk",
    visualCode: "TÓNER 1 KG · RICOH / HP",
    visualSubtitle: "Presentación por kilo · Verificar serie exacta por WhatsApp",
    visualBadge: "Presentación 1 kg",
    metaTitle: "Tóner por kilo para Ricoh y HP en Medellín | C&C Especialistas",
    metaDescription:
      "Cotiza tóner por kilo para impresoras láser Ricoh y HP en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia y modelo.",
    h1Title: "Tóner por kilo",
    h1Highlight: "para impresoras Ricoh y HP",
    heroSummary:
      "Cotizamos tóner por kilo para impresoras láser Ricoh y HP en Medellín y el Valle de Aburrá. Antes de confirmar cualquier solicitud validamos la serie exacta de tu equipo para asegurar compatibilidad con el revelador y la unidad fusora.",
    careTips: [
      {
        title: "El polvo de tóner depende de la serie exacta del equipo",
        description:
          "Usar un polvo de tóner inadecuado para un equipo Ricoh o HP puede generar fondo gris, mala fijación en el fusor o desgaste prematuro. Confírmanos el modelo exacto por WhatsApp.",
      },
      {
        title: "Almacenamiento y manipulación limpia",
        description:
          "Conserva el tóner por kilo en lugar seco y cerrado, evitando humedad o mezcla de residuos de distintos tipos de polvo dentro de la tolva o cartucho.",
      },
      {
        title: "Revisión técnica de fusor y manchas en equipos láser",
        description:
          "Si tu impresora láser presenta rayas, fantasmas o tóner suelto en la hoja, revisamos limpieza interna, cuchillas y fusor en nuestro taller de Santa Cruz o a domicilio.",
      },
    ],
    whatsappMessage:
      "Hola C&C Especialistas, quiero confirmar precio y disponibilidad de tóner por kilo para Ricoh o HP.\n- Marca y modelo exacto del equipo:\n- Cantidad aproximada (kilos):\n- Municipio:",
    serviceSchemaName: "Cotización de tóner por kilo para Ricoh y HP en Medellín",
    serviceSchemaDescription:
      "Asesoría y cotización de tóner por kilo para impresoras láser Ricoh y HP en Medellín y el Valle de Aburrá. Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación.",
    brandPageLink: {
      label: "Servicio técnico HP en Medellín",
      href: "/servicio-tecnico-impresoras-hp-medellin",
      colorClass: "text-blue-400 hover:text-blue-300",
    },
    failureGuideLinks: [
      {
        label: "Láser imprime con manchas o rayas",
        href: "/impresora-laser-imprime-manchas-rayas",
        colorClass: "text-cyan-400 hover:text-cyan-300",
      },
      {
        label: "Mantenimiento para empresas",
        href: "/mantenimiento-empresas-valle-aburra",
        colorClass: "text-purple-300 hover:text-purple-200",
      },
    ],
    siblingSlugs: ["toner-hp-samsung", "tinta-hp-gt52-gt53"],
    faqs: [
      {
        question: "¿El tóner por kilo sirve para cualquier impresora Ricoh o HP?",
        answer:
          "No. Cada familia de impresoras Ricoh y HP requiere una formulación compatible con su sistema de revelado y temperatura de fusión. Por eso siempre validamos el modelo exacto por WhatsApp antes de cotizar.",
      },
      {
        question: "¿Cómo confirmo el precio y la disponibilidad del tóner por kilo?",
        answer:
          "Confirmar precio y disponibilidad por WhatsApp según referencia, color y presentación. Indícanos marca, modelo de tu equipo y municipio para darte la cotización vigente.",
      },
      {
        question: "¿Manejan asesoría para papelerías y oficinas en el Valle de Aburrá?",
        answer:
          "Sí. Atendemos consultas de oficinas, papelerías y clientes particulares en Medellín, Bello, Envigado, Itagüí, Sabaneta, Caldas, Copacabana, Girardota y La Estrella.",
      },
      {
        question: "¿Qué pasa si mi equipo láser imprime con fondo gris o manchas después de recargar?",
        answer:
          "Suele indicar incompatibilidad de polvo, exceso de residuo en la tolva de desecho o desgaste en cilindro/cuchilla. Podemos diagnosticar el equipo para corregir el problema de raíz.",
      },
    ],
  },
];

export function getSupplyBySlug(slug: string): SupplyItem | undefined {
  return SUPPLIES_DATA.find((item) => item.slug === slug);
}

export function getInkSupplies(): SupplyItem[] {
  return SUPPLIES_DATA.filter((item) => item.category === "tintas");
}

export function getTonerSupplies(): SupplyItem[] {
  return SUPPLIES_DATA.filter((item) => item.category === "toner");
}
