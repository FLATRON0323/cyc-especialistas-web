import type { NextPage, Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { HOME_FAQS, buildFaqSchema } from "@/data/faqs";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import SeasonalNoticeBanner from "@/components/shared/SeasonalNoticeBanner";
import QuickDiagnosticSection from "@/components/sections/QuickDiagnosticSection";
import ServicesSection from "@/components/sections/ServicesSection";
import CoverageSection from "@/components/sections/CoverageSection";
import ProblemsSection from "@/components/sections/ProblemsSection";
import WorkProcessSection from "@/components/sections/WorkProcessSection";
import ResultsSection from "@/components/sections/ResultsSection";
import PricingSection from "@/components/sections/PricingSection";
import GoogleReviewBlock from "@/components/shared/GoogleReviewBlock";
import ProductsSection from "@/components/sections/ProductsSection";
import YoutubeSection from "@/components/sections/YoutubeSection";
import SoftwareSection from "@/components/sections/SoftwareSection";
import FAQSection from "@/components/sections/FAQSection";

export const metadata: Metadata = {
  title: "Reparación de impresoras y computadores en el Valle de Aburrá | C&C Especialistas",
  description:
    "Servicio técnico en taller (Santa Cruz, Medellín) y a domicilio en los 9 municipios del Valle de Aburrá. 18+ años de experiencia. Diagnóstico en taller desde $40.000 abonable; domicilio $90.000–$120.000 según caso.",
  alternates: {
    canonical: SITE_CONFIG.domainUrl,
  },
};

const Home: NextPage = () => {
  const homeFaqJsonLd = buildFaqSchema(HOME_FAQS, `${SITE_CONFIG.domainUrl}/#faq`);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen">
        <HeroSection />
        <SeasonalNoticeBanner variant="light" />
        <QuickDiagnosticSection />
        <ServicesSection />
        <CoverageSection />
        <ProblemsSection />
        <WorkProcessSection />
        <ResultsSection />
        <PricingSection />
        <GoogleReviewBlock variant="dark" id="opiniones" />
        <ProductsSection />
        <YoutubeSection />
        <SoftwareSection />
        <FAQSection faqs={HOME_FAQS} />
      </main>
      <Footer />
    </>
  );
};

export default Home;
