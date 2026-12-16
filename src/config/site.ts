export const VALLE_DE_ABURRA_MUNICIPALITIES = [
  "Medellín",
  "Bello",
  "Envigado",
  "Itagüí",
  "Caldas",
  "Sabaneta",
  "Copacabana",
  "Girardota",
  "La Estrella",
] as const;

export type ValleDeAburraMunicipality = (typeof VALLE_DE_ABURRA_MUNICIPALITIES)[number];

export const SITE_CONFIG = {
  name: "C&C Especialistas en Impresión y Computadores",
  shortName: "C&C Especialistas",
  founderName: "Camilo",
  experienceLabel: "18+ años de experiencia",
  domainUrl: "https://cycespecialistas.com",
  phoneRaw: "573054568996",
  phoneFormatted: "+57 305 456 8996",
  phoneDisplay: "305 456 8996",
  email: "mantenimientoimpresorass@gmail.com",
  youtube: "https://www.youtube.com/channel/UCWimTDjbprgUu2iTs2sCKww",
  facebook: "https://www.facebook.com/cycespesialistasenimpresion/",
  instagram: "https://www.instagram.com/impresorasmantenimiento/",
  tiktok: "https://www.tiktok.com/@mantenimientoimpresor",
  googleMapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJFzEYrREvRI4RY_Augpz3gRI",
  googleReviewUrl: "https://g.page/r/CWPwLoKc94ESEBM/review",
  placeId: "ChIJFzEYrREvRI4RY_Augpz3gRI",
  cylexUrl: "https://www.cylex.com.co/medellin/c-c-especialistas-en-impresi%C3%B3n-11178464.html",
  ccmanagerUrl: "https://ccmanager-app.com/",
  paperflowUrl: "https://paperflow-tan.vercel.app/",
  address: "Cl. 102 #49C-53 Int. 301, Santa Cruz, Medellín, Antioquia, Colombia",
  addressShort: "Cl. 102 #49C-53 Int. 301, Santa Cruz, Medellín",
  whatsappBaseUrl: "https://wa.me/573054568996",
  geo: {
    latitude: 6.29472,
    longitude: -75.55621,
  },
  schedule: {
    weekdays: "8:00 a. m.–6:00 p. m.",
    saturdays: "8:00 a. m.–2:00 p. m.",
    sundays: "9:00 a. m.–2:00 p. m.",
    display: "Lun–Vie 8:00 a. m.–6:00 p. m. | Sáb 8:00 a. m.–2:00 p. m. | Dom 9:00 a. m.–2:00 p. m.",
    closedDates: ["25 de diciembre de 2026", "1 de enero de 2027"],
    closedDatesShort: "Cerrado el 25 dic 2026 y 1 ene 2027",
  },
  pricing: {
    workshopDiagnosticAmount: "40000",
    workshopDiagnosticShort: "Desde $40.000",
    workshopDiagnosticDetail:
      "Diagnóstico en taller desde $40.000, abonable al costo final de la reparación.",
    homeVisitShort: "$90.000–$120.000",
    homeVisitDetail:
      "Domicilio $90.000–$120.000 según complejidad, equipo y ubicación.",
  },
  seasonalNotice: {
    startDate: "2026-12-01",
    endDate: "2027-01-01",
    message:
      "Horario de fiestas: el 25 de diciembre de 2026 y el 1 de enero de 2027 no atendemos. Puedes escribirnos por WhatsApp y te respondemos en el siguiente horario de atención. Si tu impresora o computador quedó para antes de vacaciones, agenda diagnóstico o recogida con tiempo según disponibilidad.",
  },
  coverage: [...VALLE_DE_ABURRA_MUNICIPALITIES],
  videoDemoUrl: "https://www.youtube.com/embed/_fIi5jrI_7o?autoplay=1",
  lastUpdated: "2026-12-16",
};

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return SITE_CONFIG.whatsappBaseUrl;
  }
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
