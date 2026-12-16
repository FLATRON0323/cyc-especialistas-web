import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/medellin", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/bello", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/envigado", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/itagui-sabaneta", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/itagui", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/copacabana", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/caldas", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/rionegro", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/girardota", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/la-estrella", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/sabaneta", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/reset-almohadillas-epson", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/destape-cabezales-impresoras", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/impresora-no-imprime-color", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/impresora-no-reconoce-cartucho-tinta", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/impresora-laser-imprime-manchas-rayas", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/servicios-web", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/servicios", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/servicios/mantenimiento-impresoras", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/servicios/reparacion-impresoras", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/servicios/mantenimiento-computadores", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/servicios/venta-suministros", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/contacto", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/nosotros", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/cambio-pantalla-teclado-portatil-medellin", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/mantenimiento-empresas-valle-aburra", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/domicilio-recogida-videollamada", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/servicio-tecnico-impresoras-epson-medellin", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/servicio-tecnico-impresoras-canon-medellin", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/servicio-tecnico-impresoras-hp-medellin", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/servicio-tecnico-impresoras-brother-medellin", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/impresora-no-conecta-wifi", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/impresora-no-jala-papel", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/error-5b00-canon", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  return routes.map((item) => ({
    url: `${SITE_CONFIG.domainUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));
}
