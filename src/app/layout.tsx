import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import AIAssistantWidget from "@/components/integrations/AIAssistantWidget";
import MobileWhatsAppFloat from "@/components/integrations/MobileWhatsAppFloat";
import { SITE_CONFIG } from "@/config/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  preload: true,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domainUrl),
  title: "Reparación de impresoras y computadores en el Valle de Aburrá | C&C Especialistas",
  description:
    "Servicio técnico en taller (Santa Cruz, Medellín) y a domicilio en los 9 municipios del Valle de Aburrá. 18+ años de experiencia. Diagnóstico en taller desde $40.000 abonable; domicilio $90.000–$120.000 según caso. WhatsApp +57 305 456 8996.",
  keywords:
    "reparación de impresoras Valle de Aburrá, reparación de impresoras Medellín, mantenimiento de impresoras Bello, mantenimiento de computadores Medellín, destape cabezales Epson, reset almohadillas, actualización SSD RAM",
  authors: [{ name: `${SITE_CONFIG.founderName} — ${SITE_CONFIG.name}`, url: SITE_CONFIG.domainUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.domainUrl,
  },
  other: {
    "geo.region": "CO-ANT",
    "geo.placename": "Medellín, Antioquia, Colombia",
    "geo.position": `${SITE_CONFIG.geo.latitude};${SITE_CONFIG.geo.longitude}`,
    "ICBM": `${SITE_CONFIG.geo.latitude}, ${SITE_CONFIG.geo.longitude}`,
  },
  openGraph: {
    title: "Reparación de impresoras y computadores en el Valle de Aburrá | C&C Especialistas",
    description:
      "Taller en Santa Cruz (Medellín) y atención a domicilio en los 9 municipios del Valle de Aburrá. Diagnóstico en taller desde $40.000 abonable; domicilio $90.000–$120.000 según caso.",
    url: SITE_CONFIG.domainUrl,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/logo.webp",
        width: 512,
        height: 402,
        alt: "Logo C&C Especialistas en Impresión y Computadores",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparación de impresoras y computadores en el Valle de Aburrá | C&C Especialistas",
    description:
      "Taller en Santa Cruz (Medellín) y atención a domicilio en los 9 municipios del Valle de Aburrá. WhatsApp +57 305 456 8996.",
    images: ["/logo.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.domainUrl}/#website`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.shortName,
      url: SITE_CONFIG.domainUrl,
      inLanguage: "es-CO",
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
      name: SITE_CONFIG.name,
      founder: {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domainUrl}/#camilo`,
        name: SITE_CONFIG.founderName,
      },
      url: SITE_CONFIG.domainUrl,
      image: `${SITE_CONFIG.domainUrl}/logo.webp`,
      telephone: `+${SITE_CONFIG.phoneRaw}`,
      email: SITE_CONFIG.email,
      currenciesAccepted: "COP",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Cl. 102 #49C-53 Int. 301, Santa Cruz",
        addressLocality: "Medellín",
        addressRegion: "Antioquia",
        postalCode: "050003",
        addressCountry: "CO",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_CONFIG.geo.latitude,
        longitude: SITE_CONFIG.geo.longitude,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "08:00",
          closes: "14:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "09:00",
          closes: "14:00",
        },
      ],
      specialOpeningHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          validFrom: "2026-12-25",
          validThrough: "2026-12-25",
        },
        {
          "@type": "OpeningHoursSpecification",
          validFrom: "2027-01-01",
          validThrough: "2027-01-01",
        },
      ],
      hasMap: SITE_CONFIG.googleMapsUrl,
      areaServed: SITE_CONFIG.coverage.map((municipality) => ({
        "@type": "City",
        name: `${municipality}, Antioquia`,
      })),
      sameAs: [
        SITE_CONFIG.youtube,
        SITE_CONFIG.facebook,
        SITE_CONFIG.instagram,
        SITE_CONFIG.tiktok,
        SITE_CONFIG.cylexUrl,
      ],
      knowsAbout: [
        "Reparación de impresoras Epson EcoTank",
        "Mantenimiento de impresoras de tinta continua Canon, HP y Brother",
        "Mantenimiento de impresoras láser HP, Brother, Kyocera, Ricoh, Samsung y Lexmark",
        "Destape y limpieza de cabezales e inyectores",
        "Cambio físico y reseteo de almohadillas de impresoras",
        "Suministros y repuestos para impresoras (originales o genéricos declarados según referencia)",
        "Mantenimiento preventivo y reparación de computadores y portátiles Windows",
        "Actualización de computadores con unidades de estado sólido SSD y memoria RAM",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios Técnicos y Suministros",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Diagnóstico Técnico en Taller (Santa Cruz, Medellín)",
              description:
                "Diagnóstico técnico en taller desde $40.000 COP, abonable al costo final de la reparación si apruebas el presupuesto.",
            },
            price: SITE_CONFIG.pricing.workshopDiagnosticAmount,
            priceCurrency: "COP",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Servicio Técnico a Domicilio en el Valle de Aburrá",
              description:
                "Visita técnica a domicilio entre $90.000 y $120.000 COP según complejidad, equipo y ubicación en los 9 municipios del Valle de Aburrá.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: "90000",
              maxPrice: "120000",
              priceCurrency: "COP",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Destape y Limpieza de Cabezales",
              description:
                "Limpieza especializada de inyectores para impresoras de tinta continua Epson y Canon según diagnóstico.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cambio Físico y Reseteo de Almohadillas",
              description:
                "Reemplazo físico de esponjas receptoras y reinicio del contador de almohadillas tras evaluación técnica.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mantenimiento y Actualización de Computadores con SSD y RAM",
              description:
                "Mantenimiento preventivo, limpieza térmica e instalación de discos de estado sólido SSD y memoria RAM para computadores y portátiles Windows.",
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_CONFIG.domainUrl}/#camilo`,
      name: SITE_CONFIG.founderName,
      jobTitle: "Técnico especialista en impresoras y computadores",
      description:
        "Técnico con 18+ años de experiencia en mantenimiento y reparación de impresoras y computadores en Medellín y el Valle de Aburrá.",
      sameAs: [SITE_CONFIG.youtube],
      worksFor: {
        "@id": `${SITE_CONFIG.domainUrl}/#localbusiness`,
      },
    },
  ];

  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} ${poppins.variable}`}>
        {children}
        <MobileWhatsAppFloat />
        <AIAssistantWidget />
      </body>
    </html>
  );
}
